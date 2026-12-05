"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Bot, Loader2, RotateCcw, Send, Sparkles, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { OPEN_ASSISTANT_EVENT } from "@/lib/events";
import { profile } from "@/lib/data";
import { cn } from "@/lib/utils";

type Msg = { role: "user" | "assistant"; content: string; source?: "ai" | "fallback" };

const SUGGESTIONS = [
  `What is ${profile.firstName}'s tech stack?`,
  "Tell me about the experience at Pixako",
  `What projects has ${profile.firstName} built?`,
  "How can I get in touch?",
];

const greeting: Msg = {
  role: "assistant",
  content: `Hi! I'm ${profile.firstName}'s portfolio assistant. Ask me about skills, experience, projects or how to get in touch.`,
};

export function AssistantWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([greeting]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener(OPEN_ASSISTANT_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_ASSISTANT_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (open) window.setTimeout(() => inputRef.current?.focus(), 250);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        launcherRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  const ask = useCallback(
    async (text: string) => {
      const q = text.trim();
      if (!q || loading) return;
      setError(null);
      setInput("");
      const next: Msg[] = [...messages, { role: "user", content: q }];
      setMessages(next);
      setLoading(true);
      try {
        const res = await fetch("/api/assistant", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          // Drop the canned greeting; only real turns go to the server.
          body: JSON.stringify({ messages: next.filter((m) => m !== greeting).map(({ role, content }) => ({ role, content })) }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.error ?? "The assistant is unavailable right now.");
        setMessages((m) => [...m, { role: "assistant", content: data.answer, source: data.source }]);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Something went wrong.");
        // Restore the question so the visitor can retry.
        setMessages((m) => m.slice(0, -1));
        setInput(q);
      } finally {
        setLoading(false);
      }
    },
    [loading, messages],
  );

  const reset = () => {
    setMessages([greeting]);
    setError(null);
    setInput("");
  };

  const userTurns = messages.filter((m) => m.role === "user").length;

  return (
    <>
      <motion.button
        ref={launcherRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="ai-assistant"
        aria-label={open ? "Close AI assistant" : "Open AI assistant"}
        className="fixed bottom-4 right-4 z-[75] grid h-14 w-14 place-items-center rounded-full bg-[linear-gradient(135deg,var(--purple),var(--blue)_55%,var(--cyan))] text-white shadow-[0_12px_40px_-8px_rgba(139,92,246,0.9)] sm:bottom-6 sm:right-6"
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, type: "spring", stiffness: 260, damping: 18 }}
      >
        {!open && <span aria-hidden className="animate-pulse-ring absolute inset-0 rounded-full bg-purple/50" />}
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={open ? "x" : "bot"} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.18 }}>
            {open ? <X size={22} /> : <Bot size={24} />}
          </motion.span>
        </AnimatePresence>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="ai-assistant"
            role="dialog"
            aria-label="AI portfolio assistant"
            data-lenis-prevent
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="glass gradient-border fixed inset-x-3 bottom-24 z-[75] flex max-h-[min(620px,calc(100svh-120px))] flex-col overflow-hidden rounded-3xl sm:inset-x-auto sm:bottom-24 sm:right-6 sm:w-[400px]"
            style={{ background: "var(--surface-strong)" }}
          >
            <header className="flex items-center gap-3 border-b border-line px-5 py-4">
              <span className="relative grid h-10 w-10 place-items-center rounded-full bg-[linear-gradient(135deg,var(--purple),var(--cyan))] text-white">
                <Sparkles size={18} />
                <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-bg bg-[#22c55e]" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-display font-semibold leading-tight">Ask about {profile.firstName}</p>
                <p className="text-xs text-faint">Answers come only from {profile.firstName}&apos;s real profile</p>
              </div>
              {userTurns > 0 && (
                <button type="button" onClick={reset} aria-label="Start a new conversation" className="grid h-9 w-9 place-items-center rounded-full text-muted transition hover:bg-surface hover:text-ink">
                  <RotateCcw size={16} />
                </button>
              )}
            </header>

            <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite" aria-busy={loading}>
              {messages.map((m, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className={cn("flex", m.role === "user" ? "justify-end" : "justify-start")}>
                  <div
                    className={cn(
                      "max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
                      m.role === "user" ? "rounded-br-md bg-[linear-gradient(135deg,var(--purple),var(--blue))] text-white" : "rounded-bl-md border border-line bg-surface text-ink",
                    )}
                  >
                    <span className="sr-only">{m.role === "user" ? "You said: " : "Assistant: "}</span>
                    {m.content}
                    {m.source === "fallback" && <span className="mt-1.5 block text-[10px] uppercase tracking-wider text-faint">Offline answer</span>}
                  </div>
                </motion.div>
              ))}
              {loading && (
                <div className="flex justify-start" role="status">
                  <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-line bg-surface px-4 py-3">
                    <span className="sr-only">Assistant is typing</span>
                    {[0, 1, 2].map((d) => (
                      <motion.span key={d} className="h-1.5 w-1.5 rounded-full bg-cyan" animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }} transition={{ duration: 0.9, repeat: Infinity, delay: d * 0.15 }} />
                    ))}
                  </div>
                </div>
              )}
              {userTurns === 0 && !loading && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {SUGGESTIONS.map((s) => (
                    <button key={s} type="button" onClick={() => ask(s)} className="rounded-full border border-line bg-surface px-3 py-1.5 text-left text-xs text-muted transition hover:border-line-strong hover:text-ink">
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {error && (
              <p role="alert" className="mx-4 mb-2 rounded-xl border border-pink/40 bg-pink/10 px-3 py-2 text-xs text-pink">
                {error}
              </p>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                ask(input);
              }}
              className="flex items-center gap-2 border-t border-line p-3"
            >
              <label htmlFor="ai-input" className="sr-only">
                Ask a question
              </label>
              <input
                ref={inputRef}
                id="ai-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={600}
                placeholder="Ask a question…"
                autoComplete="off"
                className="min-w-0 flex-1 rounded-full border border-line bg-surface px-4 py-2.5 text-sm text-ink outline-none placeholder:text-faint focus:border-purple"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send question"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[linear-gradient(135deg,var(--purple),var(--blue))] text-white transition disabled:opacity-40"
              >
                {loading ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
