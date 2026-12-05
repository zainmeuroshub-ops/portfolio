"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Fragment, useMemo, useState } from "react";
import { pythonArchitecture, skillCategories, skills, type SkillCategory } from "@/lib/data";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { TechLogo, logoGlowHex } from "@/components/ui/TechLogo";
import { cn } from "@/lib/utils";

type Filter = "All" | SkillCategory;

function hexToRgb(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`;
}

/** Request flow through a typical FastAPI service — the shape of the Python backends I build. */
function PythonArchitecture() {
  return (
    <Reveal>
      <div className="glass gradient-border relative mt-12 overflow-hidden rounded-3xl p-5 sm:p-8">
        <div aria-hidden className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#009688]/20 blur-[80px]" />
        <div className="relative flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">Backend architecture</p>
            <h3 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">Python &amp; FastAPI services</h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              How a request moves through the Python APIs I build: typed routes, token auth, validated models and a versioned PostgreSQL schema.
            </p>
          </div>
          <div className="flex items-center gap-2" aria-hidden>
            <TechLogo logo="python" size={28} />
            <TechLogo logo="fastapi" size={28} />
          </div>
        </div>

        <ol className="relative mt-8 flex flex-col items-stretch gap-2 lg:flex-row lg:items-stretch" aria-label="FastAPI request flow">
          {pythonArchitecture.map((step, i) => (
            <Fragment key={step.layer}>
              <motion.li
                className="flex flex-1 items-center gap-3 rounded-2xl border border-line bg-surface px-3.5 py-3 lg:flex-col lg:items-center lg:px-2 lg:py-4 lg:text-center"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.07, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <span
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-xl"
                  style={{ background: `rgba(${hexToRgb(logoGlowHex(step.logo))},0.12)` }}
                >
                  <TechLogo logo={step.logo} size={20} />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold">{step.layer}</span>
                  <span className="block text-xs leading-snug text-faint">{step.detail}</span>
                </span>
              </motion.li>
              {i < pythonArchitecture.length - 1 && (
                <li aria-hidden className="flex items-center justify-center text-faint">
                  <ArrowDown size={14} className="lg:hidden" />
                  <ArrowRight size={14} className="hidden lg:block" />
                </li>
              )}
            </Fragment>
          ))}
        </ol>
      </div>
    </Reveal>
  );
}

export function Skills() {
  const [filter, setFilter] = useState<Filter>("All");
  const filters: Filter[] = ["All", ...skillCategories];
  const visible = useMemo(() => (filter === "All" ? skills : skills.filter((s) => s.category === filter)), [filter]);

  return (
    <section id="skills" aria-labelledby="skills-title" className="relative py-20 md:py-24">
      <div className="container-x">
        <SectionHeading
          id="skills-title"
          eyebrow="Technical skills"
          title="A full stack"
          highlight="toolkit."
          description="The tools I use every day, grouped by where they sit in the stack."
        />

        {/* category dashboard */}
        <Reveal>
          <div role="tablist" aria-label="Filter skills by category" className="glass mb-10 flex flex-wrap gap-1.5 rounded-2xl p-1.5">
            {filters.map((f) => {
              const count = f === "All" ? skills.length : skills.filter((s) => s.category === f).length;
              const selected = filter === f;
              return (
                <button
                  key={f}
                  role="tab"
                  aria-selected={selected}
                  aria-controls="skills-grid"
                  onClick={() => setFilter(f)}
                  className={cn(
                    "relative flex-auto whitespace-nowrap rounded-xl px-3 py-2.5 text-sm font-medium transition-colors sm:flex-none sm:px-4",
                    selected ? "text-white" : "text-muted hover:text-ink",
                  )}
                >
                  {selected && (
                    <motion.span
                      layoutId="skill-tab"
                      className="absolute inset-0 rounded-xl bg-[linear-gradient(110deg,var(--purple),var(--blue))] shadow-[0_6px_24px_-8px_rgba(139,92,246,0.9)]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">
                    {f} <span className={cn("ml-1 font-mono text-xs", selected ? "text-white/70" : "text-faint")}>{count}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <motion.ul id="skills-grid" role="tabpanel" aria-label={`${filter} skills`} layout className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          <AnimatePresence mode="popLayout">
            {visible.map((skill, i) => {
              const rgb = hexToRgb(logoGlowHex(skill.logo));
              return (
                <motion.li
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.85, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ duration: 0.35, delay: Math.min(i * 0.02, 0.3), ease: [0.22, 1, 0.36, 1] }}
                  aria-label={`${skill.name}, ${skill.category}`}
                >
                  <TiltCard className="h-full px-3 py-3 sm:py-5" glow={rgb}>
                    <div className="flex min-w-0 flex-col items-center text-center min-[360px]:flex-row min-[360px]:gap-2.5 min-[360px]:text-left sm:flex-col sm:gap-0 sm:text-center">
                      <span
                        className="relative grid h-11 w-11 shrink-0 place-items-center rounded-xl transition-transform sm:h-14 sm:w-14 sm:rounded-2xl duration-500 group-hover:-translate-y-1 group-hover:scale-110"
                        style={{
                          background: `linear-gradient(135deg, rgba(${rgb},0.16), rgba(${rgb},0.03))`,
                          boxShadow: `inset 0 0 0 1px rgba(${rgb},0.28)`,
                        }}
                        aria-hidden
                      >
                        <span
                          className="absolute inset-1 rounded-xl opacity-0 blur-lg transition-opacity duration-500 group-hover:opacity-60"
                          style={{ background: `rgba(${rgb},0.5)` }}
                        />
                        <TechLogo logo={skill.logo} size={28} className="relative" />
                      </span>
                      <p className="mt-2 min-w-0 text-[13px] font-semibold leading-tight min-[360px]:mt-0 sm:mt-3 sm:text-sm">{skill.name}</p>
                      <p className="mt-1 hidden text-[11px] text-faint sm:block">{skill.category}</p>
                    </div>
                  </TiltCard>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>

        <PythonArchitecture />
      </div>
    </section>
  );
}
