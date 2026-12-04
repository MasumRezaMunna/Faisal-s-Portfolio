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
              className={`group relative rounded-3xl p-[1.5px] bg-gradient-to-br ${category.gradient} transition-shadow duration-300 shadow-lg shadow-slate-900/5 dark:shadow-black/20 ${category.glow}`}
            >
              <div className="relative h-full rounded-[22px] bg-white/95 dark:bg-[#0B132B]/95 p-6 sm:p-7 backdrop-blur-xl transition-colors duration-300">
                {/* Category Header */}
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div>
                    <span
                      className={`inline-block rounded-full border px-3 py-0.5 text-[11px] font-semibold tracking-wide uppercase mb-2.5 ${category.badgeClass}`}
                    >
                      Category 0{catIndex + 1}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                      {category.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300/85 leading-relaxed">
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
                      className="flex items-center gap-3.5 rounded-2xl border border-slate-200/90 dark:border-white/10 bg-slate-50/90 dark:bg-white/[0.04] p-3.5 transition-colors duration-200 hover:border-blue-300 dark:hover:border-white/25 hover:bg-white dark:hover:bg-white/[0.08]"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-900 dark:bg-[#060B19]/90 shadow-inner">
                        <TechIcon id={skill.id} className="h-6.5 w-6.5" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-display text-base font-semibold text-slate-900 dark:text-white truncate">
                          {skill.name}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                          {skill.tag}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
