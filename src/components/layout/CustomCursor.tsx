"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Premium custom cursor: a glowing dot, a trailing ring and a faint particle trail.
 *
 * - Only runs on devices with a real mouse (`hover: hover` + `pointer: fine`).
 * - Everything is driven by refs + one requestAnimationFrame loop, so mouse movement
 *   never triggers a React render. The loop sleeps when the cursor is idle.
 * - The whole layer is `pointer-events: none`, so clicks, hovers, text selection and
 *   keyboard navigation behave exactly as before.
 * - With `prefers-reduced-motion`, the trail, ring lag and stretch are switched off.
 */

type CursorState = "default" | "link" | "button" | "card" | "download" | "text" | "hidden";

const FINE_POINTER = "(hover: hover) and (pointer: fine)";

const TYPING = "input:not([type=button]):not([type=submit]):not([type=checkbox]):not([type=radio]), textarea, select, [contenteditable='true']";

/** Injected only while the custom cursor is active, so touch devices never lose their cursor. */
const HIDE_NATIVE_CURSOR = `html, html * { cursor: none !important; }
html :is(${TYPING}) { cursor: text !important; }
html :is(input, textarea, select):disabled { cursor: not-allowed !important; }`;
const REDUCED = "(prefers-reduced-motion: reduce)";

/** Ring diameter (px) and glow strength for each state. */
const RING: Record<CursorState, { size: number; glow: number; dot: number }> = {
  default: { size: 34, glow: 0.35, dot: 1 },
  link: { size: 46, glow: 0.55, dot: 0.6 },
  button: { size: 58, glow: 0.75, dot: 0 },
  card: { size: 72, glow: 0.6, dot: 0.5 },
  download: { size: 60, glow: 0.9, dot: 0 },
  text: { size: 0, glow: 0, dot: 0 },
  hidden: { size: 0, glow: 0, dot: 0 },
};

