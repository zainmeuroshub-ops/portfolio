"use client";

import { Database, Layers, LayoutTemplate, Plug, Server, Sparkles } from "lucide-react";
import { services } from "@/lib/data";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";

const icons = { layers: Layers, layout: LayoutTemplate, server: Server, plug: Plug, database: Database, sparkles: Sparkles } as const;
const tints = ["#8B5CF6", "#22D3EE", "#2563EB", "#EC4899", "#22C55E", "#F59E0B"];

/** Layered, extruded-looking icon tile that lifts in 3D on hover. */
function Icon3D({ name, tint }: { name: keyof typeof icons; tint: string }) {
  const I = icons[name];
  return (
    <div className="relative h-16 w-16 [perspective:400px]" aria-hidden>
      <div className="relative h-full w-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateX(18deg)_rotateY(-22deg)]">
        <span className="absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-2xl opacity-40 blur-[1px]" style={{ background: tint }} />
        <span
          className="absolute inset-0 grid place-items-center rounded-2xl border border-white/15 [transform:translateZ(14px)]"
          style={{ background: `linear-gradient(140deg, ${tint}, color-mix(in oklab, ${tint} 40%, #080b1f))`, boxShadow: `0 12px 30px -10px ${tint}` }}
        >
          <I size={26} className="text-white drop-shadow" />
        </span>
        <span className="absolute -inset-3 -z-10 rounded-3xl opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-60" style={{ background: tint }} />
      </div>
    </div>
  );
}

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="relative py-20 md:py-24">
      <div className="container-x">
        <SectionHeading
          id="services-title"
          align="center"
          eyebrow="Services"
          title="How I can"
          highlight="help."
          description="From a single API to a complete product, here's the work I can take on."
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal as="li" key={s.title} delay={(i % 3) * 0.08}>
              <TiltCard className="h-full p-6 sm:p-7" glow={i % 2 ? "34,211,238" : "139,92,246"}>
                <Icon3D name={s.icon} tint={tints[i]} />
                <h3 className="mt-6 font-display text-xl font-semibold">{s.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{s.description}</p>
                <span aria-hidden className="mt-6 block h-px w-12 bg-[linear-gradient(90deg,var(--purple),transparent)] transition-all duration-500 group-hover:w-full" />
              </TiltCard>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
