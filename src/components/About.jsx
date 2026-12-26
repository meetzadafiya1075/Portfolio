import { motion } from 'framer-motion';
import { Download, Layers, Sparkles, Zap } from 'lucide-react';
import { aboutContent, siteConfig } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

const ICONS = [Sparkles, Zap, Layers];

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-28 border-t border-white/[0.05]">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow={aboutContent.eyebrow} title={aboutContent.title} />

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="mt-7 space-y-5 text-base text-zinc-400 leading-relaxed"
            >
              {aboutContent.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: 0.14 }}
              className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4"
            >
              {aboutContent.principles.map((item, idx) => {
                const Icon = ICONS[idx % ICONS.length];
                return (
                  <div
                    key={item.title}
                    className="surface-card rounded-xl p-4 transition-colors duration-200"
                  >
                    <Icon className="h-4 w-4 text-indigo-300" />
                    <h3 className="mt-3 text-sm font-semibold text-zinc-100">{item.title}</h3>
                    <p className="mt-1.5 text-xs text-zinc-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </motion.div>
          </div>

          <motion.aside
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="lg:col-span-5 lg:mt-16"
          >
            <div className="surface-card rounded-2xl p-6 sm:p-7">
              <div className="flex items-center justify-between border-b border-white/[0.06] pb-4">
                <h3 className="text-sm font-semibold tracking-tight text-zinc-100">
                  Quick Snapshot
                </h3>
                <span className="font-mono text-[11px] text-indigo-300/90">01 / BIO</span>
              </div>

              <dl className="mt-5 divide-y divide-white/[0.05]">
                {siteConfig.quickFacts.map((fact) => (
                  <div key={fact.label} className="flex items-center justify-between gap-4 py-3.5">
                    <dt className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                      {fact.label}
                    </dt>
                    <dd className="text-sm text-zinc-200 text-right">{fact.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 pt-5 border-t border-white/[0.06]">
                <a
                  href={siteConfig.resumeUrl}
                  download={siteConfig.resumeFilename}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-indigo-400/25 bg-indigo-500/10 px-4 py-3 text-sm font-medium text-indigo-200 transition-all hover:bg-indigo-500/20 hover:border-indigo-400/45 hover:text-white"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Full Resume (PDF)</span>
                </a>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
