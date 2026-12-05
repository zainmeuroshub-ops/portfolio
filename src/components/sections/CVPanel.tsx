"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Download, Eye, FileText } from "lucide-react";
import { useState } from "react";
import Image from "next/image";
import portrait from "../../../public/images/zain-mehmood.jpg";
import { cvSkills, experience, profile } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/Magnetic";

/** Stylised preview of the CV — derived from the same data, so it never drifts from the real content. */
function CVPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[340px] [perspective:1200px]">
      <motion.div
        className="relative rounded-xl bg-white p-6 text-[#0d1030] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)]"
        initial={{ rotateY: -18, rotateX: 8 }}
        whileInView={{ rotateY: -8, rotateX: 4 }}
        whileHover={{ rotateY: 0, rotateX: 0, scale: 1.02 }}
        transition={{ type: "spring", stiffness: 80, damping: 16 }}
        aria-hidden
      >
        <div className="flex items-center gap-3 border-b border-[#e5e7f0] pb-4">
          <div className="h-11 w-11 shrink-0 rounded-full bg-[linear-gradient(135deg,#8B5CF6,#22D3EE)] p-[2px]">
            <Image src={portrait} alt="" width={44} height={44} className="h-full w-full rounded-full object-cover object-top" />
          </div>
          <div>
            <p className="font-display text-base font-bold leading-tight">{profile.name}</p>
            <p className="text-[11px] text-[#5b6084]">{profile.title}</p>
          </div>
        </div>
        <p className="mt-4 text-[9px] font-bold uppercase tracking-widest text-[#8B5CF6]">Experience</p>
        {experience.map((e) => (
          <div key={e.role + e.company} className="mt-2">
            <p className="text-[10px] font-semibold leading-tight">{e.role}</p>
            <p className="text-[9px] text-[#5b6084]">
              {e.company}, {e.period}
            </p>
            <div className="mt-1 h-1 w-[85%] rounded bg-[#eceef7]" />
            <div className="mt-1 h-1 w-[65%] rounded bg-[#eceef7]" />
          </div>
        ))}
        <p className="mt-4 text-[9px] font-bold uppercase tracking-widest text-[#8B5CF6]">Skills</p>
        <div className="mt-2 flex flex-wrap gap-1">
          {cvSkills.map((s) => (
            <span key={s} className="rounded bg-[#f1f0fe] px-1.5 py-0.5 text-[8px] text-[#4c3fa0]">
              {s}
            </span>
          ))}
        </div>
      </motion.div>
      <div className="absolute -right-4 -top-4 grid h-16 w-16 place-items-center rounded-2xl bg-[linear-gradient(135deg,#ef4444,#f59e0b)] text-white shadow-[0_14px_30px_-10px_rgba(239,68,68,0.8)]">
        <FileText size={24} />
        <span className="absolute bottom-1.5 text-[9px] font-bold">PDF</span>
      </div>
    </div>
  );
}

export function CVPanel({ size }: { size: string | null }) {
  const [state, setState] = useState<"idle" | "downloading" | "done">("idle");
  const available = size !== null;

  const onDownload = () => {
    if (state !== "idle") return;
    setState("downloading");
    window.setTimeout(() => setState("done"), 1100);
    window.setTimeout(() => setState("idle"), 3600);
  };

  return (
    <section id="cv" aria-labelledby="cv-title" className="relative py-20 md:py-24">
      <div className="container-x">
        <div className="glass gradient-border relative overflow-hidden rounded-[28px] p-6 sm:p-10 lg:p-14">
          <div aria-hidden className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-purple/25 blur-[90px]" />
          <div aria-hidden className="absolute -bottom-24 left-10 h-72 w-72 rounded-full bg-orange/15 blur-[90px]" />

          <div className="relative grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <Reveal>
                <p className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-cyan">Curriculum vitae</p>
              </Reveal>
              <Reveal delay={0.06}>
                <h2 id="cv-title" className="font-display text-[2rem] font-bold leading-[1.08] tracking-tight text-balance sm:text-5xl">
                  The full story is in <span className="text-gradient">my CV</span>
                </h2>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="mt-4 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
                  My experience, skills and projects in one document, ready to share with your team.
                </p>
              </Reveal>

              <Reveal delay={0.18}>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  {available ? (
                    <>
                      <MagneticButton as="a" href={profile.cv.href} download={profile.cv.fileName} onClick={onDownload} aria-live="polite">
                        <AnimatePresence mode="wait" initial={false}>
                          {state === "idle" && (
                            <motion.span key="i" className="inline-flex items-center gap-2" initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10, opacity: 0 }}>
                              <Download size={16} /> Download My CV
                            </motion.span>
                          )}
                          {state === "downloading" && (
                            <motion.span key="d" className="inline-flex items-center gap-2" initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10, opacity: 0 }}>
                              <motion.span animate={{ y: [0, 4, 0] }} transition={{ repeat: Infinity, duration: 0.6 }}>
                                <Download size={16} />
                              </motion.span>
                              Downloading…
                            </motion.span>
                          )}
                          {state === "done" && (
                            <motion.span key="c" className="inline-flex items-center gap-2" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ opacity: 0 }}>
                              <Check size={16} /> Download started
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </MagneticButton>
                      <MagneticButton as="a" variant="ghost" href={profile.cv.href} target="_blank" rel="noopener noreferrer">
                        <Eye size={16} /> View online
                      </MagneticButton>
                    </>
                  ) : (
                    <p role="status" className="rounded-xl border border-orange/40 bg-orange/10 px-4 py-3 text-sm text-orange">
                      The CV is being updated. Please check back shortly, or reach out below.
                    </p>
                  )}
                </div>
              </Reveal>

              <Reveal delay={0.22}>
                <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm">
                  <div>
                    <dt className="text-faint">Format</dt>
                    <dd className="font-medium">PDF document</dd>
                  </div>
                  <div>
                    <dt className="text-faint">Size</dt>
                    <dd className="font-medium">{size ?? "Not available"}</dd>
                  </div>
                  <div>
                    <dt className="text-faint">File</dt>
                    <dd className="max-w-[260px] truncate font-mono text-xs leading-5">{profile.cv.fileName}</dd>
                  </div>
                </dl>
              </Reveal>
            </div>

            <Reveal delay={0.1}>
              <CVPreview />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
