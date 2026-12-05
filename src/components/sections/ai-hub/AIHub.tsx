"use client";

import { AnimatePresence, motion } from "framer-motion";
import { BookOpenCheck, Boxes, Code2, Coins, GitCompareArrows, Info, Loader2, Target, Wand2 } from "lucide-react";
import dynamic from "next/dynamic";
import { useState, type ComponentType } from "react";
import { hubDisclaimer } from "@/lib/ai-hub/tools";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";
import { ToolsGrid } from "./ToolsGrid";

function PanelLoading() {
  return (
    <div className="grid min-h-[360px] place-items-center text-muted">
      <Loader2 className="animate-spin" size={22} aria-label="Loading" />
    </div>
  );
}

// Everything except the default tab is code-split and loaded only when opened.
const PromptMasterclass = dynamic(() => import("./PromptMasterclass").then((m) => m.PromptMasterclass), { loading: PanelLoading });
const TokenGuide = dynamic(() => import("./TokenGuide").then((m) => m.TokenGuide), { loading: PanelLoading });
const BestOutputGuide = dynamic(() => import("./BestOutputGuide").then((m) => m.BestOutputGuide), { loading: PanelLoading });
const CodingWorkflow = dynamic(() => import("./CodingWorkflow").then((m) => m.CodingWorkflow), { loading: PanelLoading });
const PromptBuilder = dynamic(() => import("./PromptBuilder").then((m) => m.PromptBuilder), { loading: PanelLoading });
const ToolComparison = dynamic(() => import("./ToolComparison").then((m) => m.ToolComparison), { loading: PanelLoading });

const tabs: { id: string; label: string; icon: ComponentType<{ size?: number; className?: string }>; Panel: ComponentType }[] = [
  { id: "tools", label: "AI Tools", icon: Boxes, Panel: ToolsGrid },
  { id: "masterclass", label: "Prompt Masterclass", icon: BookOpenCheck, Panel: PromptMasterclass },
  { id: "tokens", label: "Token Optimization", icon: Coins, Panel: TokenGuide },
  { id: "output", label: "Best AI Output", icon: Target, Panel: BestOutputGuide },
  { id: "coding", label: "AI Coding Workflow", icon: Code2, Panel: CodingWorkflow },
  { id: "builder", label: "Prompt Builder", icon: Wand2, Panel: PromptBuilder },
  { id: "compare", label: "Compare Tools", icon: GitCompareArrows, Panel: ToolComparison },
];

export function AIHub() {
  const [active, setActive] = useState(tabs[0].id);
  const current = tabs.find((t) => t.id === active) ?? tabs[0];
  const Panel = current.Panel;

  const onKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const i = tabs.findIndex((t) => t.id === active);
    const next = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
    setActive(next.id);
    document.getElementById(`ai-hub-tab-${next.id}`)?.focus();
  };

  return (
    <section id="ai-hub" aria-labelledby="ai-hub-title" className="relative py-20 md:py-24">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-24 mx-auto h-72 max-w-3xl rounded-full bg-purple/10 blur-[110px]" />
      <div className="container-x relative">
        <SectionHeading
          id="ai-hub-title"
          eyebrow="AI Knowledge Hub"
          title="AI Tools & Prompt Engineering"
          highlight="Hub."
          description="Explore AI tools, master prompt engineering, reduce token usage, and get better results from AI."
        />

        <Reveal>
          <p className="-mt-4 mb-8 flex max-w-3xl items-start gap-2 text-xs leading-relaxed text-faint">
            <Info size={14} className="mt-0.5 shrink-0" /> {hubDisclaimer}
          </p>
        </Reveal>

        <Reveal>
          <div
            role="tablist"
            aria-label="AI Knowledge Hub sections"
            onKeyDown={onKey}
            className="glass mb-8 flex gap-1.5 overflow-x-auto rounded-2xl p-1.5 lg:flex-wrap lg:overflow-visible"
            data-lenis-prevent
          >
            {tabs.map((t) => {
              const selected = t.id === active;
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  id={`ai-hub-tab-${t.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="ai-hub-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(t.id)}
                  className={cn(
                    "relative inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors lg:flex-auto lg:justify-center",
                    selected ? "text-white" : "text-muted hover:text-ink",
                  )}
                >
                  {selected && (
                    <motion.span
                      layoutId="ai-hub-tab"
                      className="absolute inset-0 rounded-xl bg-[linear-gradient(110deg,var(--purple),var(--blue))] shadow-[0_6px_24px_-8px_rgba(139,92,246,0.9)]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <Icon size={15} className="relative" />
                  <span className="relative">{t.label}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.id}
            id="ai-hub-panel"
            role="tabpanel"
            aria-labelledby={`ai-hub-tab-${current.id}`}
            tabIndex={0}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="outline-none"
          >
            <Panel />
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
