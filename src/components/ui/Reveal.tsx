"use client";

import { motion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

const variants: Variants = {
  hidden: { opacity: 0, y: 28, filter: "blur(6px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)" },
};

/** Fades + lifts its child into view once, as it scrolls in. */
export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "article";
}) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Comp>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = "left",
  id,
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "left" | "center";
  id?: string;
}) {
  return (
    <div className={cn("mb-10 max-w-2xl md:mb-12", align === "center" && "mx-auto text-center")}>
      <Reveal>
        <p className={cn("mb-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-cyan", align === "center" && "justify-center")}>
          <span aria-hidden className="h-px w-8 bg-gradient-to-r from-transparent to-cyan" />
          {eyebrow}
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 id={id} className="font-display text-[2rem] font-bold leading-[1.08] tracking-tight text-balance sm:text-5xl">
          {title} {highlight && <span className="text-gradient">{highlight}</span>}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.16}>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted text-pretty sm:text-lg">{description}</p>
        </Reveal>
      )}
    </div>
  );
}

/** Thin animated divider placed between sections. */
export function SectionDivider() {
  return (
    <div aria-hidden className="container-x">
      <motion.div
        className="h-px origin-left bg-[linear-gradient(90deg,transparent,var(--purple),var(--cyan),var(--pink),transparent)] opacity-60"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}