/** Works out which cursor state an element under the pointer should produce. */
function stateFor(el: Element | null): { state: CursorState; magnet: Element | null } {
  if (!el) return { state: "default", magnet: null };
  const explicit = el.closest<HTMLElement>("[data-cursor]");
  if (explicit) {
    const s = explicit.dataset.cursor as CursorState;
    if (s in RING) return { state: s, magnet: s === "button" || s === "download" ? explicit : null };
  }
  // Typing fields keep the native I-beam; the custom cursor steps aside.
  if (el.closest(TYPING)) {
    return { state: "text", magnet: null };
  }
  const dl = el.closest("a[download]");
  if (dl) return { state: "download", magnet: dl };
  const btn = el.closest("button, [role='button'], [role='tab'], input[type=submit], input[type=button], summary, label[for]");
  if (btn) {
    // A card's own clickable cover counts as the card, not a small button.
    if (btn.closest("#projects article") && btn.matches("article > button")) return { state: "card", magnet: null };
    return { state: "button", magnet: btn };
  }
  const link = el.closest("a[href]");
  if (link) return { state: "link", magnet: link };
  if (el.closest("#projects article")) return { state: "card", magnet: null };
  return { state: "default", magnet: null };
}

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);

  // Turn on only for real mice, and follow changes (e.g. a tablet docking a mouse).
  useEffect(() => {
    const mq = window.matchMedia(FINE_POINTER);
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const dot = dotRef.current!;
    const ring = ringRef.current!;
    const icon = iconRef.current!;
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d");
    const layer = layerRef.current!;
    const reducedMq = window.matchMedia(REDUCED);
    let reduced = reducedMq.matches;

    // pointer + smoothed ring position
    const mouse = { x: -100, y: -100 };
    const ringPos = { x: -100, y: -100 };
    const prev = { x: -100, y: -100 };
    let size = RING.default.size;
    let glow = RING.default.glow;
    let dotScale = 1;
    let press = 1;
    let visible = false;
    let opacity = 0;
    let state: CursorState = "default";
    let magnet: Element | null = null;
    let raf = 0;
    let running = false;
    let last = 0;
    let pressed = false;

    // particle trail (small fixed pool, never grows)
    const MAX = 18;
    const parts: { x: number; y: number; life: number; r: number }[] = [];
    let dpr = 1;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
    };
    resize();

    const setState = (next: CursorState) => {
      if (next === state) return;
      state = next;
      ring.dataset.state = next;
      icon.style.opacity = next === "download" ? "1" : "0";
      layer.dataset.state = next;
    };

    const frame = (now: number) => {
      // Scale easing by elapsed time so the feel is identical at 30, 60 or 144 FPS.
      const dt = last ? Math.min(now - last, 100) / 16.667 : 1;
      last = now;
      const ease = (k: number) => 1 - Math.pow(1 - k, dt);
      const t = RING[visible ? state : "hidden"];
      const follow = reduced ? 1 : ease(0.18);

      // magnetic pull: the ring leans toward the centre of the hovered control
      let tx = mouse.x;
      let ty = mouse.y;
      if (magnet && !reduced) {
        const r = magnet.getBoundingClientRect();
        tx += (r.left + r.width / 2 - mouse.x) * 0.3;
        ty += (r.top + r.height / 2 - mouse.y) * 0.3;
      }
      ringPos.x += (tx - ringPos.x) * follow;
      ringPos.y += (ty - ringPos.y) * follow;
      size += (t.size - size) * (reduced ? 1 : ease(0.2));
      glow += (t.glow - glow) * ease(0.15);
      dotScale += (t.dot - dotScale) * (reduced ? 1 : ease(0.25));
      press += ((pressed ? 0.82 : 1) - press) * ease(0.3);
      opacity += ((visible ? 1 : 0) - opacity) * ease(0.2);

      // directional stretch from velocity (stronger over project cards)
      const vx = mouse.x - prev.x;
      const vy = mouse.y - prev.y;
      prev.x = mouse.x;
      prev.y = mouse.y;
      const speed = Math.min(Math.hypot(vx, vy), 60);
      const stretch = reduced ? 0 : (state === "card" ? 0.006 : 0.003) * speed;
      const angle = Math.atan2(vy, vx);

      dot.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0) translate(-50%, -50%) scale(${dotScale * press})`;
      dot.style.opacity = String(opacity);
      ring.style.transform =
        `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%) rotate(${angle}rad) ` +
        `scale(${(1 + stretch) * press}, ${(1 - stretch * 0.6) * press}) rotate(${-angle}rad)`;
      ring.style.width = ring.style.height = `${size}px`;
      ring.style.opacity = String(opacity);
      ring.style.setProperty("--cursor-glow", glow.toFixed(3));

      // trail
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);
        if (!reduced && visible && speed > 2 && state !== "text") {
          if (parts.length >= MAX) parts.shift();
          parts.push({ x: mouse.x, y: mouse.y, life: 1, r: 2 + Math.random() * 2 });
        }
        for (let i = parts.length - 1; i >= 0; i--) {
          const p = parts[i];
          p.life -= 0.06 * dt;
          if (p.life <= 0) {
            parts.splice(i, 1);
            continue;
          }
          const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3);
          g.addColorStop(0, `rgba(167,139,250,${0.45 * p.life})`);
          g.addColorStop(1, "rgba(59,130,246,0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // sleep when everything has settled
      const settled =
        Math.abs(tx - ringPos.x) < 0.1 &&
        Math.abs(ty - ringPos.y) < 0.1 &&
        Math.abs(t.size - size) < 0.1 &&
        Math.abs(t.dot - dotScale) < 0.01 &&
        Math.abs((pressed ? 0.82 : 1) - press) < 0.005 &&
        Math.abs((visible ? 1 : 0) - opacity) < 0.01 &&
        parts.length === 0 &&
        speed === 0;
      if (settled) {
        running = false;
        last = 0;
        return;
      }
      raf = requestAnimationFrame(frame);
    };
    const wake = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      // Touch or pen on a hybrid device: step aside and let the OS handle it.
      if (e.pointerType !== "mouse") {
        visible = false;
        wake();
        return;
      }
      if (!visible) {
        // first move: jump the ring to the pointer instead of flying in from a corner
        ringPos.x = prev.x = e.clientX;
        ringPos.y = prev.y = e.clientY;
      }
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      visible = true;
      wake();
    };
    const onOver = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const next = stateFor(e.target as Element);
      magnet = next.magnet;
      setState(next.state);
      wake();
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pressed = true;
      wake();
    };
    const onUp = () => {
      pressed = false;
      wake();
    };
    const onLeave = (e: MouseEvent) => {
      if (!e.relatedTarget) {
        visible = false;
        wake();
      }
    };
    const onReduced = () => {
      reduced = reducedMq.matches;
      parts.length = 0;
      wake();
    };
    // Re-evaluate the hovered element after scrolling (content moves under a still mouse).
    const onScroll = () => {
      if (!visible) return;
      const next = stateFor(document.elementFromPoint(mouse.x, mouse.y));
      magnet = next.magnet;
      setState(next.state);
      wake();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("mouseout", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", resize);
    reducedMq.addEventListener("change", onReduced);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("mouseout", onLeave);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", resize);
      reducedMq.removeEventListener("change", onReduced);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div ref={layerRef} aria-hidden className="custom-cursor" data-state="default">
      {/* Hides the native cursor only while this component is mounted (mouse devices). */}
      <style>{HIDE_NATIVE_CURSOR}</style>
      <canvas ref={canvasRef} className="custom-cursor__trail" />
      <div ref={ringRef} className="custom-cursor__ring" data-state="default">
        <div ref={iconRef} className="custom-cursor__icon">
          {/* download arrow, shown only over CV / download links */}
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 4v11" />
            <path d="m7 10 5 5 5-5" />
            <path d="M5 20h14" />
          </svg>
        </div>
      </div>
      <div ref={dotRef} className="custom-cursor__dot" />
    </div>
  );
}
