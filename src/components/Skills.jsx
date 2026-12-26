import { motion } from 'framer-motion';
import { Code2, Database, Globe, Sparkles, Wrench } from 'lucide-react';
import { skillGroups } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

const GROUP_ICONS = [Code2, Globe, Sparkles, Database, Wrench];

const LEVEL_STYLES = {
  Primary: 'bg-indigo-400 shadow-[0_0_8px_rgba(129,140,248,0.65)]',
  Proficient: 'bg-sky-400/90',
  Working: 'bg-zinc-500',
};

export function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-28 border-t border-white/[0.05]">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Toolkit"
            title="Skills & Tech Stack"
            description="Technologies across full-stack engineering, RAG/AI systems, databases, and data analytics."
          />

          <div className="flex items-center gap-4 font-mono text-[11px] text-zinc-400">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-indigo-400" />
              Primary
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-sky-400" />
              Proficient
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-zinc-500" />
              Working
            </span>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillGroups.map((group, idx) => {
            const Icon = GROUP_ICONS[idx % GROUP_ICONS.length];
            const isFullWidth = idx === skillGroups.length - 1 && skillGroups.length % 2 === 1;

            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className={`surface-card rounded-2xl p-6 sm:p-7 transition-colors duration-200 ${
                  isFullWidth ? 'md:col-span-2' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-400/20 bg-indigo-500/10 text-indigo-300">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-zinc-50">{group.category}</h3>
                      <p className="text-xs text-zinc-400">{group.description}</p>
                    </div>
                  </div>
                  <span className="font-mono text-[11px] text-zinc-500">
                    0{idx + 1}
                  </span>
                </div>

                <div
                  className={`mt-6 grid grid-cols-2 gap-2.5 ${
                    isFullWidth ? 'sm:grid-cols-3 lg:grid-cols-5' : 'sm:grid-cols-3'
                  }`}
                >
                  {group.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-center gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2.5 transition-colors hover:border-white/[0.14] hover:bg-white/[0.04]"
                    >
                      <span
                        className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                          LEVEL_STYLES[skill.level] || LEVEL_STYLES.Working
                        }`}
                        title={skill.level}
                      />
                      <span className="text-xs font-medium text-zinc-200 truncate">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
