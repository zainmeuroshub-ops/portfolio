"use client";

import { Info } from "lucide-react";
import { useState } from "react";
import { aiTools, compareRows } from "@/lib/ai-hub/tools";
import { cn } from "@/lib/utils";
import { ToolLogo } from "./shared";

const MAX = 4;

export function ToolComparison() {
  const [selected, setSelected] = useState<string[]>(["chatgpt", "claude-code", "copilot"]);
  const tools = aiTools.filter((t) => selected.includes(t.id));

  const toggle = (id: string) =>
    setSelected((s) => (s.includes(id) ? (s.length > 1 ? s.filter((x) => x !== id) : s) : s.length < MAX ? [...s, id] : s));

  return (
    <div>
      <h3 className="font-display text-2xl font-semibold">Compare AI tools</h3>
      <p className="mt-2 max-w-3xl text-muted">
        Choose up to {MAX} tools to compare side by side. No tool is best at everything. The right choice depends on the task.
      </p>

      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label={`Select up to ${MAX} tools to compare`}>
        {aiTools.map((t) => {
          const on = selected.includes(t.id);
          const disabled = !on && selected.length >= MAX;
          return (
            <button
              key={t.id}
              type="button"
              aria-pressed={on}
              disabled={disabled}
              onClick={() => toggle(t.id)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border py-1 pl-1 pr-3 text-xs font-medium transition disabled:cursor-not-allowed disabled:opacity-40",
                on ? "border-purple bg-purple/15 text-ink" : "border-line text-muted hover:border-line-strong hover:text-ink",
              )}
            >
              <ToolLogo tool={t} size={24} />
              {t.name}
            </button>
          );
        })}
      </div>
      <p className="mt-2 text-xs text-faint" aria-live="polite">
        {selected.length} of {MAX} selected{selected.length === 1 ? ", and at least one tool stays selected" : ""}.
      </p>

      <div className="glass mt-6 overflow-x-auto rounded-3xl" data-lenis-prevent>
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <caption className="sr-only">Comparison of selected AI tools</caption>
          <thead>
            <tr className="border-b border-line">
              <th scope="col" className="w-44 p-4 text-xs font-medium uppercase tracking-wider text-faint">Criteria</th>
              {tools.map((t) => (
                <th key={t.id} scope="col" className="p-4 align-bottom">
                  <span className="flex items-center gap-2.5">
                    <ToolLogo tool={t} size={32} />
                    <span>
                      <span className="block font-semibold">{t.name}</span>
                      <span className="block text-xs font-normal text-faint">{t.company}</span>
                    </span>
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {compareRows.map((r) => (
              <tr key={r.key} className="border-b border-line last:border-0">
                <th scope="row" className="p-4 align-top text-xs font-semibold text-ink">{r.label}</th>
                {tools.map((t) => (
                  <td key={t.id} className="p-4 align-top leading-relaxed text-muted">{t.compare[r.key]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-4 flex items-start gap-2 text-xs text-faint">
        <Info size={14} className="mt-0.5 shrink-0" /> Features, model access, context limits and integrations often depend on subscription plan, model version and region.
        Descriptions are qualitative summaries, not benchmarks.
      </p>
    </div>
  );
}
