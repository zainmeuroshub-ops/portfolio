"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Calendar, ChevronDown, MapPin } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { experience, skills, type Experience as Job } from "@/lib/data";
import { useApp } from "@/components/providers/Providers";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { TechLogo } from "@/components/ui/TechLogo";
import { cn } from "@/lib/utils";

/** Company mark: a real logo when one is provided, otherwise a monogram (no invented logos). */
function CompanyMark({ job }: { job: Job }) {
  const words = job.company.replace(/\(.*?\)|\b(Pvt|Ltd)\b\.?/gi, "").split(/\s+/).filter(Boolean);
  // "Pixako Technologies" → PT; a single camel-case name like "EurosHub" → EH
  const initials = (words.length > 1 ? words.map((w) => w[0]).join("") : (words[0]?.match(/[A-Z]/g)?.join("") ?? words[0]?.[0] ?? ""))
    .slice(0, 2)
    .toUpperCase();
  return (
    <span
      aria-hidden
      className={cn(
        "relative hidden h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-xl font-display text-sm font-bold text-white sm:grid",
        job.current
          ? "bg-[linear-gradient(135deg,var(--cyan),var(--blue))] shadow-[0_10px_30px_-10px_var(--cyan)]"
          : "bg-[linear-gradient(135deg,var(--purple),var(--blue))] opacity-90",
      )}
    >
      {job.logo ? <Image src={job.logo} alt="" fill sizes="56px" className="object-contain p-2" /> : initials}
    </span>
  );
}

const logoFor = (name: string) => skills.find((s) => s.name === name)?.logo;

