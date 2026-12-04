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
            className="absolute left-6 sm:left-8 top-6 bottom-6 w-[2px] bg-gradient-to-b from-orange-500 via-orange-500/40 to-zinc-200 dark:to-zinc-800"
            aria-hidden="true"
          />

          {/* Education Timeline Item */}
          <div className="relative pl-16 sm:pl-22">
            {/* Timeline Node Icon */}
            <div className="absolute left-0 sm:left-2 top-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-orange-500/40 bg-white dark:bg-zinc-900 shadow-md shadow-orange-500/10">
              <GraduationCap className="h-6 w-6 text-orange-600 dark:text-orange-400" aria-hidden="true" />
            </div>

            {/* Education Card */}
            <div className="group rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 shadow-xl shadow-zinc-950/5 dark:shadow-black/30 transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/50">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/25 bg-orange-500/10 px-3.5 py-1 text-xs font-semibold text-orange-700 dark:text-orange-300">
                  <Building2 className="h-3.5 w-3.5 text-orange-500" aria-hidden="true" />
                  University Education
                </span>
                <span className="font-mono text-xs text-zinc-600 dark:text-zinc-400 rounded-full border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-3 py-1">
                  Current Academic Path
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-zinc-950 dark:text-white tracking-tight">
                {PERSONAL_INFO.university}
              </h3>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                  Department:
                </span>
                <span className="rounded-xl bg-orange-500/10 border border-orange-500/25 px-3.5 py-1 text-sm sm:text-base font-semibold text-orange-700 dark:text-orange-300">
                  {PERSONAL_INFO.department}
                </span>
              </div>

              <p className="mt-5 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Developing core software engineering principles while dedicating focused study time
                to Python, data analysis, machine learning, and deep learning concepts.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
