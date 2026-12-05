"use client";

import { motion } from "framer-motion";
import { CheckCircle2, XCircle } from "lucide-react";
import { useState } from "react";
import { promptPairs, promptPrinciples } from "@/lib/ai-hub/guides";
import { cn } from "@/lib/utils";

export function WeakStrong({ weak, strong, weakLabel = "Weak prompt", strongLabel = "Strong prompt" }: { weak: string; strong: string; weakLabel?: string; strongLabel?: string }) {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      <div className="rounded-2xl border border-[#EF4444]/35 bg-[#EF4444]/[0.06] p-5">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#F87171]">
          <XCircle size={15} /> {weakLabel}
        </p>
        <p className="mt-3 font-mono text-[13px] leading-relaxed text-ink">&ldquo;{weak}&rdquo;</p>
      </div>
      <div className="rounded-2xl border border-[#22C55E]/35 bg-[#22C55E]/[0.06] p-5">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#4ADE80]">
          <CheckCircle2 size={15} /> {strongLabel}
        </p>
        <p className="mt-3 font-mono text-[13px] leading-relaxed text-ink">&ldquo;{strong}&rdquo;</p>
      </div>
    </div>
  );
}

export function PromptMasterclass() {
  const [pair, setPair] = useState(0);
  const p = promptPairs[pair];

  return (
    <div className="space-y-12">
      <div>
        <h3 className="font-display text-2xl font-semibold">How to write a good prompt</h3>
        <p className="mt-2 max-w-3xl text-muted">Ten habits that turn vague requests into precise instructions. You won&apos;t need all ten every time. Use the ones that remove ambiguity for your task.</p>
        <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {promptPrinciples.map((pr, i) => (
            <motion.li
              key={pr.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.06 }}
              className="glass rounded-2xl p-5 transition hover:border-line-strong"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[linear-gradient(135deg,var(--purple),var(--blue))] font-mono text-xs font-bold text-white">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h4 className="font-semibold leading-tight">{pr.title}</h4>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">{pr.body}</p>
              {pr.example && <p className="mt-3 rounded-lg border border-line bg-surface px-3 py-2 font-mono text-[12px] leading-relaxed text-ink">{pr.example}</p>}
            </motion.li>
          ))}
        </ol>
      </div>

      <div>
        <h3 className="font-display text-2xl font-semibold">Weak vs strong prompts</h3>
        <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Choose an example">
          {promptPairs.map((pp, i) => (
            <button
              key={pp.label}
              type="button"
              aria-pressed={pair === i}
              onClick={() => setPair(i)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-xs font-medium transition sm:text-sm",
                pair === i ? "border-transparent bg-[linear-gradient(110deg,var(--purple),var(--blue))] text-white" : "border-line text-muted hover:text-ink",
              )}
            >
              {pp.label}
            </button>
          ))}
        </div>
        <motion.div key={pair} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="mt-5">
          <WeakStrong weak={p.weak} strong={p.strong} />
          <div className="mt-4 rounded-2xl border border-line bg-surface p-5">
            <p className="text-sm font-semibold">Why the strong version works</p>
            <ul className="mt-2 grid gap-2 sm:grid-cols-3">
              {p.why.map((w) => (
                <li key={w} className="flex gap-2 text-sm text-muted">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-cyan" /> {w}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
