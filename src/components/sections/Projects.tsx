"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  CircleDashed,
  Database,
  ExternalLink,
  Info,
  Lightbulb,
  Maximize2,
  Monitor,
  Server,
  SearchX,
  Wrench,
} from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import { profile, projectCategories, projects, type Project, type ProjectCategory, type ProjectStatus } from "@/lib/data";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { Modal } from "@/components/ui/Modal";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { ProjectVisual } from "./ProjectVisual";
import { cn } from "@/lib/utils";

type Filter = "All" | ProjectCategory;

/** dot colour per status; text is bright on image overlays and theme-aware elsewhere */
const statusColor: Record<ProjectStatus, string> = {
  Completed: "#22C55E",
  "In Progress": "#F59E0B",
  Concept: "#A78BFA",
};

/** bento spans: lg = wide feature, md = half, sm = third (on the 6-column desktop grid) */
const sizeClass: Record<Project["size"], string> = {
  lg: "md:col-span-4 lg:col-span-4",
  md: "md:col-span-2 lg:col-span-3",
  sm: "md:col-span-2 lg:col-span-2",
};

function hexToRgb(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`;
}

function StatusBadge({ status, overlay = false }: { status: ProjectStatus; overlay?: boolean }) {
  const color = statusColor[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1",
        overlay ? "bg-[#080b1f]/75 ring-white/15 backdrop-blur" : "bg-surface text-ink ring-[var(--border)]",
      )}
      style={overlay ? { color } : undefined}
    >
      {status === "Concept" ? (
        <CircleDashed size={11} style={{ color }} />
      ) : (
        <span className="h-1.5 w-1.5 rounded-full" style={{ background: color }} />
      )}
      {status}
    </span>
  );
}

/** Renders only real links — nothing is shown when a project has no public URL. */
function ProjectLinks({ project, size = "sm" }: { project: Project; size?: "sm" | "md" }) {
  const cls = cn(
    "inline-flex items-center gap-1.5 rounded-full border border-line-strong font-medium transition hover:bg-surface hover:text-ink",
    size === "sm" ? "px-3.5 py-2 text-xs" : "px-5 py-2.5 text-sm",
  );
  if (!project.demoUrl && !project.repoUrl) return null;
  return (
    <div className="flex flex-wrap gap-2">
      {project.demoUrl && (
        <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className={cls}>
          <ExternalLink size={14} /> Live Demo
        </a>
      )}
      {project.repoUrl && (
        <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className={cls}>
          <GithubIcon size={14} /> GitHub
        </a>
      )}
    </div>
  );
}

function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  const wide = project.size === "lg";
  const compact = project.size === "sm";
  const maxTech = compact ? 3 : wide ? 7 : 5;
  const extra = project.tech.length - maxTech;

  return (
    <TiltCard className="h-full overflow-hidden" max={wide ? 4 : 6} glow={hexToRgb(project.accent[0])}>
      <article className="flex h-full flex-col">
        <button
          type="button"
          onClick={onOpen}
          aria-label={`Open details for ${project.title}`}
          className={cn("relative block shrink-0 overflow-hidden rounded-t-2xl", wide ? "aspect-[16/10] lg:aspect-[2/1]" : "aspect-[16/10]")}
        >
          <motion.div className="h-full w-full" whileHover={{ scale: 1.05 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
            <ProjectVisual project={project} />
          </motion.div>
          <span className="absolute left-3 top-3 max-w-[70%] truncate rounded-full bg-[#080b1f]/75 px-3 py-1 font-mono text-[11px] text-white backdrop-blur">
            {String(index + 1).padStart(2, "0")} / {project.stackLabel}
          </span>
          <span className="absolute bottom-3 left-3 flex flex-wrap gap-1.5">
            {project.status && <StatusBadge status={project.status} overlay />}
            {project.context && (
              <span className="rounded-full bg-[#080b1f]/75 px-2.5 py-1 text-[11px] font-medium text-white/85 ring-1 ring-white/15 backdrop-blur">
                {project.context}
              </span>
            )}
          </span>
          <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-[#080b1f]/70 text-white opacity-0 backdrop-blur transition group-hover:opacity-100 group-focus-within:opacity-100">
            <Maximize2 size={15} />
          </span>
        </button>

        <div className={cn("flex flex-1 flex-col", compact ? "p-5" : "p-5 sm:p-7", wide && "lg:grid lg:grid-cols-[1.2fr_1fr] lg:gap-8")}>
          <div className="flex flex-1 flex-col">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">{project.categories.join(", ")}</p>
            <h3 className={cn("mt-2 font-display font-semibold leading-tight", compact ? "text-xl" : "text-2xl")}>{project.title}</h3>
            {project.subtitle && <p className="mt-1 text-sm font-medium text-cyan">{project.subtitle}</p>}
            <p className={cn("mt-3 flex-1 text-sm leading-relaxed text-muted", !compact && "sm:text-[15px]", compact && "line-clamp-4")}>{project.description}</p>
          </div>
          <div className={cn("flex flex-col", wide && "lg:justify-end")}>
            <ul className={cn("mt-5 flex flex-wrap gap-1.5", wide && "lg:mt-0")} aria-label="Technologies">
              {project.tech.slice(0, maxTech).map((t) => (
                <li key={t} className="rounded-full border border-line bg-surface px-2.5 py-1 font-mono text-[11px] text-muted">
                  {t}
                </li>
              ))}
              {extra > 0 && <li className="rounded-full px-1.5 py-1 font-mono text-[11px] text-faint">+{extra}</li>}
            </ul>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpen}
                className="inline-flex items-center gap-1.5 rounded-full bg-[linear-gradient(110deg,var(--purple),var(--blue))] px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110 sm:text-sm"
              >
                View case study <ArrowUpRight size={15} />
              </button>
              <ProjectLinks project={project} />
            </div>
          </div>
        </div>
      </article>
    </TiltCard>
  );
}

function Chips({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 flex flex-wrap gap-2">
      {items.map((t) => (
        <li key={t} className="rounded-full border border-line bg-surface px-3 py-1 font-mono text-xs text-muted">
          {t}
        </li>
      ))}
    </ul>
  );
}

function CaseStudy({ project }: { project: Project }) {
  const arch = project.architecture;
  const columns = [
    { label: "Frontend", icon: Monitor, items: arch?.frontend },
    { label: "Backend", icon: Server, items: arch?.backend },
    { label: "Data & storage", icon: Database, items: arch?.database },
  ].filter((c) => c.items?.length);

  return (
    <div>
      <figure className="relative aspect-[2/1] overflow-hidden rounded-t-3xl">
        <ProjectVisual project={project} />
        <figcaption className="absolute bottom-3 right-4 rounded-full bg-[#080b1f]/70 px-2.5 py-0.5 font-mono text-[10px] text-white/70 backdrop-blur">
          Illustration, not a screenshot
        </figcaption>
      </figure>

      <div className="p-6 sm:p-9">
        <div className="flex flex-wrap items-center gap-2">
          {project.status && <StatusBadge status={project.status} />}
          {project.context && (
            <span className="rounded-full bg-surface px-2.5 py-1 text-[11px] font-medium text-muted ring-1 ring-[var(--border)]">{project.context}</span>
          )}
          {project.categories.map((c) => (
            <span key={c} className="rounded-full bg-cyan/10 px-2.5 py-1 text-[11px] font-medium text-cyan">
              {c}
            </span>
          ))}
        </div>

        <h3 id="project-modal-title" className="mt-4 font-display text-3xl font-bold sm:text-4xl">
          {project.title}
        </h3>
        {project.subtitle && <p className="mt-1 text-base font-medium text-muted">{project.subtitle}</p>}
        <p className="mt-2 font-mono text-xs uppercase tracking-[0.2em] text-cyan">{project.stackLabel}</p>

        {project.note && (
          <p role="note" className="mt-6 flex items-start gap-2.5 rounded-xl border border-orange/40 bg-orange/10 px-4 py-3 text-sm text-ink">
            <Info size={17} className="mt-0.5 shrink-0 text-orange" /> {project.note}
          </p>
        )}

        <h4 className="mt-8 font-display text-lg font-semibold">Overview</h4>
        <p className="mt-2 leading-relaxed text-muted">{project.details}</p>

        {arch && (
          <>
            <h4 className="mt-9 font-display text-lg font-semibold">Architecture</h4>
            {arch.overview && <p className="mt-2 leading-relaxed text-muted">{arch.overview}</p>}
            {columns.length > 0 && (
              <div className={cn("mt-4 grid grid-cols-1 gap-3", columns.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3")}>
                {columns.map(({ label, icon: Icon, items }) => (
                  <div key={label} className="rounded-2xl border border-line bg-surface p-4">
                    <p className="flex items-center gap-2 text-sm font-semibold">
                      <Icon size={16} className="text-cyan" /> {label}
                    </p>
                    <ul className="mt-3 space-y-1.5">
                      {items!.map((it) => (
                        <li key={it} className="flex items-start gap-2 text-[13px] leading-snug text-muted">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-purple" /> {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        <h4 className="mt-9 font-display text-lg font-semibold">{project.status === "Concept" ? "Built so far" : "Key features"}</h4>
        <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
          {project.features.map((f) => (
            <li key={f} className="flex items-start gap-2.5 text-sm">
              <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-cyan" /> {f}
            </li>
          ))}
        </ul>

        {project.plannedFeatures && project.plannedFeatures.length > 0 && (
          <>
            <h4 className="mt-8 flex items-center gap-2 font-display text-lg font-semibold">
              Planned scope <span className="rounded-full bg-purple/15 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-purple">Roadmap</span>
            </h4>
            <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {project.plannedFeatures.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-muted">
                  <CircleDashed size={17} className="mt-0.5 shrink-0 text-purple" /> {f}
                </li>
              ))}
            </ul>
          </>
        )}

        {project.challenges && project.challenges.length > 0 && (
          <>
            <h4 className="mt-9 font-display text-lg font-semibold">Challenges &amp; solutions</h4>
            <ol className="mt-4 space-y-3">
              {project.challenges.map((c, i) => (
                <li key={i} className="grid gap-3 rounded-2xl border border-line bg-surface p-4 sm:grid-cols-2">
                  <div>
                    <p className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-orange">
                      <Wrench size={12} /> Challenge
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed">{c.challenge}</p>
                  </div>
                  <div>
                    <p className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-cyan">
                      <Lightbulb size={12} /> Solution
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{c.solution}</p>
                  </div>
                </li>
              ))}
            </ol>
          </>
        )}

        {project.sampleCatalog && (
          <>
            <h4 className="mt-9 font-display text-lg font-semibold">Sample catalogue</h4>
            <p className="mt-1 text-xs text-faint">Demonstration products used to show the catalogue structure. They are not live stock, prices or availability.</p>
            <div className="mt-3 overflow-x-auto rounded-2xl border border-line">
              <table className="w-full min-w-[480px] text-left text-sm">
                <thead className="bg-surface text-xs text-faint">
                  <tr>
                    <th scope="col" className="px-4 py-2.5 font-medium">Model</th>
                    <th scope="col" className="px-4 py-2.5 font-medium">Segment</th>
                    <th scope="col" className="px-4 py-2.5 font-medium">Highlights</th>
                  </tr>
                </thead>
                <tbody>
                  {project.sampleCatalog.map((p) => (
                    <tr key={p.name} className="border-t border-line">
                      <td className="px-4 py-2.5 font-medium">{p.name}</td>
                      <td className="px-4 py-2.5 text-muted">{p.segment}</td>
                      <td className="px-4 py-2.5 text-muted">{p.specs}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        <h4 className="mt-9 font-display text-lg font-semibold">Tech stack</h4>
        <Chips items={project.tech} />

        <div className="mt-8">
          <ProjectLinks project={project} size="md" />
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  const [active, setActive] = useState<Project | null>(null);
  const [filter, setFilter] = useState<Filter>("All");
  const close = useCallback(() => setActive(null), []);
  const filters: Filter[] = ["All", ...projectCategories];
  const visible = useMemo(() => (filter === "All" ? projects : projects.filter((p) => p.categories.includes(filter))), [filter]);

  return (
    <section id="projects" aria-labelledby="projects-title" className="relative py-14 md:py-16">
      <div className="container-x">
        <SectionHeading
          id="projects-title"
          eyebrow="Selected projects"
          title="Things I've"
          highlight="built."
          description="Full stack platforms, SaaS tools, online stores, CMS work and browser extensions. Each one has an honest status and a short case study."
        />

        <Reveal>
          <div role="tablist" aria-label="Filter projects by category" className="glass mb-10 flex flex-wrap gap-1.5 rounded-2xl p-1.5">
            {filters.map((f) => {
              const count = f === "All" ? projects.length : projects.filter((p) => p.categories.includes(f)).length;
              const selected = filter === f;
              return (
                <button
                  key={f}
                  role="tab"
                  aria-selected={selected}
                  aria-controls="projects-grid"
                  onClick={() => setFilter(f)}
                  className={cn(
                    "relative flex-auto whitespace-nowrap rounded-xl px-3 py-2.5 text-sm font-medium transition-colors sm:flex-none sm:px-4",
                    selected ? "text-white" : "text-muted hover:text-ink",
                  )}
                >
                  {selected && (
                    <motion.span
                      layoutId="project-tab"
                      className="absolute inset-0 rounded-xl bg-[linear-gradient(110deg,var(--purple),var(--blue))] shadow-[0_6px_24px_-8px_rgba(139,92,246,0.9)]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">
                    {f} <span className={cn("ml-1 font-mono text-xs", selected ? "text-white/70" : "text-faint")}>{count}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <motion.ul
          id="projects-grid"
          role="tabpanel"
          aria-label={`${filter} projects`}
          layout
          className="grid grid-flow-dense grid-cols-1 gap-5 md:grid-cols-4 lg:grid-cols-6"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <motion.li
                key={p.id}
                layout
                className={sizeClass[p.size]}
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: Math.min((i % 3) * 0.06, 0.2), ease: [0.22, 1, 0.36, 1] }}
              >
                <ProjectCard project={p} index={projects.indexOf(p)} onOpen={() => setActive(p)} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        {visible.length === 0 && (
          <div role="status" className="glass flex flex-col items-center rounded-3xl px-6 py-14 text-center">
            <SearchX size={28} className="text-faint" />
            <p className="mt-3 font-medium">No projects in this category yet.</p>
            <button type="button" onClick={() => setFilter("All")} className="mt-4 text-sm font-medium text-cyan hover:underline">
              Show all projects
            </button>
          </div>
        )}

        <Reveal>
          <div className="mt-10 flex justify-center">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-sm font-medium text-muted transition hover:text-ink"
            >
              <GithubIcon size={16} /> More of my work on GitHub
              <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </Reveal>
      </div>

      <Modal open={!!active} onClose={close} labelledBy="project-modal-title" wide>
        {active && <CaseStudy project={active} />}
      </Modal>
    </section>
  );
}
