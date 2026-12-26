import { motion } from 'framer-motion';

export function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`max-w-2xl ${alignClass}`}
    >
      <div
        className={`inline-flex items-center gap-2 font-mono text-xs tracking-[0.18em] uppercase text-indigo-300/90 ${
          align === 'center' ? 'justify-center' : ''
        }`}
      >
        <span className="h-px w-6 bg-indigo-400/60" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-50 leading-[1.15]">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base text-zinc-400 leading-relaxed">{description}</p>
      ) : null}
    </motion.div>
  );
}
