"use client";

import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { useState } from "react";
import { codingWorkflows, safeModificationPrompt, safeModificationRules } from "@/lib/ai-hub/guides";
import { cn } from "@/lib/utils";
import { PromptBlock } from "./shared";

export function CodingWorkflow() {
  const [active, setActive] = useState(0);
  const w = codingWorkflows[active];

  return (
    <div className="space-y-12">
      <div>
        <h3 className="font-display text-2xl font-semibold">AI coding workflow</h3>
        <p className="mt-2 max-w-3xl text-muted">Pick a task to see a sample prompt you can adapt. Replace the details with your own files, names and constraints.</p>
        <div className="mt-6 grid gap-4 lg:grid-cols-[300px_1fr]">
          <div role="tablist" aria-label="Coding tasks" aria-orientation="vertical" className="flex gap-1.5 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0" data-lenis-prevent>
            {codingWorkflows.map((cw, i) => (
              <button
                key={cw.title}
                type="button"
                role="tab"
                id={`ai-coding-tab-${i}`}
                aria-selected={active === i}
                aria-controls="ai-coding-panel"
                onClick={() => setActive(i)}
                className={cn(
                  "shrink-0 rounded-xl px-3.5 py-2 text-left text-sm font-medium transition lg:shrink",
                  active === i ? "bg-[linear-gradient(110deg,var(--purple),var(--blue))] text-white" : "text-muted hover:bg-surface hover:text-ink",
                )}
              >
                {cw.title}
              </button>
            ))}
          </div>
          <motion.div
            key={active}
            id="ai-coding-panel"
            role="tabpanel"
            aria-labelledby={`ai-coding-tab-${active}`}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            <p className="mb-3 font-semibold">{w.title}</p>
            <PromptBlock text={w.prompt} title="sample.prompt" />
          </motion.div>
        </div>
      </div>

      <div className="glass gradient-border rounded-3xl p-6 sm:p-8">
        <div className="flex items-center gap-2">
          <ShieldCheck size={20} className="text-cyan" />
          <h3 className="font-display text-2xl font-semibold">How to ask AI to modify an existing project without breaking functionality</h3>
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <ul className="grid gap-2.5 sm:grid-cols-2">
            {safeModificationRules.map((r) => (
              <li key={r.title} className="rounded-xl border border-line bg-surface p-3.5">
                <p className="text-sm font-semibold">{r.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted">{r.body}</p>
              </li>
            ))}
          </ul>
          <PromptBlock text={safeModificationPrompt} title="safe-change.prompt" />
        </div>
      </div>
    </div>
  );
}
