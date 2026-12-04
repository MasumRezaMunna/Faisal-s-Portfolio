import { motion } from 'framer-motion';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { TechIcon } from './icons/TechIcons';
import SectionHeading from './SectionHeading';

export default function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-20 py-20 sm:py-24 lg:py-28 overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Toolkit"
          title="My Technical Skills"
          subtitle="Core languages, data libraries, and machine learning frameworks I am actively learning and practicing with."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {SKILL_CATEGORIES.map((category, catIndex) => (
            <motion.article
              key={category.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: catIndex * 0.08 }}
              className="group relative rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-7 shadow-lg shadow-zinc-950/5 dark:shadow-black/25 transition-all duration-300 hover:border-orange-500/45"
            >
              {/* Category Header */}
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <span className="inline-block rounded-full border border-orange-500/25 bg-orange-500/10 px-3 py-0.5 text-[11px] font-semibold tracking-wide uppercase text-orange-700 dark:text-orange-400 mb-2.5">
                    Category 0{catIndex + 1}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-zinc-950 dark:text-white tracking-tight">
                    {category.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {category.description}
                  </p>
                </div>
              </div>

              {/* Skills Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {category.skills.map((skill) => (
                  <motion.div
                    key={skill.id}
                    whileHover={{ y: -3, scale: 1.015 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                    className="group/skill flex items-center gap-3.5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/70 p-3.5 transition-colors duration-200 hover:border-orange-500/50 hover:bg-white dark:hover:bg-zinc-800/70"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-orange-600 dark:text-orange-400 shadow-sm transition-colors group-hover/skill:bg-orange-500 group-hover/skill:text-white group-hover/skill:border-orange-500">
                      <TechIcon id={skill.id} className="h-6.5 w-6.5" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-display text-base font-semibold text-zinc-950 dark:text-white truncate">
                        {skill.name}
                      </p>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                        {skill.tag}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