export function Experience() {
  const root = useRef<HTMLElement>(null);
  const { reducedMotion } = useApp();
  const [open, setOpen] = useState<number | null>(0);

  useGSAP(
    () => {
      if (reducedMotion) return;
      // The glowing spine draws itself as you scroll through the timeline.
      gsap.fromTo(
        "[data-tl='beam']",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: "[data-tl='list']", start: "top 70%", end: "bottom 60%", scrub: 0.6 },
        },
      );
      gsap.utils.toArray<HTMLElement>("[data-tl='node']").forEach((node) => {
        gsap.from(node, {
          scale: 0,
          duration: 0.7,
          ease: "back.out(2.5)",
          scrollTrigger: { trigger: node, start: "top 75%" },
        });
      });
    },
    { scope: root, dependencies: [reducedMotion] },
  );

  return (
    <section ref={root} id="experience" aria-labelledby="experience-title" className="relative py-20 md:py-24">
      <div className="container-x">
        <SectionHeading
          id="experience-title"
          eyebrow="Professional experience"
          title="Where I've been"
          highlight="building."
          description="From internship to Senior Web Developer, shipping features that real people use every day."
        />

        <ol data-tl="list" className="relative ml-3 md:ml-6">
          {/* spine */}
          <span aria-hidden className="absolute left-0 top-2 bottom-2 w-px bg-line" />
          <span
            aria-hidden
            data-tl="beam"
            className="absolute left-0 top-2 bottom-2 w-px origin-top bg-[linear-gradient(180deg,var(--cyan),var(--purple),var(--pink))] shadow-[0_0_12px_rgba(139,92,246,0.9)]"
          />

          {experience.map((job, i) => {
            const isOpen = open === i;
            const panelId = `exp-panel-${i}`;
            return (
              <li key={job.role + job.company} className="relative pb-10 pl-8 last:pb-0 md:pl-14">
                {/* node */}
                <span
                  data-tl="node"
                  aria-hidden
                  className={cn("absolute grid place-items-center", job.current ? "-left-[12px] top-7 h-6 w-6" : "-left-[9px] top-6 h-[18px] w-[18px]")}
                >
                  {job.current && <span className="animate-pulse-ring absolute h-full w-full rounded-full bg-cyan/60" />}
                  <span
                    className={cn(
                      "relative h-full w-full rounded-full border-2 border-bg",
                      job.current ? "bg-cyan shadow-[0_0_22px_var(--cyan)]" : "bg-purple shadow-[0_0_14px_var(--purple)]",
                    )}
                  />
                </span>

                <Reveal>
                  <article
                    className={cn(
                      "glass gradient-border relative overflow-hidden rounded-2xl transition-[box-shadow,transform] duration-500 hover:-translate-y-0.5",
                      (isOpen || job.current) && "shadow-[var(--glow)]",
                    )}
                  >
                    {job.current && (
                      <span aria-hidden className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-cyan/15 blur-[70px]" />
                    )}
                    <h3 className="relative">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpen(isOpen ? null : i)}
                        className="flex w-full items-start justify-between gap-4 rounded-2xl p-5 text-left sm:p-7"
                      >
                        <span className="flex min-w-0 gap-4">
                          <CompanyMark job={job} />
                          <span className="min-w-0">
                            <span className="flex flex-wrap items-center gap-2">
                              <span className="font-display text-xl font-semibold sm:text-2xl">{job.role}</span>
                              {job.current ? (
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan/15 px-2.5 py-0.5 text-[11px] font-medium text-cyan">
                                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan" /> Current position
                                </span>
                              ) : (
                                <span className="rounded-full bg-surface px-2.5 py-0.5 text-[11px] font-medium text-faint ring-1 ring-[var(--border)]">Previous</span>
                              )}
                              {job.type && <span className="rounded-full bg-orange/15 px-2.5 py-0.5 text-[11px] font-medium text-orange">{job.type}</span>}
                            </span>
                            <span className="mt-1 block font-medium text-gradient">{job.company}</span>
                            <span className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-faint">
                              <span className="inline-flex items-center gap-1.5"><Calendar size={14} /> {job.period}</span>
                              {job.location && <span className="inline-flex items-center gap-1.5"><MapPin size={14} /> {job.location}</span>}
                            </span>
                            <span className="mt-3 block text-sm leading-relaxed text-muted sm:text-base">{job.summary}</span>
                          </span>
                        </span>
                        <span className={cn("mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line transition-transform duration-300", isOpen && "rotate-180 border-line-strong")}>
                          <ChevronDown size={16} />
                        </span>
                      </button>
                    </h3>

                    {job.website && (
                      <div className="relative -mt-2 pb-5 pl-5 pr-5 sm:pl-[6.25rem] sm:pr-7">
                        <a
                          href={job.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/link inline-flex items-center gap-1.5 rounded-full border border-line-strong px-3 py-1.5 text-xs font-medium text-muted transition hover:bg-surface hover:text-ink"
                        >
                          Visit {job.company} website
                          <ArrowUpRight size={13} className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                          <span className="sr-only">(opens in a new tab)</span>
                        </a>
                      </div>
                    )}

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                          className="relative overflow-hidden"
                        >
                          <div className="border-t border-line px-5 pb-6 pt-5 sm:px-7">
                            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-faint">
                              {job.current ? "Responsibilities" : "Highlights"}
                            </p>
                            <ul className="grid gap-2.5 md:grid-cols-2">
                              {job.highlights.map((h, j) => (
                                <motion.li
                                  key={h}
                                  initial={{ opacity: 0, x: -8 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: Math.min(0.04 * j, 0.4) }}
                                  className="flex gap-2.5 text-sm text-ink"
                                >
                                  <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[linear-gradient(135deg,var(--purple),var(--cyan))]" />
                                  {h}
                                </motion.li>
                              ))}
                            </ul>
                            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                              {job.stack.map((t) => {
                                const logo = logoFor(t);
                                return (
                                  <li
                                    key={t}
                                    className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 font-mono text-xs text-muted transition hover:border-line-strong hover:text-ink"
                                  >
                                    {logo && <TechLogo logo={logo} size={13} />}
                                    {t}
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
