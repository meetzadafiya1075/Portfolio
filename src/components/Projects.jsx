import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Github, X } from 'lucide-react';
import { projectCategories, projects } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

function ProjectVisual({ motif, accent, isLive }) {
  return (
    <div
      className={`relative h-44 w-full overflow-hidden rounded-xl border border-white/[0.06] bg-gradient-to-br ${accent} p-4`}
    >
      <div className="absolute inset-0 bg-subtle-grid opacity-50" />

      {isLive ? (
        <div className="absolute right-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-[#09090b]/80 px-2.5 py-1 font-mono text-[10px] text-emerald-300 backdrop-blur-md">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
          <span>Live</span>
        </div>
      ) : null}

      {motif === 'medical' ? (
        <div className="relative h-full grid grid-cols-12 gap-2.5 rounded-lg border border-white/[0.08] bg-[#0b0b0f]/82 p-3.5 backdrop-blur-sm">
          <div className="col-span-5 flex flex-col justify-between rounded-md border border-emerald-400/20 bg-emerald-500/10 p-2.5">
            <div className="grid grid-cols-3 gap-1 w-10">
              {[1, 1, 0, 1, 0, 1, 0, 1, 1].map((filled, i) => (
                <span
                  key={i}
                  className={`h-2.5 rounded-[2px] ${filled ? 'bg-emerald-300/80' : 'bg-white/10'}`}
                />
              ))}
            </div>
            <div className="font-mono text-[9px] text-emerald-200/90">REF-QR #842</div>
          </div>
          <div className="col-span-7 flex flex-col justify-between py-0.5">
            <div className="space-y-1.5">
              <div className="h-2 w-3/4 rounded bg-white/25" />
              <div className="h-1.5 w-full rounded bg-white/10" />
              <div className="h-1.5 w-5/6 rounded bg-white/10" />
            </div>
            <div className="space-y-1.5 font-mono text-[9px]">
              <div className="flex items-center justify-between rounded border border-white/[0.06] bg-white/[0.03] px-2 py-1 text-zinc-300">
                <span>SMS Sent</span>
                <span className="text-emerald-300">✓</span>
              </div>
              <div className="flex items-center justify-between rounded border border-white/[0.06] bg-white/[0.03] px-2 py-1 text-zinc-400">
                <span>Status</span>
                <span className="text-sky-300">In Transfer</span>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {motif === 'diamond' ? (
        <div className="relative h-full flex flex-col justify-between rounded-lg border border-white/[0.08] bg-[#0b0b0f]/82 p-3.5 backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <div className="font-mono text-[10px] text-sky-300/90">STAGE PIPELINE</div>
            <div className="h-1.5 w-12 rounded-full bg-indigo-400/40" />
          </div>
          <div className="grid grid-cols-4 gap-1.5 my-1">
            {['Rough', 'Cut', 'Polish', 'Ready'].map((stage, i) => (
              <div
                key={stage}
                className={`rounded-md border px-2 py-2.5 text-center font-mono text-[9px] ${
                  i === 2
                    ? 'border-sky-400/40 bg-sky-500/15 text-sky-200'
                    : 'border-white/[0.07] bg-white/[0.03] text-zinc-400'
                }`}
              >
                <div className="text-[11px] font-semibold text-zinc-100">{12 + i * 7}</div>
                <div className="mt-0.5">{stage}</div>
              </div>
            ))}
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.07]">
            <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-indigo-400 to-sky-300" />
          </div>
        </div>
      ) : null}

      {motif === 'chat' ? (
        <div className="relative h-full flex flex-col justify-between rounded-lg border border-white/[0.08] bg-[#0b0b0f]/85 p-3.5 backdrop-blur-sm">
          <div className="flex items-center justify-between border-b border-white/[0.06] pb-1.5 font-mono text-[9px] text-zinc-400">
            <span className="text-indigo-300">RAG Assistant</span>
            <span>ChromaDB · Groq</span>
          </div>
          <div className="space-y-2 py-1 text-[10px]">
            <div className="ml-auto w-4/5 rounded-lg bg-indigo-500/20 border border-indigo-400/25 px-2.5 py-1.5 text-indigo-100">
              Cotton shirts under ₹1500?
            </div>
            <div className="w-11/12 rounded-lg bg-white/[0.04] border border-white/[0.07] px-2.5 py-1.5 text-zinc-300">
              Matched <span className="text-sky-300">3 products</span> via vector search · in stock.
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
            <span className="font-mono text-[9px] text-zinc-500">20+ APIs · Razorpay ready</span>
          </div>
        </div>
      ) : null}

      {motif === 'bars' ? (
        <div className="relative h-full flex flex-col justify-between rounded-lg border border-white/[0.08] bg-[#0b0b0f]/80 p-3.5 backdrop-blur-sm">
          <div className="flex items-center justify-between font-mono text-[9px]">
            <span className="text-amber-300/90">660K+ RECORDS</span>
            <span className="text-zinc-500">Tableau · KNIME</span>
          </div>
          <div className="flex items-end gap-2 h-20 pt-2">
            {[38, 62, 48, 84, 68, 94, 78, 88].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-sm bg-gradient-to-t from-amber-500/40 to-orange-300/80 opacity-85 transition-opacity duration-300 group-hover:opacity-100"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      ) : null}

      {motif === 'terminal' ? (
        <div className="relative h-full flex flex-col rounded-lg border border-white/[0.08] bg-[#0b0b0f]/85 p-3.5 font-mono text-[10px] backdrop-blur-sm">
          <div className="flex items-center gap-1.5 pb-2 border-b border-white/[0.06]">
            <span className="h-1.5 w-1.5 rounded-full bg-zinc-600" />
            <span className="h-1.5 w-1.5 rounded-full bg-zinc-600" />
            <span className="h-1.5 w-1.5 rounded-full bg-zinc-600" />
            <span className="ml-2 text-zinc-500">model_eval.py</span>
          </div>
          <div className="mt-2.5 space-y-1.5 text-zinc-400">
            <p className="text-zinc-300">Logistic Regression  → 84.9%</p>
            <p className="text-zinc-300">Decision Tree        → 81.4%</p>
            <p className="text-emerald-300">RF + Boosting        → 87.22% ★</p>
            <p className="text-indigo-300/80">→ Served via Streamlit UI</p>
          </div>
        </div>
      ) : null}

      {motif === 'kanban' ? (
        <div className="relative h-full grid grid-cols-3 gap-2 rounded-lg border border-white/[0.08] bg-[#0b0b0f]/80 p-3 backdrop-blur-sm">
          {[2, 3, 2].map((count, col) => (
            <div key={col} className="space-y-1.5 rounded bg-white/[0.025] p-1.5">
              <div className="h-1.5 w-10 rounded bg-white/20 mb-2" />
              {Array.from({ length: count }).map((_, row) => (
                <div
                  key={row}
                  className={`rounded border p-1.5 space-y-1 ${
                    col === 1 && row === 0
                      ? 'bg-sky-500/15 border-sky-400/35'
                      : 'border-white/[0.06] bg-zinc-900/90'
                  }`}
                >
                  <div className="h-1.5 w-4/5 rounded bg-white/20" />
                  <div className="h-1 w-1/2 rounded bg-white/10" />
                </div>
              ))}
            </div>
          ))}
        </div>
      ) : null}

      {motif === 'hardware' ? (
        <div className="relative h-full flex items-center justify-between rounded-lg border border-white/[0.08] bg-[#0b0b0f]/85 p-4 backdrop-blur-sm">
          <div className="space-y-2">
            <div className="font-mono text-[10px] text-teal-300">RF SIGNAL · 433MHz</div>
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-teal-400/50 bg-teal-500/20 text-[10px] text-teal-200 shadow-[0_0_12px_rgba(45,212,191,0.35)]">
                ●
              </span>
              <span className="flex h-7 w-7 items-center justify-center rounded-md border border-indigo-400/40 bg-indigo-500/20 text-[10px] text-indigo-200">
                ■
              </span>
              <span className="flex h-7 w-7 items-center justify-center rounded-sm rotate-45 border border-sky-400/40 bg-sky-500/15" />
            </div>
            <div className="font-mono text-[9px] text-zinc-500">Tactile + Glow Controls</div>
          </div>
          <div className="relative flex h-16 w-16 items-center justify-center">
            <span className="absolute inset-0 rounded-full border border-teal-400/20" />
            <span className="absolute inset-2.5 rounded-full border border-teal-400/35" />
            <span className="h-3 w-3 rounded-full bg-teal-300 shadow-[0_0_14px_rgba(94,234,212,0.8)]" />
          </div>
        </div>
      ) : null}
    </div>
  );
}

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/10 bg-[#0d0d11] p-6 sm:p-8 shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-5 top-5 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-zinc-900 text-zinc-400 transition-colors hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-3 font-mono text-xs text-indigo-300">
              <span>{project.category}</span>
              <span className="text-zinc-600">•</span>
              <span className="text-zinc-400">{project.year}</span>
            </div>

            <h3
              id="project-modal-title"
              className="mt-2 pr-10 text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-50"
            >
              {project.title}
            </h3>

            <div className="mt-5">
              <ProjectVisual
                motif={project.motif}
                accent={project.accent}
                isLive={Boolean(project.liveUrl)}
              />
            </div>

            <p className="mt-6 text-sm sm:text-base text-zinc-300 leading-relaxed">
              {project.description}
            </p>

            <div className="mt-6 grid grid-cols-3 gap-3">
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-white/[0.06] bg-white/[0.025] p-3.5 text-center"
                >
                  <div className="font-display text-base sm:text-lg font-semibold text-zinc-100">
                    {metric.value}
                  </div>
                  <div className="mt-0.5 text-[11px] text-zinc-400">{metric.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                Key Highlights
              </h4>
              <ul className="mt-3 space-y-2.5">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-300">
                    <CheckCircle2 className="h-4 w-4 text-indigo-300 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/[0.08] bg-zinc-900 px-3 py-1 font-mono text-[11px] text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            {project.liveUrl || project.repoUrl ? (
              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/[0.06] pt-6">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-zinc-100 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-white"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                ) : null}
                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-zinc-900 px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-white/20 hover:text-white"
                  >
                    <Github className="h-4 w-4" />
                    <span>Source Code</span>
                  </a>
                ) : null}
              </div>
            ) : null}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  const filtered =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="relative py-24 sm:py-28 border-t border-white/[0.05]">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <SectionHeading
            eyebrow="Selected Work"
            title="Featured Projects"
            description="Production full-stack apps, RAG-powered AI tools, data & ML analyses, and accessible hardware prototypes. Click any card for the full breakdown."
          />

          <div className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.07] bg-zinc-900/60 p-1 w-fit">
            {projectCategories.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    isSelected ? 'text-zinc-50' : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {isSelected ? (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-indigo-500/20 border border-indigo-400/35"
                    />
                  ) : null}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.2) }}
                onClick={() => setActiveProject(project)}
                className="group surface-card cursor-pointer rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5 flex flex-col"
              >
                <ProjectVisual
                  motif={project.motif}
                  accent={project.accent}
                  isLive={Boolean(project.liveUrl)}
                />

                <div className="mt-5 flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-[11px] text-indigo-300/90">
                      <span>{project.category}</span>
                      <span className="text-zinc-600">•</span>
                      <span className="text-zinc-500">{project.year}</span>
                    </div>
                    <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-zinc-50 group-hover:text-indigo-200 transition-colors">
                      {project.title}
                    </h3>
                  </div>

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-zinc-900/90 text-zinc-400 transition-all group-hover:border-indigo-400/40 group-hover:text-indigo-200">
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>

                <p className="mt-2.5 text-sm text-zinc-400 leading-relaxed flex-1">
                  {project.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/[0.06] bg-white/[0.03] px-2 py-1 font-mono text-[10.5px] text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.stack.length > 3 ? (
                    <span className="rounded-md border border-white/[0.06] bg-white/[0.02] px-2 py-1 font-mono text-[10.5px] text-zinc-500">
                      +{project.stack.length - 3}
                    </span>
                  ) : null}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/[0.05] pt-3.5 text-xs">
                  <span className="font-medium text-indigo-300/90 group-hover:text-indigo-200">
                    Details →
                  </span>
                  <div className="flex items-center gap-3.5" onClick={(e) => e.stopPropagation()}>
                    {project.repoUrl ? (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-zinc-400 hover:text-zinc-100 transition-colors"
                        aria-label={`${project.title} GitHub repository`}
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>Code</span>
                      </a>
                    ) : null}
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-emerald-300/90 hover:text-emerald-200 transition-colors"
                        aria-label={`${project.title} live preview`}
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                        <span>Live</span>
                      </a>
                    ) : null}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}
