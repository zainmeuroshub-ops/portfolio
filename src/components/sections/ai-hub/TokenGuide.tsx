"use client";

import { motion } from "framer-motion";
import { Calculator, CheckCircle2, Info, Scale } from "lucide-react";
import { useId, useMemo, useState } from "react";
import { notShorterPoints, tokenExample, tokenTechniques } from "@/lib/ai-hub/guides";
import { WeakStrong } from "./PromptMasterclass";
import { estimateTokens } from "./shared";

function TokenEstimator() {
  const id = useId();
  const [text, setText] = useState("");
  const stats = useMemo(() => {
    const t = text.trim();
    return { chars: t.length, words: t ? t.split(/\s+/).length : 0, tokens: estimateTokens(t) };
  }, [text]);

  return (
    <div className="glass gradient-border rounded-3xl p-6 sm:p-8">
      <div className="flex items-center gap-2">
        <Calculator size={18} className="text-cyan" />
        <h4 className="font-display text-xl font-semibold">Rough token estimator</h4>
      </div>
      <p className="mt-2 text-sm text-muted">
        Paste a prompt to get an approximate size. This uses the common rule of thumb of about four characters per token for English text. Actual counts depend on
        the model&apos;s tokenizer, the language and any code, so treat it as a guide only.
      </p>
      <label htmlFor={`${id}-text`} className="sr-only">
        Text to estimate
      </label>
      <textarea
        id={`${id}-text`}
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={5}
        placeholder="Paste or type a prompt…"
        className="mt-4 w-full resize-y rounded-xl border border-line bg-surface px-4 py-3 font-mono text-sm text-ink outline-none transition placeholder:text-faint focus:border-purple"
      />
      <dl className="mt-4 grid grid-cols-3 gap-3" aria-live="polite">
        {[
          { k: "Characters", v: stats.chars },
          { k: "Words", v: stats.words },
          { k: "≈ Tokens (estimate)", v: stats.tokens },
        ].map((s) => (
          <div key={s.k} className="rounded-xl border border-line bg-surface p-3 text-center">
            <dt className="text-[11px] text-faint">{s.k}</dt>
            <dd className="mt-1 font-display text-2xl font-bold">{s.v.toLocaleString()}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-4 flex justify-end">
        <button type="button" onClick={() => setText("")} className="rounded-full border border-line-strong px-3.5 py-1.5 text-xs font-medium text-muted transition hover:text-ink">
          Clear
        </button>
      </div>
    </div>
  );
}

export function TokenGuide() {
  return (
    <div className="space-y-12">
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h3 className="font-display text-2xl font-semibold">How to reduce token usage and get more value from AI</h3>
          <p className="mt-3 leading-relaxed text-muted">
            AI models read and write text in small chunks called <strong className="text-ink">tokens</strong>, which are often a word or part of a word. Both your input (prompt,
            pasted code, conversation history) and the model&apos;s output count. Tokens affect cost on usage-based plans, how much fits in the model&apos;s context window,
            and how quickly you reach usage limits.
          </p>
        </div>
        <div className="rounded-2xl border border-orange/40 bg-orange/10 p-5">
          <p className="flex items-center gap-2 font-semibold">
            <Scale size={17} className="text-orange" /> Shorter isn&apos;t always better
          </p>
          <ul className="mt-3 space-y-2">
            {notShorterPoints.map((pt) => (
              <li key={pt} className="flex gap-2 text-sm text-ink">
                <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" /> {pt}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {tokenTechniques.map((t, i) => (
          <motion.li
            key={t.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: (i % 3) * 0.05 }}
            className="glass rounded-2xl p-5"
          >
            <p className="flex items-center gap-2 font-semibold">
              <CheckCircle2 size={16} className="shrink-0 text-cyan" /> {t.title}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted">{t.body}</p>
          </motion.li>
        ))}
      </ol>

      <div>
        <h3 className="font-display text-2xl font-semibold">Token-efficient prompt example</h3>
        <div className="mt-5">
          <WeakStrong weak={tokenExample.weak} strong={tokenExample.better} strongLabel="Better prompt" />
        </div>
        <div className="mt-4 rounded-2xl border border-line bg-surface p-5">
          <p className="text-sm font-semibold">Why the second prompt is more efficient</p>
          <ul className="mt-3 grid gap-2.5 md:grid-cols-2">
            {tokenExample.why.map((w) => (
              <li key={w} className="flex gap-2 text-sm text-muted">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-cyan" /> {w}
              </li>
            ))}
          </ul>
          <p className="mt-4 flex items-start gap-2 text-xs text-faint">
            <Info size={14} className="mt-0.5 shrink-0" /> Actual savings depend on the tool, the model and your codebase, so no specific figure is claimed here.
          </p>
        </div>
      </div>

      <TokenEstimator />
    </div>
  );
}
