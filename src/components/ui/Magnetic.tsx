"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { forwardRef, useRef } from "react";
import { cn } from "@/lib/utils";

/** Wraps any element and pulls it gently toward the cursor. */
export function Magnetic({ children, strength = 0.3, className }: { children: React.ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 15, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 15, mass: 0.4 });

  return (
    <motion.div
      ref={ref}
      className={cn("inline-flex", className)}
      style={{ x: sx, y: sy }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

type Variant = "primary" | "ghost" | "outline";

const variants: Record<Variant, string> = {
  primary:
    "text-white bg-[linear-gradient(110deg,var(--purple),var(--blue)_55%,var(--cyan))] shadow-[0_10px_40px_-10px_rgba(139,92,246,0.7)] hover:shadow-[0_14px_50px_-8px_rgba(34,211,238,0.6)]",
  ghost: "glass text-ink hover:border-line-strong",
  outline: "border border-line-strong text-ink hover:bg-surface",
};

type ButtonProps = {
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
} & (
  | ({ as?: "button" } & React.ButtonHTMLAttributes<HTMLButtonElement>)
  | ({ as: "a" } & React.AnchorHTMLAttributes<HTMLAnchorElement>)
);

/** Pill button with magnetic pull and a light-sweep on hover. */
export const MagneticButton = forwardRef<HTMLElement, ButtonProps>(function MagneticButton(
  { variant = "primary", className, children, ...rest },
  ref,
) {
  const classes = cn(
    "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-sm font-semibold transition-[box-shadow,border-color,background-color] duration-300 disabled:cursor-not-allowed disabled:opacity-60",
    variants[variant],
    className,
  );
  const sweep = (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-0 -translate-x-full bg-[linear-gradient(100deg,transparent,rgba(255,255,255,0.28),transparent)] group-hover:animate-[shimmer_0.9s_ease]"
    />
  );

  if (rest.as === "a") {
    const { as: _as, ...a } = rest;
    void _as;
    return (
      <Magnetic>
        <a ref={ref as React.Ref<HTMLAnchorElement>} className={classes} {...a}>
          {sweep}
          <span className="relative inline-flex items-center gap-2">{children}</span>
        </a>
      </Magnetic>
    );
  }
  const { as: _as, ...b } = rest as { as?: "button" } & React.ButtonHTMLAttributes<HTMLButtonElement>;
  void _as;
  return (
    <Magnetic>
      <button ref={ref as React.Ref<HTMLButtonElement>} className={classes} {...b}>
        {sweep}
        <span className="relative inline-flex items-center gap-2">{children}</span>
      </button>
    </Magnetic>
  );
});
