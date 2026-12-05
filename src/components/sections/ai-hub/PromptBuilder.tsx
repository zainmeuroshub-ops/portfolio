"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Eraser, Sparkles, Wand2 } from "lucide-react";
import { useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { estimateTokens, useCopy } from "./shared";

const roles = [
  "Senior frontend developer",
  "Senior full stack developer",
  "Python / FastAPI backend engineer",
  "Node.js backend engineer",
  "Shopify theme developer",
  "WordPress developer",
  "UI/UX designer",
  "Code reviewer",
  "Technical writer",
];
const CUSTOM = "Custom…";

const stackOptions = ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "Express", "Python", "FastAPI", "PostgreSQL", "MongoDB", "Shopify Liquid", "WordPress"];

const quickConstraints = ["Preserve existing functionality", "No new dependencies", "Don't modify unrelated files", "Run build, type check and tests"];

const formats = [
  "Complete code files",
  "Only the changed files or code sections",
  "Step-by-step plan before any code",
  "Explanation with code examples",
  "Concise bullet-point summary",
  "Table",
];

const qualities: Record<string, string> = {
  "Quick prototype": "Quick prototype: working code is enough, keep it simple.",
  "Production-ready": "Production-ready: typed, with error handling, edge cases, accessibility and responsive layout.",
  "Production-ready with tests": "Production-ready with tests: as above, plus unit tests for the main paths and edge cases.",
  "Enterprise-grade": "Enterprise-grade: production-ready with tests, security review, performance considerations and documentation.",
};

interface Fields {
  role: string;
  customRole: string;
  task: string;
  context: string;
  stack: string[];
  extraStack: string;
  requirements: string;
  constraints: string;
  quick: string[];
  format: string;
  quality: string;
}

const empty: Fields = {
  role: roles[0],
  customRole: "",
  task: "",
  context: "",
  stack: [],
  extraStack: "",
  requirements: "",
  constraints: "",
  quick: [],
  format: formats[1],
  quality: "Production-ready",
};

const example: Fields = {
  role: roles[0],
  customRole: "",
  task: "Add a dark/light theme toggle to the existing Navbar component.",
  context: "Portfolio site. Theme is stored in a React context and applied via a data-theme attribute on <html>.",
  stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  extraStack: "",
  requirements: "Toggle is keyboard accessible with an aria-label\nPreference persists in localStorage\nNo flash of the wrong theme on load",
  constraints: "Keep the existing Navbar layout",
  quick: ["Preserve existing functionality", "No new dependencies", "Don't modify unrelated files"],
  format: formats[1],
  quality: "Production-ready",
};

const lines = (s: string) =>
  s
    .split("\n")
    .map((l) => l.trim().replace(/^[-*•]\s*/, ""))
    .filter(Boolean);

export function buildPrompt(f: Fields) {
  const role = f.role === CUSTOM ? f.customRole.trim() : f.role;
  const stack = [...f.stack, ...f.extraStack.split(",").map((s) => s.trim()).filter(Boolean)];
  const reqs = [...lines(f.requirements), qualities[f.quality]];
  const cons = [...f.quick, ...lines(f.constraints)];
  const out: string[] = [];
  if (role) out.push(`Act as a ${role.charAt(0).toLowerCase() + role.slice(1)}.`);
  out.push(`## Task\n${f.task.trim()}`);
  if (f.context.trim()) out.push(`## Project context\n${f.context.trim()}`);
  if (stack.length) out.push(`## Technology stack\n${stack.map((s) => `- ${s}`).join("\n")}`);
  out.push(`## Requirements\n${reqs.map((r) => `- ${r}`).join("\n")}`);
  if (cons.length) out.push(`## Constraints\n${cons.map((c) => `- ${c}`).join("\n")}`);
  out.push(`## Output format\n${f.format}.`);
  out.push("If anything is unclear or missing, ask before you start, and list any assumptions you make.");
  return out.join("\n\n");
}

const inputCls =
  "w-full rounded-xl border border-line bg-surface px-3.5 py-2.5 text-sm text-ink outline-none transition placeholder:text-faint focus:border-purple focus:shadow-[0_0_0_3px_rgba(139,92,246,0.18)]";

