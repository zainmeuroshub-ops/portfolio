"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import portrait from "../../../public/images/zain-mehmood.jpg";
import { Briefcase, CheckCircle2, MapPin, Sparkles } from "lucide-react";
import { about, profile, stats } from "@/lib/data";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { Counter } from "@/components/ui/Counter";

function ProfileVisual() {
  return (
    <TiltCard className="mx-auto w-full max-w-[420px] overflow-hidden p-0" max={10}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
        {/* portrait */}
        <Image
          src={portrait}
          alt={`Portrait of ${profile.name}`}
          fill
          placeholder="blur"
          sizes="(max-width: 1024px) 90vw, 420px"
          className="object-cover object-[50%_18%] transition-transform duration-700 group-hover:scale-[1.03]"
        />
        {/* theme blending: brand tint, top glow, and a fade into the ID strip */}
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(140deg,rgba(139,92,246,0.35),transparent_45%,rgba(34,211,238,0.25))] mix-blend-soft-light" />
        <div aria-hidden className="absolute inset-x-0 top-0 h-1/4 bg-[linear-gradient(180deg,color-mix(in_oklab,var(--bg)_55%,transparent),transparent)]" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(0deg,var(--bg)_8%,color-mix(in_oklab,var(--bg)_55%,transparent)_45%,transparent)]" />
        <div aria-hidden className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-purple/30 blur-[60px]" />

        {/* floating tech chips — kept to the edges, clear of the face */}
        <div aria-hidden className="absolute inset-0">
          {[
            { t: "React", c: "#22d3ee", pos: "left-3 top-[10%]" },
            { t: "Node.js", c: "#22c55e", pos: "right-3 top-[6%]" },
            { t: "GraphQL", c: "#f472b6", pos: "left-3 top-[52%]" },
            { t: "S3", c: "#fbbf24", pos: "right-3 top-[48%]" },
          ].map((chip, i) => (
            <motion.span
              key={chip.t}
              className={`absolute ${chip.pos} rounded-full border border-white/15 bg-[#080b1f]/70 px-3 py-1 font-mono text-[11px] backdrop-blur-md`}
              style={{ color: chip.c }}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}
            >
              {chip.t}
            </motion.span>
          ))}
        </div>

        {/* ID strip */}
        <div className="absolute inset-x-3 bottom-3 rounded-xl border border-line bg-surface-strong p-4 backdrop-blur-xl">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="font-display text-lg font-semibold">{profile.name}</p>
              <p className="text-sm text-muted">{profile.title}</p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-cyan/15 px-2.5 py-1 text-[11px] font-medium text-cyan">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan" /> 3+ yrs
            </span>
          </div>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-faint">
            <span className="inline-flex items-center gap-1"><Briefcase size={12} /> EurosHub</span>
            <span className="inline-flex items-center gap-1"><MapPin size={12} /> {profile.location}</span>
          </div>
        </div>
      </div>
    </TiltCard>
  );
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative py-14 md:py-16">
      <div className="container-x">
        <SectionHeading id="about-title" eyebrow="About me" title="I build software that" highlight="holds up in production." />

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <ProfileVisual />
          </Reveal>

          <div>
            {about.intro.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className="mb-5 text-base leading-relaxed text-muted sm:text-lg">{p}</p>
              </Reveal>
            ))}

            <Reveal delay={0.15}>
              <ul className="mt-2 grid gap-3 sm:grid-cols-2">
                {about.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-sm text-ink">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-cyan" /> {h}
                  </li>
                ))}
              </ul>
            </Reveal>

            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {stats.map((s, i) => (
                <Reveal key={s.label} delay={0.05 * i}>
                  <TiltCard className="h-full p-4 sm:p-5" max={6} glow={i % 2 ? "34,211,238" : "139,92,246"}>
                    <p className="font-display text-3xl font-bold sm:text-4xl">
                      <span className="text-gradient">
                        <Counter value={s.value} prefix={"prefix" in s ? s.prefix : ""} suffix={s.suffix} />
                      </span>
                    </p>
                    <p className="mt-1.5 text-sm font-medium text-ink">{s.label}</p>
                    <p className="mt-1 text-xs leading-snug text-faint">{s.detail}</p>
                  </TiltCard>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.2}>
              <p className="mt-6 inline-flex items-center gap-2 text-xs text-faint">
                <Sparkles size={13} className="text-orange" /> Every figure above comes from shipped production work.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
