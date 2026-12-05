"use client";

import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Loader2, Mail, MapPin, Send } from "lucide-react";
import { useRef, useState } from "react";
import { profile } from "@/lib/data";
import { type ContactErrors, type ContactInput, LIMITS, validateContact } from "@/lib/validation";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/Magnetic";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { cn } from "@/lib/utils";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "success" } | { kind: "error"; message: string; fallback?: boolean };

const empty: ContactInput = { name: "", email: "", subject: "", message: "" };

function Field({
  id,
  label,
  error,
  children,
  hint,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between">
        <label htmlFor={id} className="text-sm font-medium">
          {label}
        </label>
        {hint && <span className="font-mono text-[11px] text-faint">{hint}</span>}
      </div>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p id={`${id}-error`} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-1.5 flex items-center gap-1.5 text-xs text-pink">
            <AlertCircle size={13} /> {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

const inputCls =
  "w-full rounded-xl border border-line bg-surface px-4 py-3 text-[15px] text-ink placeholder:text-faint outline-none transition focus:border-purple focus:shadow-[0_0_0_4px_rgba(139,92,246,0.18)] aria-[invalid=true]:border-pink";

export function Contact() {
  const [values, setValues] = useState<ContactInput>(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ContactInput, boolean>>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const startedAt = useRef<number>(Date.now());
  const honeypot = useRef<HTMLInputElement>(null);

  const set = (k: keyof ContactInput) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const next = { ...values, [k]: e.target.value };
    setValues(next);
    if (touched[k]) setErrors(validateContact(next));
  };
  const blur = (k: keyof ContactInput) => () => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors(validateContact(values));
  };

  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(values.subject || "Hello Zain")}&body=${encodeURIComponent(values.message)}`;

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errs = validateContact(values);
    setErrors(errs);
    setTouched({ name: true, email: true, subject: true, message: true });
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, company: honeypot.current?.value ?? "", startedAt: startedAt.current }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data.errors) setErrors(data.errors);
        setStatus({ kind: "error", message: data.error ?? "Something went wrong. Please try again.", fallback: data.fallback });
        return;
      }
      setStatus({ kind: "success" });
      setValues(empty);
      setTouched({});
      startedAt.current = Date.now();
    } catch {
      setStatus({ kind: "error", message: "Network error. Check your connection and try again.", fallback: true });
    }
  };

  const sending = status.kind === "sending";

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative py-14 md:py-16">
      <div className="container-x">
        <SectionHeading
          id="contact-title"
          eyebrow="Contact"
          title="Have a project in mind?"
          highlight="Let's talk."
          description="Tell me about your project, role or idea. I read every message and reply as soon as I can."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          {/* info column */}
          <Reveal>
            <div className="glass gradient-border relative flex h-full flex-col overflow-hidden rounded-3xl p-6 sm:p-8">
              <div aria-hidden className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-cyan/15 blur-[70px]" />
              <h3 className="font-display text-2xl font-semibold">Let&apos;s talk</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">Prefer email or socials? Reach me directly.</p>

              <ul className="mt-8 grid gap-3">
                <li>
                  <a href={`mailto:${profile.email}`} className="group flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 transition hover:border-line-strong">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[linear-gradient(135deg,var(--purple),var(--blue))] text-white">
                      <Mail size={19} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs text-faint">Email</span>
                      <span className="block truncate font-medium group-hover:text-cyan">{profile.email}</span>
                    </span>
                  </a>
                </li>
                <li className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[linear-gradient(135deg,var(--pink),var(--orange))] text-white">
                    <MapPin size={19} />
                  </span>
                  <span>
                    <span className="block text-xs text-faint">Location</span>
                    <span className="block font-medium">{profile.location}</span>
                  </span>
                </li>
              </ul>

              <div className="mt-auto flex gap-3 pt-8">
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-line bg-surface px-4 py-3 text-sm font-medium transition hover:border-line-strong hover:text-cyan">
                  <GithubIcon size={17} /> GitHub
                </a>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-line bg-surface px-4 py-3 text-sm font-medium transition hover:border-line-strong hover:text-cyan">
                  <LinkedinIcon size={17} /> LinkedIn
                </a>
              </div>
            </div>
          </Reveal>

          {/* form */}
          <Reveal delay={0.08}>
            <form onSubmit={onSubmit} noValidate className="glass gradient-border relative rounded-3xl p-6 sm:p-8" aria-describedby="contact-status">
              {/* honeypot — invisible to people, tempting to bots */}
              <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label htmlFor="contact-company">Company</label>
                <input ref={honeypot} id="contact-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="contact-name" label="Name" error={touched.name ? errors.name : undefined}>
                  <input
                    id="contact-name"
                    name="name"
                    autoComplete="name"
                    placeholder="Your name"
                    value={values.name}
                    onChange={set("name")}
                    onBlur={blur("name")}
                    maxLength={LIMITS.name[1]}
                    aria-invalid={!!(touched.name && errors.name)}
                    aria-describedby={touched.name && errors.name ? "contact-name-error" : undefined}
                    className={inputCls}
                  />
                </Field>
                <Field id="contact-email" label="Email" error={touched.email ? errors.email : undefined}>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    value={values.email}
                    onChange={set("email")}
                    onBlur={blur("email")}
                    aria-invalid={!!(touched.email && errors.email)}
                    aria-describedby={touched.email && errors.email ? "contact-email-error" : undefined}
                    className={inputCls}
                  />
                </Field>
                <div className="sm:col-span-2">
                  <Field id="contact-subject" label="Subject" error={touched.subject ? errors.subject : undefined}>
                    <input
                      id="contact-subject"
                      name="subject"
                      placeholder="What's this about?"
                      value={values.subject}
                      onChange={set("subject")}
                      onBlur={blur("subject")}
                      maxLength={LIMITS.subject[1]}
                      aria-invalid={!!(touched.subject && errors.subject)}
                      aria-describedby={touched.subject && errors.subject ? "contact-subject-error" : undefined}
                      className={inputCls}
                    />
                  </Field>
                </div>
                <div className="sm:col-span-2">
                  <Field id="contact-message" label="Message" hint={`${values.message.length}/${LIMITS.message[1]}`} error={touched.message ? errors.message : undefined}>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={6}
                      placeholder="Tell me about your project, timeline and goals…"
                      value={values.message}
                      onChange={set("message")}
                      onBlur={blur("message")}
                      maxLength={LIMITS.message[1]}
                      aria-invalid={!!(touched.message && errors.message)}
                      aria-describedby={touched.message && errors.message ? "contact-message-error" : undefined}
                      className={cn(inputCls, "resize-y")}
                      data-lenis-prevent
                    />
                  </Field>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <MagneticButton type="submit" disabled={sending} aria-busy={sending}>
                  {sending ? (
                    <>
                      <Loader2 size={16} className="animate-spin" /> Sending…
                    </>
                  ) : (
                    <>
                      Send Message <Send size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </>
                  )}
                </MagneticButton>
              </div>

              <div id="contact-status" role="status" aria-live="polite" className="mt-5 min-h-[1px]">
                <AnimatePresence mode="wait">
                  {status.kind === "success" && (
                    <motion.div key="ok" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-start gap-3 rounded-xl border border-[#22c55e]/40 bg-[#22c55e]/10 p-4 text-sm">
                      <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#22c55e]" />
                      <span>Thanks, your message is on its way. I&apos;ll get back to you soon.</span>
                    </motion.div>
                  )}
                  {status.kind === "error" && (
                    <motion.div key="err" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-start gap-3 rounded-xl border border-pink/40 bg-pink/10 p-4 text-sm">
                      <AlertCircle size={18} className="mt-0.5 shrink-0 text-pink" />
                      <span>
                        {status.message}
                        {status.fallback && (
                          <>
                            {" "}
                            You can{" "}
                            <a href={mailto} className="font-medium text-cyan underline underline-offset-2">
                              email me directly
                            </a>{" "}
                            instead. Your message will be pre-filled.
                          </>
                        )}
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
