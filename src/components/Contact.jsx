import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { siteConfig } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${form.name || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `${form.message}\n\n— ${form.name}${form.email ? ` (${form.email})` : ''}`
  )}`;

  const socialItems = [
    {
      label: 'GitHub',
      handle: siteConfig.socials.githubHandle,
      href: siteConfig.socials.github,
      icon: Github,
      external: true,
    },
    {
      label: 'LinkedIn',
      handle: siteConfig.socials.linkedinHandle,
      href: siteConfig.socials.linkedin,
      icon: Linkedin,
      external: true,
    },
    {
      label: 'Phone',
      handle: siteConfig.phone,
      href: siteConfig.phoneHref,
      icon: Phone,
      external: false,
    },
  ];

  return (
    <section id="contact" className="relative py-24 sm:py-28 border-t border-white/[0.05]">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something impactful together."
          description="Open to software engineering internships and full-time roles across full-stack, AI/RAG integration, and data analysis."
        />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="surface-card rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-400">
                  <Mail className="h-3.5 w-3.5 text-indigo-300" />
                  Direct Email
                </span>
                <span className="text-[11px] text-emerald-400/90 font-mono">
                  Replies ~24h
                </span>
              </div>

              <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-white/[0.07] bg-zinc-950/70 px-4 py-3">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-xs sm:text-sm font-mono text-zinc-100 hover:text-indigo-200 transition-colors truncate"
                >
                  {siteConfig.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-zinc-900 px-2.5 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-indigo-400/40 hover:text-white cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-300">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="surface-card rounded-2xl p-3 space-y-1">
              {socialItems.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    {...(item.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                    className="group flex items-center justify-between rounded-xl px-4 py-3 transition-colors hover:bg-white/[0.04]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.07] bg-zinc-900 text-zinc-300 group-hover:border-indigo-400/35 group-hover:text-indigo-200 transition-colors">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-zinc-100">{item.label}</div>
                        <div className="font-mono text-[11px] text-zinc-500 truncate">
                          {item.handle}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-200" />
                  </a>
                );
              })}
            </div>

            <div className="surface-card rounded-2xl p-5 flex items-center justify-between gap-4">
              <div>
                <h3 className="text-sm font-semibold text-zinc-100">Meet Zadafiya — Resume</h3>
                <p className="mt-0.5 text-xs text-zinc-400">Official PDF • Latest edition</p>
              </div>
              <a
                href={siteConfig.resumeUrl}
                download={siteConfig.resumeFilename}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-indigo-500/15 border border-indigo-400/30 px-4 py-2.5 text-xs font-medium text-indigo-200 transition-all hover:bg-indigo-500/25 hover:text-white"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <div className="surface-card rounded-2xl p-6 sm:p-8 h-full">
              {submitted ? (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center text-center py-8">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-500/10 text-emerald-300">
                    <Check className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold text-zinc-50">Message ready to send</h3>
                  <p className="mt-2 max-w-md text-sm text-zinc-400 leading-relaxed">
                    Thanks, <span className="text-zinc-200">{form.name}</span>. Click below to open
                    this draft directly in your email client addressed to{' '}
                    <span className="text-zinc-200">{siteConfig.email}</span>.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 rounded-xl bg-zinc-100 px-5 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-white transition-colors"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Open in Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({ name: '', email: '', message: '' });
                      }}
                      className="rounded-xl border border-white/10 bg-zinc-900 px-4 py-2.5 text-sm font-medium text-zinc-300 hover:text-white transition-colors cursor-pointer"
                    >
                      Send Another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="flex items-center justify-between border-b border-white/[0.06] pb-4">
                    <h3 className="text-base font-semibold text-zinc-100">Send a message</h3>
                    <span className="font-mono text-[11px] text-zinc-500">All fields required</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-zinc-300 mb-2"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                        placeholder="Your name"
                        className="w-full rounded-xl border border-white/[0.09] bg-zinc-950/75 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-400/60 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-zinc-300 mb-2"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                        placeholder="you@company.com"
                        className="w-full rounded-xl border border-white/[0.09] bg-zinc-950/75 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-400/60 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-zinc-300 mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                      placeholder="Tell me about the opportunity, project, or collaboration..."
                      className="w-full resize-none rounded-xl border border-white/[0.09] bg-zinc-950/75 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-400/60 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                    <p className="text-xs text-zinc-500">
                      Prepares a direct email draft via your preferred mail app.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-100 px-6 py-3 text-sm font-semibold text-zinc-950 transition-all hover:bg-white cursor-pointer"
                    >
                      <span>Send Message</span>
                      <Send className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
