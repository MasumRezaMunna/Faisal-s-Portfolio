import { motion } from 'framer-motion';
import { Building2, GraduationCap } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

export default function Education() {
  return (
    <section
      id="education"
      className="relative scroll-mt-20 py-20 sm:py-24 lg:py-28 overflow-hidden"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Academic Background"
          title="Education"
          subtitle="Building a strong engineering foundation alongside focused exploration in Artificial Intelligence."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="relative mx-auto max-w-3xl"
        >
          {/* Vertical Timeline Spine */}
          <div
            className="absolute left-6 sm:left-8 top-6 bottom-6 w-[2px] bg-gradient-to-b from-cyan-400 via-purple-500 to-pink-500 opacity-75"
            aria-hidden="true"
          />

          {/* Education Timeline Item */}
          <div className="relative pl-16 sm:pl-22">
            {/* Timeline Node Icon */}
            <div className="absolute left-0 sm:left-2 top-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 p-[1.5px] shadow-lg shadow-blue-600/20 dark:shadow-blue-600/30">
              <div className="flex h-full w-full items-center justify-center rounded-[14px] bg-white dark:bg-[#081026]">
                <GraduationCap className="h-6 w-6 text-blue-600 dark:text-cyan-300" aria-hidden="true" />
              </div>
            </div>

            {/* Gradient Border Card */}
            <div className="group rounded-3xl p-[1.5px] bg-gradient-to-r from-cyan-400/60 via-purple-500/60 to-pink-500/50 shadow-xl shadow-slate-900/5 dark:shadow-2xl dark:shadow-blue-950/40 transition-transform duration-300 hover:-translate-y-1">
              <div className="rounded-[22px] bg-white/95 dark:bg-[#0A1229]/95 p-6 sm:p-8 backdrop-blur-xl transition-colors duration-300">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/25 dark:border-cyan-400/30 bg-blue-500/10 dark:bg-cyan-400/10 px-3.5 py-1 text-xs font-semibold text-blue-700 dark:text-cyan-200">
                    <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                    University Education
                  </span>
                  <span className="font-mono text-xs text-purple-700 dark:text-purple-200/90 rounded-full border border-purple-500/25 dark:border-purple-400/25 bg-purple-500/10 px-3 py-1">
                    Current Academic Path
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
                  {PERSONAL_INFO.university}
                </h3>

                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                    Department:
                  </span>
                  <span className="rounded-xl bg-gradient-to-r from-blue-500/15 to-purple-500/15 dark:from-blue-500/20 dark:to-purple-500/20 border border-blue-500/25 dark:border-blue-400/30 px-3.5 py-1 text-sm sm:text-base font-semibold text-blue-800 dark:text-blue-100">
                    {PERSONAL_INFO.department}
                  </span>
                </div>

                <p className="mt-5 text-sm sm:text-base text-slate-600 dark:text-slate-300/90 leading-relaxed">
                  Developing core software engineering principles while dedicating focused study time
                  to Python, data analysis, machine learning, and deep learning concepts.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
