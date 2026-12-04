import { motion } from 'framer-motion';

/**
 * Unified AI-inspired ambient background with coordinate grid and soft glowing orbs
 * that smoothly transitions between Dark Mode and Light Mode.
 */
export default function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* Unified Base Canvas */}
      <div className="absolute inset-0 bg-slate-50 dark:bg-[#060B19] transition-colors duration-300" />

      {/* Subtle coordinate grid */}
      <div className="bg-neural-grid absolute inset-0 opacity-80 dark:opacity-70" />

      {/* Electric blue top-left glow */}
      <motion.div
        animate={{ x: [0, 24, 0], y: [0, 18, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-40 -left-32 h-[32rem] w-[32rem] rounded-full bg-blue-400/20 dark:bg-blue-600/20 blur-[130px]"
      />

      {/* Purple & pink right glow */}
      <motion.div
        animate={{ x: [0, -28, 0], y: [0, 26, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/4 -right-40 h-[34rem] w-[34rem] rounded-full bg-purple-400/20 dark:bg-purple-600/20 blur-[140px]"
      />

      {/* Cyan bottom glow */}
      <motion.div
        animate={{ x: [0, 20, 0], y: [0, -20, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-40 left-1/3 h-[28rem] w-[28rem] rounded-full bg-cyan-400/20 dark:bg-cyan-500/15 blur-[130px]"
      />
    </div>
  );
}
