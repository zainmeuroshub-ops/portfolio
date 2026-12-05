"use client";

import { motion } from "framer-motion";
import { bestOutputTopics, workflowSteps } from "@/lib/ai-hub/guides";

export function BestOutputGuide() {
  return (
    <div className="space-y-12">
      <div>
        <h3 className="font-display text-2xl font-semibold">How to get the best AI output</h3>
        <p className="mt-2 max-w-3xl text-muted">Good results come from the right tool, the right context and a habit of verifying what comes back.</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {bestOutputTopics.map((t, i) => (
            <motion.div
              key={t.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.05 }}
              className="glass rounded-2xl p-5"
            >
              <h4 className="font-semibold">{t.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-muted">{t.body}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-display text-2xl font-semibold">A practical workflow</h3>
        <ol className="relative mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {workflowSteps.map((s, i) => (
            <motion.li
              key={s.title}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: (i % 5) * 0.06 }}
              className="relative rounded-2xl border border-line bg-surface p-4"
            >
              <span className="font-mono text-xs font-bold text-gradient">STEP {String(i + 1).padStart(2, "0")}</span>
              <p className="mt-1.5 font-semibold">{s.title}</p>
              <p className="mt-1 text-sm leading-snug text-muted">{s.body}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </div>
  );
}
