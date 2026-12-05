"use client";

import { Check, Copy } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { AITool } from "@/lib/ai-hub/tools";
import { TechLogo } from "@/components/ui/TechLogo";
import { cn } from "@/lib/utils";

/** Copies text to the clipboard, with a fallback for browsers without the async Clipboard API. */
export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall through to the legacy path */
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

export function useCopy() {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const copy = useCallback(async (text: string) => {
    const ok = await copyText(text);
    setState(ok ? "copied" : "failed");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 2000);
  }, []);
  return { state, copy };
}

export function CopyButton({ text, label = "Copy", className }: { text: string; label?: string; className?: string }) {
  const { state, copy } = useCopy();
  return (
    <button
      type="button"
      onClick={() => copy(text)}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-surface px-3 py-1.5 text-xs font-medium text-muted transition hover:text-ink",
        className,
      )}
    >
      {state === "copied" ? <Check size={13} className="text-cyan" /> : <Copy size={13} />}
      <span aria-live="polite">{state === "copied" ? "Copied" : state === "failed" ? "Copy failed" : label}</span>
    </button>
  );
}

/** Code-style panel for prompts, with a working copy button. */
export function PromptBlock({ text, title, className }: { text: string; title?: string; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-2xl border border-line bg-[#060818]/80", className)}>
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-2">
        <span className="flex items-center gap-2">
          <span aria-hidden className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
          </span>
          {title && <span className="font-mono text-[11px] text-white/60">{title}</span>}
        </span>
        <CopyButton text={text} className="border-white/15 bg-white/5 text-white/70 hover:text-white" />
      </div>
      <pre className="max-h-[420px] overflow-auto whitespace-pre-wrap break-words p-4 font-mono text-[12.5px] leading-relaxed text-[#E2E8F0]" data-lenis-prevent>
        {text}
      </pre>
    </div>
  );
}

/** Official logo where available; otherwise a neutral monogram (never an imitation logo). */
export function ToolLogo({ tool, size = 44 }: { tool: AITool; size?: number }) {
  const inner = Math.round(size * 0.55);
  return (
    <span
      className="relative grid shrink-0 place-items-center rounded-xl"
      style={{
        width: size,
        height: size,
        background: `linear-gradient(135deg, ${tool.accent}2e, ${tool.accent}0a)`,
        boxShadow: `inset 0 0 0 1px ${tool.accent}55`,
      }}
      aria-hidden
    >
      {tool.logo ? (
        <TechLogo logo={tool.logo} size={inner} />
      ) : (
        <span className="font-display font-bold tracking-tight text-ink" style={{ fontSize: Math.round(size * 0.3) }}>
          {tool.monogram}
        </span>
      )}
    </span>
  );
}

export function BulletList({ items, tone = "cyan" }: { items: string[]; tone?: "cyan" | "purple" | "orange" | "pink" }) {
  const dot = { cyan: "bg-cyan", purple: "bg-purple", orange: "bg-orange", pink: "bg-pink" }[tone];
  return (
    <ul className="space-y-2">
      {items.map((it) => (
        <li key={it} className="flex gap-2.5 text-sm leading-relaxed text-muted">
          <span aria-hidden className={cn("mt-2 h-1.5 w-1.5 shrink-0 rounded-full", dot)} />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Rough token estimate. Real tokenizers differ by model; for English text a common
 * rule of thumb is about 4 characters per token. Shown only as an approximation.
 */
export function estimateTokens(text: string) {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return Math.max(1, Math.round(trimmed.length / 4));
}
