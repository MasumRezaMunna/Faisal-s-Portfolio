import { motion } from 'framer-motion';
import { ArrowRight, BarChart3, Brain, Cpu, Database, Network, Terminal } from 'lucide-react';
import { LEARNING_JOURNEY_STEPS } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

const STEP_ICONS = {
  'python-programming': Terminal,
  'data-analysis': BarChart3,
  'machine-learning': Cpu,
  'deep-learning': Network,
  'neural-networks': Brain,
  'artificial-intelligence': Database,
};

const PIPELINE_NODES = [
  { label: 'Raw Data', sub: 'Python & SQL', color: 'from-blue-500 to-cyan-400' },
  { label: 'Insightful Analysis', sub: 'Data Exploration', color: 'from-cyan-400 to-teal-400' },
  { label: 'Learning Models', sub: 'ML Algorithms', color: 'from-indigo-500 to-purple-500' },
  { label: 'Deep Networks', sub: 'Neural Layers', color: 'from-purple-500 to-pink-500' },
  { label: 'Intelligent Systems', sub: 'Real-World AI', color: 'from-pink-500 to-orange-400' },
];

export default function LearningJourney() {
  return (
    <section id="journey" className="relative scroll-mt-20 py-20 sm:py-24 lg:py-28 overflow-hidden">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Curiosity & Direction"
          title="My AI Learning Journey"
          subtitle="Exploring the path from foundational data skills to intelligent systems — guided by curiosity, experimentation, and steady growth."
        />

        {/* Visual Pipeline: From Data to Intelligent Systems */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-12 rounded-3xl p-[1.5px] bg-gradient-to-r from-blue-500/40 via-purple-500/40 to-cyan-400/40 shadow-xl shadow-slate-900/5 dark:shadow-2xl dark:shadow-blue-950/30"
        >
          <div className="rounded-[22px] bg-white/95 dark:bg-[#0A1229]/95 p-6 sm:p-8 backdrop-blur-xl transition-colors duration-300">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-blue-600 dark:text-cyan-300">
                  Learning Path Visual
                </p>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1">
                  From Data to Intelligent Systems
                </h3>
              </div>
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-purple-500/25 dark:border-white/15 bg-purple-500/10 dark:bg-white/10 px-3.5 py-1 text-xs font-medium text-purple-700 dark:text-purple-100">
                <span className="h-2 w-2 rounded-full bg-cyan-500 dark:bg-cyan-400 animate-pulse" />
                Active Learning Interests
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4 items-center">
              {PIPELINE_NODES.map((node, idx) => (
                <div key={node.label} className="relative flex items-center gap-3 lg:block">
                  <div className="w-full rounded-2xl border border-slate-200/90 dark:border-white/10 bg-slate-50/90 dark:bg-white/[0.06] p-4 backdrop-blur-md transition-transform duration-300 hover:-translate-y-1 hover:border-blue-400 dark:hover:border-cyan-400/40">
                    <div className={`h-1.5 w-12 rounded-full bg-gradient-to-r ${node.color} mb-3`} />
                    <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                      {node.label}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">{node.sub}</p>
                  </div>
                  {idx < PIPELINE_NODES.length - 1 && (
                    <ArrowRight
                      className="hidden lg:block absolute -right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-blue-500/70 dark:text-cyan-300/70 z-10"
                      aria-hidden="true"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* 6 Learning Interests Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {LEARNING_JOURNEY_STEPS.map((item, idx) => {
            const Icon = STEP_ICONS[item.id] || Cpu;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className="group relative flex flex-col justify-between rounded-3xl border border-slate-200/90 dark:border-white/10 bg-white/90 dark:bg-[#0B132B]/90 p-6 shadow-md shadow-slate-900/5 dark:shadow-black/25 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:border-blue-400/70 dark:hover:border-cyan-400/40"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${item.gradient} text-white shadow-md`}
                    >
                      <Icon className="h-5.5 w-5.5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs font-semibold text-slate-400 dark:text-slate-400">
                      {item.step} · {item.stage}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-300 transition-colors">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300/90">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200/80 dark:border-white/10 flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                  <span className={`h-2 w-2 rounded-full ${item.dotColor}`} aria-hidden="true" />
                  <span>Learning Interest</span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
