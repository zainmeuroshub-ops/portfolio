"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { useState } from "react";
import type { AITool } from "@/lib/ai-hub/tools";
import { toolDetails } from "@/lib/ai-hub/tool-details";
import { cn } from "@/lib/utils";
import { BulletList, PromptBlock, ToolLogo } from "./shared";

const views = ["Overview", "Strengths & limits", "Tips", "Prompts", "Better output"] as const;
type View = (typeof views)[number];

function Block({ title, items, tone }: { title: string; items: string[]; tone?: "cyan" | "purple" | "orange" | "pink" }) {
  return (
    <div className="rounded-2xl border border-line bg-surface p-4 sm:p-5">
      <h5 className="mb-3 text-sm font-semibold">{title}</h5>
      <BulletList items={items} tone={tone} />
    </div>
  );
}

/** Loaded on demand when a visitor opens a tool — keeps the detailed content out of the initial bundle. */
export default function ToolDetails({ tool }: { tool: AITool }) {
  const [view, setView] = useState<View>("Overview");
  const d = toolDetails[tool.id];

  return (
    <div className="p-6 sm:p-9">
      <div className="flex flex-wrap items-start gap-4 pr-12">
        <ToolLogo tool={tool} size={56} />
        <div className="min-w-0">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan">{tool.category}</p>
          <h3 id="ai-tool-modal-title" className="mt-1 font-display text-3xl font-bold">
            {tool.name}
          </h3>
          <p className="text-sm text-muted">by {tool.company}</p>
        </div>
      </div>

      <p className="mt-5 leading-relaxed text-muted">{tool.intro}</p>
      <p className="mt-3 text-sm">
        <span className="font-semibold">Best for: </span>
        <span className="text-muted">{tool.bestFor}</span>
      </p>
      <a
        href={tool.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-line-strong px-3.5 py-1.5 text-xs font-medium text-muted transition hover:bg-surface hover:text-ink"
      >
        Official website <ExternalLink size={13} />
        <span className="sr-only">(opens in a new tab)</span>
      </a>

      <div role="tablist" aria-label={`${tool.name} details`} className="mt-7 flex flex-wrap gap-1.5 rounded-2xl border border-line bg-surface p-1.5">
        {views.map((v) => (
          <button
            key={v}
            type="button"
            role="tab"
            id={`ai-tool-tab-${v.replace(/\W+/g, "-")}`}
            aria-selected={view === v}
            aria-controls="ai-tool-view"
            onClick={() => setView(v)}
            className={cn(
              "relative flex-auto rounded-xl px-3 py-2 text-xs font-medium transition-colors sm:flex-none sm:text-sm",
              view === v ? "text-white" : "text-muted hover:text-ink",
            )}
          >
            {view === v && (
              <motion.span layoutId="ai-tool-view-pill" className="absolute inset-0 rounded-xl bg-[linear-gradient(110deg,var(--purple),var(--blue))]" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
            )}
            <span className="relative">{v}</span>
          </button>
        ))}
      </div>

      <motion.div
        key={view}
        id="ai-tool-view"
        role="tabpanel"
        aria-labelledby={`ai-tool-tab-${view.replace(/\W+/g, "-")}`}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="mt-5"
      >
        {!d ? (
          <p className="text-sm text-muted">Details coming soon.</p>
        ) : view === "Overview" ? (
          <div className="grid gap-3 md:grid-cols-3">
            <Block title="Key features" items={d.keyFeatures} />
            <Block title="How developers use it" items={d.devUsage} tone="purple" />
            <Block title="Real-world use cases" items={d.useCases} tone="pink" />
          </div>
        ) : view === "Strengths & limits" ? (
          <div className="grid gap-3 md:grid-cols-2">
            <Block title="Strengths" items={d.strengths} />
            <Block title="Limitations" items={d.limitations} tone="orange" />
          </div>
        ) : view === "Tips" ? (
          <div className="grid gap-3 md:grid-cols-3">
            <Block title="Beginner tips" items={d.beginnerTips} />
            <Block title="Advanced tips" items={d.advancedTips} tone="purple" />
            <Block title="Best practices" items={d.bestPractices} tone="pink" />
          </div>
        ) : view === "Prompts" ? (
          <div className="space-y-3">
            {d.promptExamples.map((p, i) => (
              <PromptBlock key={i} text={p} title={`example-${i + 1}.prompt`} />
            ))}
          </div>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            <Block title="Token usage tips" items={d.tokenTips} />
            <Block title="Getting better outputs" items={d.betterOutput} tone="purple" />
          </div>
        )}
      </motion.div>

      <p className="mt-6 text-xs text-faint">Capabilities, models and limits vary by plan, version and region, so check the official documentation.</p>
    </div>
  );
}
