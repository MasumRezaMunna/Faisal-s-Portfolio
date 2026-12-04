import { motion } from 'framer-motion';

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
}) {
  const alignmentClass = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className={`max-w-2xl ${alignmentClass} mb-12 md:mb-14`}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/25 bg-orange-500/10 text-orange-700 dark:border-orange-500/30 dark:bg-orange-500/10 dark:text-orange-400 px-3.5 py-1 text-xs font-semibold tracking-wider uppercase mb-4">
          <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
          {eyebrow}
        </span>
      )}

      <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight leading-tight text-zinc-950 dark:text-white">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-4 text-base sm:text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
