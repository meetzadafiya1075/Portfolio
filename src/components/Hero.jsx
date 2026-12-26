import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Terminal,
} from 'lucide-react';
import { siteConfig } from '../data/portfolio';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function Hero() {
  return (
    <section id="top" className="relative pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left column */}
          <div className="lg:col-span-7">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-zinc-900/70 px-3.5 py-1.5 backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="font-mono text-xs text-zinc-300">{siteConfig.availability}</span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0.08}
              className="mt-7 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.06] text-zinc-50"
            >
              <span className="block">{siteConfig.name}</span>
              <span className="mt-2 block text-gradient">{siteConfig.headline}</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0.16}
              className="mt-6 max-w-xl text-base sm:text-lg text-zinc-400 leading-relaxed"
            >
              {siteConfig.tagline}
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0.24}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-zinc-100 px-5 py-3 text-sm font-semibold text-zinc-950 transition-all hover:bg-white shadow-lg shadow-indigo-500/10"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              <a
                href={siteConfig.resumeUrl}
                download={siteConfig.resumeFilename}
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-zinc-900/75 px-5 py-3 text-sm font-medium text-zinc-200 transition-all hover:border-indigo-400/40 hover:bg-zinc-800/80 hover:text-white"
              >
                <Download className="h-4 w-4 text-indigo-300" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-medium text-zinc-400 transition-colors hover:text-zinc-100"
              >
                <span>Get in touch</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0.32}
              className="mt-10 flex flex-wrap items-center gap-6 border-t border-white/[0.06] pt-6"
            >
              <div className="flex items-center gap-2 text-xs text-zinc-400">
                <MapPin className="h-3.5 w-3.5 text-zinc-500" />
                <span>{siteConfig.location}</span>
              </div>

              <span className="hidden sm:inline-block h-3.5 w-px bg-white/10" />

              <div className="flex items-center gap-4">
                <a
                  href={siteConfig.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="text-zinc-400 transition-colors hover:text-zinc-100"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={siteConfig.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="text-zinc-400 transition-colors hover:text-zinc-100"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={siteConfig.socials.email}
                  aria-label="Email"
                  className="text-zinc-400 transition-colors hover:text-zinc-100"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right column: sleek profile/code snapshot card */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative">
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-indigo-500/20 via-transparent to-sky-500/15 blur-2xl opacity-70" />
              <div className="relative surface-card rounded-2xl p-6 backdrop-blur-xl">
                <div className="flex items-center justify-between border-b border-white/[0.06] pb-4">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-[11px] text-zinc-400">
                    <Terminal className="h-3 w-3 text-indigo-300" />
                    <span>profile.config.ts</span>
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-4 border-b border-white/[0.06] pb-5">
                  <div className="relative h-20 w-20 sm:h-24 sm:w-24 shrink-0 rounded-full p-[2px] bg-gradient-to-br from-indigo-400/70 via-violet-400/40 to-sky-400/60 shadow-[0_0_28px_rgba(99,102,241,0.22)]">
                    <div className="h-full w-full overflow-hidden rounded-full bg-[#09090b]">
                      <img
                        src={siteConfig.avatarUrl}
                        alt={siteConfig.fullName}
                        className="h-full w-full object-cover object-center scale-[1.03]"
                      />
                    </div>
                  </div>
                  <div className="min-w-0">
                    <div className="font-display text-lg sm:text-xl font-semibold tracking-tight text-zinc-50 truncate">
                      {siteConfig.name}
                    </div>
                    <div className="mt-0.5 text-xs sm:text-sm text-indigo-300/95 font-medium">
                      {siteConfig.role}
                    </div>
                    <div className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      <span>{siteConfig.timezone}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 font-mono text-[12px] leading-relaxed text-zinc-300 space-y-1">
                  <p>
                    <span className="text-indigo-300">const</span>{' '}
                    <span className="text-zinc-100">engineer</span>{' '}
                    <span className="text-zinc-500">=</span> {'{'}
                  </p>
                  <p className="pl-4">
                    <span className="text-zinc-500">name:</span>{' '}
                    <span className="text-sky-300">"{siteConfig.codeSnapshot.name}"</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-zinc-500">role:</span>{' '}
                    <span className="text-sky-300">"{siteConfig.codeSnapshot.role}"</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-zinc-500">focus:</span> [
                    <span className="text-emerald-300">"Full-Stack"</span>,{' '}
                    <span className="text-emerald-300">"AI"</span>,{' '}
                    <span className="text-emerald-300">"Data"</span>],
                  </p>
                  <p className="pl-4">
                    <span className="text-zinc-500">location:</span>{' '}
                    <span className="text-sky-300">"{siteConfig.codeSnapshot.location}"</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-zinc-500">openTo:</span>{' '}
                    <span className="text-indigo-300">"{siteConfig.codeSnapshot.openTo}"</span>,
                  </p>
                  <p>{'};'}</p>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/[0.06] pt-5">
                  {siteConfig.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-xl border border-white/[0.05] bg-white/[0.02] px-3.5 py-3"
                    >
                      <div className="font-display text-xl font-semibold text-zinc-100">
                        {stat.value}
                      </div>
                      <div className="mt-0.5 text-[11px] text-zinc-400">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