function Chip({ on, children, onClick }: { on: boolean; children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-medium transition",
        on ? "border-transparent bg-[linear-gradient(110deg,var(--purple),var(--blue))] text-white" : "border-line text-muted hover:border-line-strong hover:text-ink",
      )}
    >
      {on && <Check size={12} />} {children}
    </button>
  );
}

export function PromptBuilder() {
  const id = useId();
  const [f, setF] = useState<Fields>(empty);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const { state: copyState, copy } = useCopy();
  const taskRef = useRef<HTMLTextAreaElement>(null);
  const outRef = useRef<HTMLDivElement>(null);

  const set = <K extends keyof Fields>(k: K, v: Fields[K]) => setF((p) => ({ ...p, [k]: v }));
  const toggle = (k: "stack" | "quick", v: string) => setF((p) => ({ ...p, [k]: p[k].includes(v) ? p[k].filter((x) => x !== v) : [...p[k], v] }));

  const generate = () => {
    if (!f.task.trim()) {
      setError("Describe the task first. It's the one required field.");
      taskRef.current?.focus();
      return;
    }
    if (f.role === CUSTOM && !f.customRole.trim()) {
      setError("Enter a custom role, or pick one from the list.");
      return;
    }
    setError("");
    setResult(buildPrompt(f));
    window.setTimeout(() => outRef.current?.focus(), 50);
  };

  const clear = () => {
    setF(empty);
    setResult("");
    setError("");
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <form
        className="glass gradient-border space-y-5 rounded-3xl p-6 sm:p-8"
        onSubmit={(e) => {
          e.preventDefault();
          generate();
        }}
        noValidate
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="flex items-center gap-2 font-display text-2xl font-semibold">
            <Wand2 size={20} className="text-cyan" /> Prompt Builder
          </h3>
          <button type="button" onClick={() => { setF(example); setError(""); }} className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan hover:underline">
            <Sparkles size={13} /> Load an example
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={`${id}-role`} className="mb-1.5 block text-sm font-medium">AI role</label>
            <select id={`${id}-role`} value={f.role} onChange={(e) => set("role", e.target.value)} className={inputCls}>
              {[...roles, CUSTOM].map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>
          {f.role === CUSTOM ? (
            <div>
              <label htmlFor={`${id}-custom`} className="mb-1.5 block text-sm font-medium">Custom role</label>
              <input id={`${id}-custom`} value={f.customRole} onChange={(e) => set("customRole", e.target.value)} placeholder="e.g. DevOps engineer" className={inputCls} />
            </div>
          ) : (
            <div>
              <label htmlFor={`${id}-quality`} className="mb-1.5 block text-sm font-medium">Quality level</label>
              <select id={`${id}-quality`} value={f.quality} onChange={(e) => set("quality", e.target.value)} className={inputCls}>
                {Object.keys(qualities).map((q) => (
                  <option key={q} value={q}>{q}</option>
                ))}
              </select>
            </div>
          )}
        </div>

        {f.role === CUSTOM && (
          <div>
            <label htmlFor={`${id}-quality2`} className="mb-1.5 block text-sm font-medium">Quality level</label>
            <select id={`${id}-quality2`} value={f.quality} onChange={(e) => set("quality", e.target.value)} className={inputCls}>
              {Object.keys(qualities).map((q) => (
                <option key={q} value={q}>{q}</option>
              ))}
            </select>
          </div>
        )}

        <div>
          <label htmlFor={`${id}-task`} className="mb-1.5 block text-sm font-medium">
            Task <span className="text-pink">*</span>
          </label>
          <textarea
            ref={taskRef}
            id={`${id}-task`}
            value={f.task}
            onChange={(e) => set("task", e.target.value)}
            rows={3}
            required
            aria-invalid={!!error && !f.task.trim()}
            aria-describedby={error ? `${id}-error` : undefined}
            placeholder="What should the AI do? One clear goal works best."
            className={inputCls}
          />
        </div>

        <div>
          <label htmlFor={`${id}-context`} className="mb-1.5 block text-sm font-medium">Project context</label>
          <textarea id={`${id}-context`} value={f.context} onChange={(e) => set("context", e.target.value)} rows={2} placeholder="What's the project, and what does the AI need to know?" className={inputCls} />
        </div>

        <fieldset>
          <legend className="mb-2 text-sm font-medium">Technology stack</legend>
          <div className="flex flex-wrap gap-1.5">
            {stackOptions.map((s) => (
              <Chip key={s} on={f.stack.includes(s)} onClick={() => toggle("stack", s)}>{s}</Chip>
            ))}
          </div>
          <label htmlFor={`${id}-extra`} className="sr-only">Other technologies</label>
          <input id={`${id}-extra`} value={f.extraStack} onChange={(e) => set("extraStack", e.target.value)} placeholder="Other technologies, comma-separated" className={cn(inputCls, "mt-2.5")} />
        </fieldset>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={`${id}-req`} className="mb-1.5 block text-sm font-medium">Requirements</label>
            <textarea id={`${id}-req`} value={f.requirements} onChange={(e) => set("requirements", e.target.value)} rows={3} placeholder="One per line" className={inputCls} />
          </div>
          <div>
            <label htmlFor={`${id}-con`} className="mb-1.5 block text-sm font-medium">Constraints</label>
            <textarea id={`${id}-con`} value={f.constraints} onChange={(e) => set("constraints", e.target.value)} rows={3} placeholder="One per line" className={inputCls} />
          </div>
        </div>

        <fieldset>
          <legend className="mb-2 text-sm font-medium">Common constraints</legend>
          <div className="flex flex-wrap gap-1.5">
            {quickConstraints.map((c) => (
              <Chip key={c} on={f.quick.includes(c)} onClick={() => toggle("quick", c)}>{c}</Chip>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor={`${id}-format`} className="mb-1.5 block text-sm font-medium">Output format</label>
          <select id={`${id}-format`} value={f.format} onChange={(e) => set("format", e.target.value)} className={inputCls}>
            {formats.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
        </div>

        <p id={`${id}-error`} role="alert" className={cn("text-sm text-pink", !error && "sr-only")}>{error}</p>

        <div className="flex flex-wrap gap-2.5">
          <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(110deg,var(--purple),var(--blue))] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_30px_-10px_rgba(139,92,246,0.8)] transition hover:brightness-110">
            <Wand2 size={15} /> Generate Prompt
          </button>
          <button
            type="button"
            onClick={() => result && copy(result)}
            disabled={!result}
            className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-sm font-semibold transition hover:bg-surface disabled:cursor-not-allowed disabled:opacity-40"
          >
            {copyState === "copied" ? <Check size={15} className="text-cyan" /> : <Copy size={15} />}
            <span aria-live="polite">{copyState === "copied" ? "Copied" : copyState === "failed" ? "Copy failed" : "Copy Prompt"}</span>
          </button>
          <button type="button" onClick={clear} className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-medium text-muted transition hover:text-ink">
            <Eraser size={15} /> Clear Fields
          </button>
        </div>
      </form>

      <div className="lg:sticky lg:top-28 lg:self-start">
        <div ref={outRef} tabIndex={-1} aria-label="Generated prompt" className="overflow-hidden rounded-3xl border border-line bg-[#060818]/85 outline-none focus-visible:ring-2 focus-visible:ring-purple">
          <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-3">
            <span className="flex items-center gap-2">
              <span aria-hidden className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
              </span>
              <span className="font-mono text-[11px] text-white/60">generated.prompt</span>
            </span>
            {result && <span className="font-mono text-[11px] text-white/50">≈ {estimateTokens(result).toLocaleString()} tokens (rough estimate)</span>}
          </div>
          <AnimatePresence mode="wait" initial={false}>
            {result ? (
              <motion.pre
                key={result}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="max-h-[560px] min-h-[320px] overflow-auto whitespace-pre-wrap break-words p-5 font-mono text-[12.5px] leading-relaxed text-[#E2E8F0]"
                data-lenis-prevent
                aria-live="polite"
              >
                {result}
              </motion.pre>
            ) : (
              <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid min-h-[320px] place-items-center p-8 text-center">
                <p className="max-w-xs text-sm text-white/55">Fill in the task (and anything else useful), then press <strong className="text-white/80">Generate Prompt</strong>. Your structured prompt appears here.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
