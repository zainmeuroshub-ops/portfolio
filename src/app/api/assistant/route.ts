import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";
import { localAnswer, SYSTEM_PROMPT } from "@/lib/knowledge";
import { clientIp, rateLimit, sameOrigin } from "@/lib/rate-limit";

export const runtime = "nodejs";

const MAX_MESSAGES = 12;
const MAX_CHARS = 600;

type ChatMessage = { role: "user" | "assistant"; content: string };

function sanitize(raw: unknown): ChatMessage[] | null {
  if (!Array.isArray(raw)) return null;
  const msgs = raw
    .slice(-MAX_MESSAGES)
    .filter((m): m is ChatMessage => !!m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .map((m) => ({ role: m.role, content: m.content.trim().slice(0, MAX_CHARS) }))
    .filter((m) => m.content.length > 0);
  // The API requires the conversation to start with a user turn and end on one.
  while (msgs.length && msgs[0].role !== "user") msgs.shift();
  if (!msgs.length || msgs[msgs.length - 1].role !== "user") return null;
  return msgs;
}

// Lazily created; the key only ever lives on the server.
let client: Anthropic | null = null;

export async function POST(req: Request) {
  if (!sameOrigin(req)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const ip = clientIp(req);
  const burst = rateLimit(`ai-burst:${ip}`, 6, 60 * 1000);
  const hourly = rateLimit(`ai-hour:${ip}`, 40, 60 * 60 * 1000);
  if (!burst.ok || !hourly.ok) {
    return NextResponse.json(
      { error: "You're sending messages quickly. Please wait a moment and try again." },
      { status: 429, headers: { "Retry-After": String(Math.max(burst.retryAfter, hourly.retryAfter)) } },
    );
  }

  let body: { messages?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const messages = sanitize(body.messages);
  if (!messages) return NextResponse.json({ error: "Please send a question." }, { status: 400 });

  const question = messages[messages.length - 1].content;

  // No key configured → answer from the built-in knowledge base.
  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json({ answer: localAnswer(question), source: "fallback" });
  }

  try {
    client ??= new Anthropic({ timeout: 25_000, maxRetries: 1 });
    const response = await client.beta.messages.create({
      model: "claude-opus-5-5",
      max_tokens: 1024,
      // Short factual Q&A — low effort keeps latency and cost down.
      output_config: { effort: "low" },
      // If a request is declined by a safety classifier, let the API retry on a suitable model.
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      // The profile is identical on every request, so cache it.
      system: [{ type: "text", text: SYSTEM_PROMPT, cache_control: { type: "ephemeral" } }],
      messages,
    });

    if (response.stop_reason === "refusal") {
      return NextResponse.json({ answer: localAnswer(question), source: "fallback" });
    }
    const answer = response.content
      .filter((b): b is Anthropic.Beta.BetaTextBlock => b.type === "text")
      .map((b) => b.text)
      .join("")
      .trim();
    return NextResponse.json({ answer: answer || localAnswer(question), source: answer ? "ai" : "fallback" });
  } catch (error) {
    if (error instanceof Anthropic.RateLimitError) {
      console.warn("[assistant] upstream rate limited");
    } else if (error instanceof Anthropic.APIError) {
      console.error(`[assistant] API error ${error.status}:`, error.message);
    } else {
      console.error("[assistant] unexpected error", error);
    }
    // Graceful degradation: the visitor still gets a grounded answer.
    return NextResponse.json({ answer: localAnswer(question), source: "fallback" });
  }
}
