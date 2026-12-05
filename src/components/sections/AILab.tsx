"use client";

import { motion } from "framer-motion";
import { Bot, Cpu, FlaskConical, Info, MessageSquareText, Radar } from "lucide-react";
import dynamic from "next/dynamic";
import { aiConcepts, type AIConcept } from "@/lib/data";
import { useInView, useIsMobile, useOnceInView, useWebGLSupport } from "@/lib/hooks";
import { useApp } from "@/components/providers/Providers";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { MagneticButton } from "@/components/ui/Magnetic";
import { cn } from "@/lib/utils";
import { OPEN_ASSISTANT_EVENT } from "@/lib/events";

const BrainScene = dynamic(() => import("@/components/three/BrainScene"), { ssr: false });


const statusStyle: Record<AIConcept["status"], { cls: string; Icon: typeof Bot }> = {
  "Live on this site": { cls: "bg-[#22c55e]/15 text-[#22c55e] border-[#22c55e]/30", Icon: Radar },
  "In Exploration": { cls: "bg-cyan/15 text-cyan border-cyan/30", Icon: FlaskConical },
  Concept: { cls: "bg-orange/15 text-orange border-orange/30", Icon: Cpu },
};

const floatingChips = [
  { t: "LLMs", pos: "left-[4%] top-[12%]" },
  { t: "Prompt design", pos: "right-[2%] top-[18%]" },
  { t: "Embeddings", pos: "left-[0%] bottom-[22%]" },
  { t: "Tool use", pos: "right-[6%] bottom-[14%]" },
];

function HUD() {
  const mobile = useIsMobile();
  const webgl = useWebGLSupport();
  const { reducedMotion } = useApp();
  const [lazyRef, seen] = useOnceInView<HTMLDivElement>("300px");
  const [viewRef, inView] = useInView<HTMLDivElement>("0px");

  return (
    <div ref={lazyRef} className="relative">
      <div ref={viewRef} className="glass relative aspect-square overflow-hidden rounded-3xl">
        {/* HUD chrome */}
        <div aria-hidden className="pointer-events-none absolute inset-0 z-10">
          {["left-3 top-3 border-l border-t", "right-3 top-3 border-r border-t", "left-3 bottom-3 border-l border-b", "right-3 bottom-3 border-r border-b"].map((c) => (
            <span key={c} className={`absolute h-6 w-6 border-cyan/70 ${c}`} />
          ))}
          <div className="absolute inset-x-0 top-0 h-full bg-[repeating-linear-gradient(0deg,transparent_0_3px,rgba(34,211,238,0.035)_3px_4px)]" />
          {!reducedMotion && (
            <motion.div
              className="absolute inset-x-0 h-24 bg-[linear-gradient(180deg,transparent,rgba(34,211,238,0.12),transparent)]"
              animate={{ top: ["-20%", "110%"] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
            />
          )}
          <div className="absolute left-6 top-6 font-mono text-[10px] uppercase leading-relaxed tracking-widest text-cyan/80">
            neural.core
            <br />
            <span className="text-faint">nodes, edges, signals</span>
          </div>
          <div className="absolute bottom-6 right-6 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-[#22c55e]">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#22c55e]" /> assistant online
          </div>
        </div>

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.25),transparent_65%)]" />
        {webgl && seen ? (
          <BrainScene mobile={mobile} active={inView} reducedMotion={reducedMotion} />
        ) : (
          <div className="absolute inset-0 grid place-items-center" aria-hidden>
            <div className="h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.5),rgba(139,92,246,0.2)_50%,transparent_70%)] blur-sm" />
          </div>
        )}
      </div>

      {floatingChips.map((c, i) => (
        <motion.span
          key={c.t}
          aria-hidden
          className={`glass absolute ${c.pos} hidden rounded-full px-3 py-1.5 font-mono text-[11px] text-muted sm:block`}
          animate={reducedMotion ? undefined : { y: [0, -10, 0] }}
          transition={{ duration: 3.5 + i * 0.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-purple align-middle" />
          {c.t}
        </motion.span>
      ))}
    </div>
  );
}

export function AILab() {
  return (
    <section id="ai-lab" aria-labelledby="ai-lab-title" className="relative overflow-hidden py-14 md:py-16">
      <div aria-hidden className="absolute inset-x-0 top-1/3 -z-10 h-[600px] bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.14),transparent_65%)]" />
      <div className="container-x">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              id="ai-lab-title"
              eyebrow="AI Lab"
              title="Exploring what AI can"
              highlight="add to the web."
              description="My professional focus is full stack engineering. AI is where I'm learning and experimenting, adding language models to the kind of web apps I already build."
            />
            <Reveal>
              <div className="glass mb-8 flex gap-3 rounded-2xl p-4 text-sm text-muted">
                <Info size={18} className="mt-0.5 shrink-0 text-orange" />
                <p>
                  Everything here is labelled honestly: <strong className="text-ink">Live</strong> means it runs on this site today;{" "}
                  <strong className="text-ink">Exploration</strong> and <strong className="text-ink">Concept</strong> are experiments and ideas, not shipped products.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <MagneticButton onClick={() => window.dispatchEvent(new Event(OPEN_ASSISTANT_EVENT))}>
                <MessageSquareText size={16} /> Ask my AI assistant
              </MagneticButton>
            </Reveal>
          </div>

          <Reveal>
            <HUD />
          </Reveal>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {aiConcepts.map((c, i) => {
            const s = statusStyle[c.status];
            return (
              <Reveal as="li" key={c.title} delay={i * 0.07}>
                <TiltCard className="h-full p-5" glow={c.status === "Live on this site" ? "34,197,94" : "139,92,246"}>
                  <div className="flex h-full flex-col">
                    <span className={cn("inline-flex w-fit items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium", s.cls)}>
                      <s.Icon size={12} /> {c.status}
                    </span>
                    <h3 className="mt-4 font-display text-lg font-semibold">{c.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{c.description}</p>
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {c.tech.map((t) => (
                        <li key={t} className="rounded-md bg-surface px-2 py-0.5 font-mono text-[11px] text-faint">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
