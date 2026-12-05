"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ArrowDownRight, Download, Mail, MapPin } from "lucide-react";
import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { profile } from "@/lib/data";
import { useInView, useIsMobile, useWebGLSupport } from "@/lib/hooks";
import { useApp } from "@/components/providers/Providers";
import { MagneticButton, Magnetic } from "@/components/ui/Magnetic";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { HeroPoster } from "./HeroPoster";

// three.js is code-split and only fetched on the client.
const HeroScene = dynamic(() => import("@/components/three/HeroScene"), { ssr: false });

const socials = [
  { label: "GitHub", href: profile.github, Icon: GithubIcon },
  { label: "LinkedIn", href: profile.linkedin, Icon: LinkedinIcon },
  { label: "Email", href: `mailto:${profile.email}`, Icon: ({ size }: { size?: number }) => <Mail size={size} /> },
];

export function Hero({ cvAvailable }: { cvAvailable: boolean }) {
  const root = useRef<HTMLElement>(null);
  const { scrollTo, reducedMotion } = useApp();
  const mobile = useIsMobile();
  const webgl = useWebGLSupport();
  const [sceneRef, sceneInView] = useInView<HTMLDivElement>("0px");
  const [ready, setReady] = useState(false);

  useGSAP(
    () => {
      if (reducedMotion) return;
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from("[data-hero='badge']", { y: 20, opacity: 0, duration: 0.9 })
        .from("[data-hero='word']", { yPercent: 110, rotate: 4, duration: 1.1, stagger: 0.06 }, "-=0.6")
        .from("[data-hero='role']", { y: 24, opacity: 0, filter: "blur(8px)", duration: 1 }, "-=0.8")
        .from("[data-hero='copy']", { y: 20, opacity: 0, duration: 0.9 }, "-=0.7")
        .from("[data-hero='cta'] > *", { y: 18, opacity: 0, duration: 0.8, stagger: 0.08 }, "-=0.6")
        .from("[data-hero='social'] > *", { scale: 0.6, opacity: 0, duration: 0.6, stagger: 0.06 }, "-=0.5")
        .from("[data-hero='stage']", { opacity: 0, scale: 0.94, duration: 1.6 }, 0.2);

      // Subtle scroll-out: copy drifts up and fades as the user scrolls on.
      gsap.to("[data-hero='content']", {
        yPercent: -12,
        opacity: 0.2,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    },
    { scope: root, dependencies: [reducedMotion] },
  );

  const heading = ["Hi,", "I'm", "Zain", "Mehmood"];

  return (
    <section ref={root} id="home" aria-labelledby="hero-title" className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16 lg:pt-24">
      <div className="container-x grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-4">
        <div data-hero="content" className="relative z-10">
          <div data-hero="badge" className="glass mb-7 inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-xs font-medium text-muted sm:text-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-cyan" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
            </span>
            {profile.tagline}
          </div>

          <h1 id="hero-title" className="font-display text-[2.75rem] font-bold leading-[1.02] tracking-tight sm:text-6xl xl:text-7xl">
            {heading.map((w, i) => (
              <span key={i} className="mr-[0.22em] inline-block overflow-hidden pb-1 align-bottom">
                <span data-hero="word" className={`inline-block ${i >= 2 ? "bg-[linear-gradient(180deg,var(--text),color-mix(in_oklab,var(--text)_70%,var(--purple)))] bg-clip-text text-transparent" : ""}`}>
                  {w}
                </span>
              </span>
            ))}
          </h1>

          <p data-hero="role" className="mt-4 font-display text-2xl font-semibold sm:text-3xl xl:text-4xl">
            <span className="text-gradient">{profile.title}</span>
          </p>

          <p data-hero="copy" className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {profile.summary}
          </p>

          <p data-hero="copy" className="mt-4 inline-flex items-center gap-1.5 text-sm text-faint">
            <MapPin size={14} /> {profile.location}
          </p>

          <div data-hero="cta" className="mt-9 flex flex-wrap items-center gap-3">
            <MagneticButton onClick={() => scrollTo("#projects")}>
              Explore My Work <ArrowDownRight size={16} className="transition-transform group-hover:rotate-[-45deg]" />
            </MagneticButton>
            <MagneticButton
              as="a"
              variant="ghost"
              {...(cvAvailable
                ? { href: profile.cv.href, download: profile.cv.fileName }
                : { href: "#cv", onClick: (e: React.MouseEvent) => (e.preventDefault(), scrollTo("#cv")) })}
            >
              <Download size={16} /> Download My CV
            </MagneticButton>
          </div>

          <ul data-hero="social" className="mt-9 flex items-center gap-3" aria-label="Social links">
            {socials.map(({ label, href, Icon }) => (
              <li key={label}>
                <Magnetic strength={0.4}>
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="glass grid h-11 w-11 place-items-center rounded-full text-muted transition hover:border-line-strong hover:text-ink hover:shadow-[var(--glow)]"
                  >
                    <Icon size={18} />
                  </a>
                </Magnetic>
              </li>
            ))}
          </ul>
        </div>

        {/* 3D stage — sits beside the copy on desktop, below it on mobile, never on top of it */}
        <div ref={sceneRef} data-hero="stage" className="relative h-[380px] sm:h-[460px] lg:h-[640px]">
          <div className={`transition-opacity duration-1000 ${ready && webgl ? "opacity-0" : "opacity-100"}`}>
            <HeroPoster note={webgl === false ? "Interactive 3D needs WebGL, so a still preview is shown" : undefined} />
          </div>
          {webgl && (
            <div className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}>
              <HeroScene mobile={mobile} active={sceneInView} reducedMotion={reducedMotion} onReady={() => setReady(true)} />
            </div>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={() => scrollTo("#about")}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-[0.3em] text-faint transition hover:text-ink md:flex"
        aria-label="Scroll to About section"
      >
        Scroll
        <span className="relative h-10 w-[22px] rounded-full border border-line-strong">
          <span className="absolute left-1/2 top-2 h-2 w-1 -translate-x-1/2 animate-bounce rounded-full bg-cyan" />
        </span>
      </button>
    </section>
  );
}
