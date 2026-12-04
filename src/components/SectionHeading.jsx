import { motion } from 'framer-motion';

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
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
        <span
          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-semibold tracking-wider uppercase mb-4 ${
            light
              ? 'border-blue-600/20 bg-blue-600/10 text-blue-700'
              : 'border-cyan-400/25 bg-cyan-400/10 text-cyan-300'
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500" />
          {eyebrow}
        </span>
      )}

      <h2
        className={`text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight leading-tight ${
          light ? 'text-slate-900' : 'text-white'
        }`}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            light ? 'text-slate-600' : 'text-slate-300/90'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
