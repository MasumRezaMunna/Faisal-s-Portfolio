import { motion } from 'framer-motion';

/**
 * Clean monochrome ambient canvas with subtle coordinate grid and soft neutral depth.
 */
export default function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* Unified Base Canvas */}
      <div className="absolute inset-0 bg-white dark:bg-zinc-950 transition-colors duration-300" />

      {/* Subtle coordinate grid */}
      <div className="bg-neural-grid absolute inset-0" />

      {/* Soft neutral depth highlights */}
      <motion.div
        animate={{ x: [0, 20, 0], y: [0, 16, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-40 -left-32 h-[30rem] w-[30rem] rounded-full bg-zinc-200/60 dark:bg-zinc-800/30 blur-[130px]"
      />

      <motion.div
        animate={{ x: [0, -24, 0], y: [0, 20, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/3 -right-40 h-[32rem] w-[32rem] rounded-full bg-zinc-200/50 dark:bg-zinc-800/25 blur-[140px]"
      />
    </div>
  );
}
