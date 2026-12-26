import { ArrowUp } from 'lucide-react';
import { siteConfig } from '../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.06] py-10">
      <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-4 px-6">
        <div className="flex items-center gap-3 text-xs text-zinc-500">
          <span className="font-mono text-zinc-400">{siteConfig.initials}</span>
          <span>•</span>
          <span>
            © {year} {siteConfig.name}. Built with React, Vite & Tailwind CSS.
          </span>
        </div>

        <div className="flex items-center gap-5 text-xs text-zinc-400">
          <a href="#projects" className="hover:text-zinc-100 transition-colors">
            Projects
          </a>
          <a href="#experience" className="hover:text-zinc-100 transition-colors">
            Experience
          </a>
          <a href="#contact" className="hover:text-zinc-100 transition-colors">
            Contact
          </a>
          <a
            href="#top"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-zinc-900/80 text-zinc-400 hover:border-indigo-400/35 hover:text-zinc-100 transition-colors"
            aria-label="Scroll to top"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
