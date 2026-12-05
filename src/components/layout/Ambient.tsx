"use client";

import { motion, useMotionValue, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

/** Thin gradient progress bar at the very top of the page. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25, mass: 0.3 });
  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-[linear-gradient(90deg,var(--purple),var(--cyan),var(--pink),var(--orange))]"
      style={{ scaleX }}
    />
  );
}

/** Soft light that trails the mouse — a subtle cursor interaction. Desktop only. */
export function CursorGlow() {
  const x = useMotionValue(-500);
  const y = useMotionValue(-500);
  const sx = useSpring(x, { stiffness: 90, damping: 20 });
  const sy = useSpring(y, { stiffness: 90, damping: 20 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    setEnabled(true);
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);

  if (!enabled) return null;
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-0 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 mix-blend-screen"
      style={{
        x: sx,
        y: sy,
        background: "radial-gradient(circle, rgba(139,92,246,0.16) 0%, rgba(34,211,238,0.06) 40%, transparent 70%)",
      }}
    />
  );
}

/** Fixed background: deep gradient, glow orbs and a fading grid. */
export function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--bg-2),var(--bg)_60%)]" />
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
      <div className="absolute -left-40 top-[10%] h-[520px] w-[520px] rounded-full bg-purple/20 blur-[120px]" />
      <div className="absolute -right-40 top-[45%] h-[460px] w-[460px] rounded-full bg-cyan/10 blur-[120px]" />
      <div className="absolute bottom-[-10%] left-[30%] h-[420px] w-[420px] rounded-full bg-pink/10 blur-[140px]" />
    </div>
  );
}
