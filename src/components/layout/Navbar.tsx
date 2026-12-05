"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, Moon, Sun, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import portrait from "../../../public/images/zain-mehmood.jpg";
import { navLinks, profile } from "@/lib/data";
import { useApp } from "@/components/providers/Providers";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="relative block h-10 w-10 shrink-0 rounded-full bg-[linear-gradient(135deg,var(--purple),var(--blue)_60%,var(--cyan))] p-[2px] shadow-[0_0_24px_-4px_rgba(139,92,246,0.8)]">
        <span className="block h-full w-full overflow-hidden rounded-full bg-surface">
          {/* Zoomed toward the face so it stays recognisable at avatar size. */}
          <Image
            src={portrait}
            alt=""
            width={120}
            height={160}
            priority
            className="h-full w-full origin-[50%_41%] scale-150 object-cover object-top"
          />
        </span>
        <span aria-hidden className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-[var(--bg)] bg-orange" />
      </span>
      <span className="whitespace-nowrap font-display text-base font-semibold tracking-tight">
        Zain<span className="text-muted"> Mehmood</span>
      </span>
    </span>
  );
}

export function Navbar({ cvAvailable }: { cvAvailable: boolean }) {
  const { theme, toggleTheme, scrollTo, lockScroll } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active section: whichever section crosses the middle band of the viewport.
  useEffect(() => {
    const sections = navLinks.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // Lock scroll + close on Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    lockScroll(true);
    return () => {
      document.removeEventListener("keydown", onKey);
      lockScroll(false);
    };
  }, [open, lockScroll]);

  const cvLinkProps = cvAvailable
    ? { href: profile.cv.href, download: profile.cv.fileName }
    : { href: "#cv", onClick: (e: React.MouseEvent) => go("cv")(e) };

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    // Release the mobile menu's scroll lock first — smooth scrolling ignores scrollTo while locked.
    if (open) lockScroll(false);
    setOpen(false);
    scrollTo(`#${id}`);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4">
      <nav
        aria-label="Primary"
        className={cn(
          "mx-auto flex max-w-[1240px] items-center justify-between rounded-2xl px-3 py-2.5 transition-all duration-500 sm:px-5",
          scrolled ? "glass shadow-[0_10px_40px_-15px_rgba(0,0,0,0.6)]" : "border border-transparent",
        )}
      >
        <a href="#home" onClick={go("home")} aria-label="Zain Mehmood, back to top" className="rounded-xl">
          <Logo />
        </a>

        <ul className="hidden items-center gap-0.5 lg:flex xl:gap-1">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={go(link.id)}
                aria-current={active === link.id ? "true" : undefined}
                className={cn(
                  "relative whitespace-nowrap rounded-full px-2 py-2 text-[13px] font-medium transition-colors xl:px-3.5 xl:text-sm",
                  active === link.id ? "text-ink" : "text-muted hover:text-ink",
                )}
              >
                {active === link.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full border border-line-strong bg-surface"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">{link.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition hover:border-line-strong hover:text-ink"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={theme} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
              </motion.span>
            </AnimatePresence>
          </button>
          <a
            {...cvLinkProps}
            className="hidden items-center gap-2 whitespace-nowrap rounded-full bg-[linear-gradient(110deg,var(--purple),var(--blue))] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_8px_30px_-10px_rgba(139,92,246,0.8)] transition hover:brightness-110 sm:inline-flex"
          >
            <Download size={15} /> Download CV
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-10 w-10 place-items-center rounded-full border border-line lg:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="glass mx-auto mt-2 max-w-[1240px] rounded-2xl p-3 lg:hidden"
            style={{ background: "color-mix(in oklab, var(--bg-2) 97%, transparent)" }}
          >
            <ul className="grid gap-1">
              {navLinks.map((link, i) => (
                <motion.li key={link.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.03 * i }}>
                  <a
                    href={`#${link.id}`}
                    onClick={go(link.id)}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium",
                      active === link.id ? "bg-surface text-ink" : "text-muted",
                    )}
                  >
                    {link.label}
                    {active === link.id && <span className="h-1.5 w-1.5 rounded-full bg-cyan" />}
                  </a>
                </motion.li>
              ))}
            </ul>
            <a
              {...cvLinkProps}
              className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-[linear-gradient(110deg,var(--purple),var(--blue))] px-4 py-3 font-semibold text-white"
            >
              <Download size={16} /> Download CV
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
