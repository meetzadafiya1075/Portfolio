import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Code2,
  GraduationCap,
  MapPin,
  Trophy,
} from 'lucide-react';
import {
  achievements,
  certifications,
  codingProfiles,
  timelineItems,
} from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'work', label: 'Experience' },
  { id: 'education', label: 'Education' },
];

export function Experience() {
  const [filter, setFilter] = useState('all');

  const items =
    filter === 'all' ? timelineItems : timelineItems.filter((item) => item.type === filter);

  return (
    <section id="experience" className="relative py-24 sm:py-28 border-t border-white/[0.05]">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <SectionHeading
            eyebrow="Journey"
            title="Experience & Education"
            description="Internship experience, academic foundation, and competitive programming milestones."
          />

          <div className="inline-flex items-center gap-1 rounded-xl border border-white/[0.07] bg-zinc-900/60 p-1 w-fit">
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`relative rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    active ? 'text-zinc-50' : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="timeline-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-indigo-500/20 border border-indigo-400/35"
                    />
                  ) : null}
                  <span className="relative z-10">{f.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 relative">
          <div className="absolute left-4 sm:left-6 top-2 bottom-2 w-px bg-gradient-to-b from-indigo-400/40 via-white/10 to-transparent" />

          <div className="space-y-8">
            <AnimatePresence mode="popLayout">
              {items.map((item, idx) => {
                const isEdu = item.type === 'education';
                const Icon = isEdu ? GraduationCap : Briefcase;

                return (
                  <motion.div
                    layout
                    key={item.id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35, delay: idx * 0.06 }}
                    className="relative pl-12 sm:pl-16"
                  >
                    <span
                      className={`absolute left-0 sm:left-2 top-5 flex h-8 w-8 items-center justify-center rounded-xl border ${
                        isEdu
                          ? 'border-sky-400/30 bg-sky-500/10 text-sky-300'
                          : 'border-indigo-400/30 bg-indigo-500/10 text-indigo-300'
                      } shadow-[0_0_20px_rgba(99,102,241,0.12)]`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>

                    <div className="surface-card rounded-2xl p-6 sm:p-7 transition-colors duration-200">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                        <div>
                          <h3 className="text-lg sm:text-xl font-semibold text-zinc-50">
                            {item.role}
                          </h3>
                          <div className="mt-1 flex flex-wrap items-center gap-3 text-sm">
                            <span className="text-indigo-300 font-medium">
                              {item.organization}
                            </span>
                            {item.link ? (
                              <a
                                href={item.link.url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 font-mono text-xs text-zinc-400 hover:text-zinc-100 transition-colors"
                              >
                                <span>{item.link.label}</span>
                                <ArrowUpRight className="h-3 w-3" />
                              </a>
                            ) : null}
                          </div>
                        </div>

                        <div className="flex flex-col sm:items-end gap-1 font-mono text-xs">
                          <span className="inline-flex w-fit items-center rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-zinc-300">
                            {item.period}
                          </span>
                          <span className="inline-flex items-center gap-1 text-zinc-500">
                            <MapPin className="h-3 w-3" />
                            <span>{item.location}</span>
                          </span>
                        </div>
                      </div>

                      <p className="mt-4 text-sm text-zinc-400 leading-relaxed">{item.summary}</p>

                      <ul className="mt-4 space-y-2">
                        {item.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-sm text-zinc-300/95"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400/80" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-white/[0.06] bg-white/[0.025] px-2.5 py-1 font-mono text-[11px] text-zinc-400"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        {/* Achievements, Coding Profiles & Certifications strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="surface-card rounded-2xl p-6">
            <div className="flex items-center gap-2.5 text-amber-300">
              <Trophy className="h-4 w-4" />
              <h3 className="text-sm font-semibold tracking-tight text-zinc-100">Achievements</h3>
            </div>
            <div className="mt-4 space-y-3">
              {achievements.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5"
                >
                  <div className="text-sm font-medium text-zinc-100">{item.title}</div>
                  <div className="mt-1 text-xs text-zinc-400">{item.issuer}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="surface-card rounded-2xl p-6">
            <div className="flex items-center gap-2.5 text-indigo-300">
              <Code2 className="h-4 w-4" />
              <h3 className="text-sm font-semibold tracking-tight text-zinc-100">
                Coding Profiles
              </h3>
            </div>
            <div className="mt-4 space-y-3">
              {codingProfiles.map((profile) => (
                <div
                  key={profile.platform}
                  className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium text-zinc-100">{profile.platform}</span>
                    <span className="font-mono text-[11px] text-indigo-300">{profile.stat}</span>
                  </div>
                  <div className="mt-1 text-xs text-zinc-400">{profile.detail}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="surface-card rounded-2xl p-6">
            <div className="flex items-center gap-2.5 text-sky-300">
              <Award className="h-4 w-4" />
              <h3 className="text-sm font-semibold tracking-tight text-zinc-100">Certifications</h3>
            </div>
            <ul className="mt-4 space-y-2.5">
              {certifications.map((cert) => (
                <li
                  key={cert.title}
                  className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-3.5 py-2.5"
                >
                  <div className="text-sm font-medium text-zinc-100">{cert.title}</div>
                  <div className="mt-0.5 font-mono text-[11px] text-zinc-400">{cert.issuer}</div>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
