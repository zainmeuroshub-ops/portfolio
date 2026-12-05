"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Loader2 } from "lucide-react";
import dynamic from "next/dynamic";
import { useCallback, useMemo, useState } from "react";
import { aiTools, type AITool, type AIToolCategory } from "@/lib/ai-hub/tools";
import { TiltCard } from "@/components/ui/TiltCard";
import { Modal } from "@/components/ui/Modal";
import { cn } from "@/lib/utils";
import { ToolLogo } from "./shared";

const ToolDetails = dynamic(() => import("./ToolDetails"), {
  ssr: false,
  loading: () => (
    <div className="grid min-h-[320px] place-items-center text-muted">
      <Loader2 className="animate-spin" size={22} aria-label="Loading details" />
    </div>
  ),
});

const groups: { label: string; categories: AIToolCategory[] | null }[] = [
  { label: "All", categories: null },
  { label: "Assistants", categories: ["General assistant"] },
  { label: "Coding", categories: ["Coding agent", "Agentic IDE", "AI code editor", "Code assistant"] },
  { label: "Builders", categories: ["App builder", "UI generator"] },
  { label: "Research & models", categories: ["Answer engine", "Open-weight models"] },
];

function hexToRgb(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`;
}

export function ToolsGrid() {
  const [group, setGroup] = useState(0);
  const [active, setActive] = useState<AITool | null>(null);
  const close = useCallback(() => setActive(null), []);
  const visible = useMemo(() => {
    const cats = groups[group].categories;
    return cats ? aiTools.filter((t) => cats.includes(t.category)) : aiTools;
  }, [group]);

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filter AI tools">
        {groups.map((g, i) => (
          <button
            key={g.label}
            type="button"
            aria-pressed={group === i}
            onClick={() => setGroup(i)}
            className={cn(
              "min-h-9 rounded-full border px-3.5 py-2 text-xs font-medium transition sm:text-sm",
              group === i ? "border-transparent bg-[linear-gradient(110deg,var(--purple),var(--blue))] text-white" : "border-line text-muted hover:border-line-strong hover:text-ink",
            )}
          >
            {g.label}
          </button>
        ))}
      </div>

      <motion.ul layout className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {visible.map((tool, i) => (
            <motion.li
              key={tool.id}
              layout
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.35, delay: Math.min(i * 0.03, 0.25) }}
            >
              <TiltCard className="h-full p-5" max={7} glow={hexToRgb(tool.accent)}>
                <article className="flex h-full flex-col">
                  <div className="flex items-center gap-3">
                    <span className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:scale-105">
                      <ToolLogo tool={tool} />
                    </span>
                    <div className="min-w-0">
                      <h4 className="truncate font-display text-lg font-semibold leading-tight">{tool.name}</h4>
                      <p className="truncate text-xs text-faint">{tool.company}</p>
                    </div>
                  </div>
                  <span className="mt-4 w-fit rounded-full bg-cyan/10 px-2.5 py-0.5 text-[11px] font-medium text-cyan">{tool.category}</span>
                  <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-muted">{tool.intro}</p>
                  <button
                    type="button"
                    onClick={() => setActive(tool)}
                    aria-label={`Explore details for ${tool.name}`}
                    className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-full border border-line-strong px-3.5 py-1.5 text-xs font-semibold text-ink transition hover:bg-surface"
                  >
                    Explore details <ArrowUpRight size={14} />
                  </button>
                </article>
              </TiltCard>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <p className="mt-5 text-xs text-faint">
        Logos are official marks from Simple Icons. Where no official asset is available in that set (OpenAI, Google Antigravity, Grok, Lovable), a neutral monogram is shown instead.
      </p>

      <Modal open={!!active} onClose={close} labelledBy="ai-tool-modal-title" wide>
        {active && <ToolDetails tool={active} />}
      </Modal>
    </div>
  );
}
