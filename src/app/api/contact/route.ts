import { NextResponse } from "next/server";
import { profile } from "@/lib/data";
import { clientIp, rateLimit, sameOrigin } from "@/lib/rate-limit";
import { validateContact } from "@/lib/validation";

export const runtime = "nodejs";

const MIN_FILL_MS = 3000; // humans take longer than 3s to fill the form

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

export async function POST(req: Request) {
  if (!sameOrigin(req)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const limit = rateLimit(`contact:${clientIp(req)}`, 5, 60 * 60 * 1000);
  if (!limit.ok) {
    return NextResponse.json(
      { error: "Too many messages from your connection. Please try again later." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Spam traps: hidden honeypot field + minimum fill time. Bots get a fake success.
  const startedAt = Number(body.startedAt);
  if (typeof body.company === "string" && body.company.length > 0) return NextResponse.json({ ok: true });
  if (!Number.isFinite(startedAt) || Date.now() - startedAt < MIN_FILL_MS) return NextResponse.json({ ok: true });

  const input = {
    name: String(body.name ?? "").trim(),
    email: String(body.email ?? "").trim(),
    subject: String(body.subject ?? "").trim(),
    message: String(body.message ?? "").trim(),
  };
  const errors = validateContact(input);
  if (Object.keys(errors).length) return NextResponse.json({ error: "Please fix the highlighted fields.", errors }, { status: 422 });
  if ((input.message.match(/https?:\/\//g) ?? []).length > 3) {
    return NextResponse.json({ error: "Please include fewer links in your message." }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY is not set — cannot deliver message.");
    return NextResponse.json({ error: "Messaging is temporarily unavailable.", fallback: true }, { status: 503 });
  }

  const to = process.env.CONTACT_TO_EMAIL || profile.email;
  const from = process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: input.email,
        subject: `[Portfolio] ${input.subject}`,
        text: `From: ${input.name} <${input.email}>\n\n${input.message}`,
        html: `<p><strong>From:</strong> ${escapeHtml(input.name)} &lt;${escapeHtml(input.email)}&gt;</p><p><strong>Subject:</strong> ${escapeHtml(input.subject)}</p><hr/><p style="white-space:pre-wrap">${escapeHtml(input.message)}</p>`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("[contact] Resend error", res.status, await res.text().catch(() => ""));
      return NextResponse.json({ error: "Your message couldn't be sent right now.", fallback: true }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] delivery failed", err);
    return NextResponse.json({ error: "Your message couldn't be sent right now.", fallback: true }, { status: 502 });
  }
}
