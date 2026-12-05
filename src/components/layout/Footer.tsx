"use client";

import { ArrowUp, Mail } from "lucide-react";
import { navLinks, profile } from "@/lib/data";
import { useApp } from "@/components/providers/Providers";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { Magnetic } from "@/components/ui/Magnetic";
import { Logo } from "./Navbar";

export function Footer() {
  const { scrollTo } = useApp();
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-10 border-t border-line">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,var(--purple),var(--cyan),transparent)]" />
      <div className="container-x py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_auto]">
          <div>
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              {profile.title} based in {profile.location}, building scalable web applications with React, Next.js, Node.js and GraphQL.
            </p>
            <ul className="mt-6 flex gap-2.5" aria-label="Social links">
              {[
                { label: "GitHub", href: profile.github, Icon: GithubIcon },
                { label: "LinkedIn", href: profile.linkedin, Icon: LinkedinIcon },
              ].map(({ label, href, Icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="glass grid h-10 w-10 place-items-center rounded-full text-muted transition hover:text-ink">
                    <Icon size={17} />
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${profile.email}`} aria-label="Email" className="glass grid h-10 w-10 place-items-center rounded-full text-muted transition hover:text-ink">
                  <Mail size={17} />
                </a>
              </li>
            </ul>
          </div>

          <nav aria-label="Footer">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-faint">Navigate</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(`#${l.id}`);
                    }}
                    className="text-sm text-muted transition hover:text-ink"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex md:justify-end">
            <Magnetic strength={0.45}>
              <button
                type="button"
                onClick={() => scrollTo(0)}
                className="group flex flex-col items-center gap-2 text-xs uppercase tracking-[0.2em] text-faint transition hover:text-ink"
              >
                <span className="grid h-14 w-14 place-items-center rounded-full border border-line-strong transition group-hover:border-cyan group-hover:shadow-[0_0_30px_-6px_var(--cyan)]">
                  <ArrowUp size={20} className="transition-transform duration-300 group-hover:-translate-y-1" />
                </span>
                Back to top
              </button>
            </Magnetic>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-line pt-6 text-xs text-faint sm:flex-row sm:items-center">
          <p>© {year} {profile.name}. All rights reserved.</p>
          <p>Designed and built with Next.js, Three.js and GSAP.</p>
        </div>
      </div>
    </footer>
  );
}
