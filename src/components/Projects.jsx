import { motion } from 'framer-motion';
import { Code2, Compass, ExternalLink, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { SocialIcon } from './icons/TechIcons';
import SectionHeading from './SectionHeading';

export default function Projects() {
  const githubUrl = PERSONAL_INFO.socials[0].url;

  return (
    <section id="projects" className="relative scroll-mt-20 py-20 sm:py-24 lg:py-28 overflow-hidden">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Future Showcase"
          title="Projects Coming Soon"
          subtitle="A dedicated space reserved for upcoming Artificial Intelligence and Machine Learning builds."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl p-[1.5px] bg-gradient-to-br from-cyan-400/60 via-purple-500/60 to-pink-500/60 shadow-xl shadow-slate-900/5 dark:shadow-2xl dark:shadow-blue-950/40"
        >
          <div className="relative overflow-hidden rounded-[22px] bg-white/95 dark:bg-[#0A1229]/95 p-7 sm:p-10 lg:p-12 backdrop-blur-xl transition-colors duration-300">
            {/* Ambient corner glow */}
            <div
              className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-purple-400/15 dark:bg-purple-500/20 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-cyan-400/15 dark:bg-cyan-500/15 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Creative Blueprint Graphic */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative w-full max-w-[280px] rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#060B19]/90 p-5 shadow-inner">
                  <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-3 mb-4">
                    <span className="flex items-center gap-2 text-xs font-mono text-blue-600 dark:text-cyan-300">
                      <Code2 className="h-4 w-4" aria-hidden="true" />
                      AI Lab Blueprint
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 px-2.5 py-0.5 text-[10px] font-semibold text-amber-700 dark:text-amber-200">
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-500 dark:bg-amber-300 animate-pulse" />
                      In Progress
                    </span>
                  </div>

                  {/* Abstract Architectural Placeholder SVG */}
                  <svg
                    viewBox="0 0 220 150"
                    className="w-full h-auto"
                    role="img"
                    aria-label="Abstract AI blueprint illustration for upcoming projects"
                  >
                    <defs>
                      <linearGradient id="bp-grad" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#0EA5E9" />
                        <stop offset="50%" stopColor="#8B5CF6" />
                        <stop offset="100%" stopColor="#EC4899" />
                      </linearGradient>
                    </defs>
                    <rect
                      x="14"
                      y="14"
                      width="192"
                      height="122"
                      rx="12"
                      fill="none"
                      stroke="url(#bp-grad)"
                      strokeWidth="1.5"
                      strokeDasharray="6 4"
                    />
                    <circle cx="62" cy="60" r="18" fill="#0EA5E9" fillOpacity="0.14" stroke="#0EA5E9" strokeWidth="1.6" />
                    <circle cx="110" cy="96" r="18" fill="#8B5CF6" fillOpacity="0.16" stroke="#8B5CF6" strokeWidth="1.6" />
                    <circle cx="158" cy="56" r="18" fill="#EC4899" fillOpacity="0.14" stroke="#EC4899" strokeWidth="1.6" />
                    <path d="M78 68 L94 86 M126 86 L142 66" stroke="url(#bp-grad)" strokeWidth="1.8" strokeLinecap="round" />
                    <rect x="42" y="118" width="136" height="6" rx="3" className="fill-slate-200 dark:fill-slate-800" />
                    <rect x="42" y="118" width="72" height="6" rx="3" fill="url(#bp-grad)" />
                  </svg>

                  <div className="mt-4 grid grid-cols-3 gap-2 text-center text-[11px] font-mono text-slate-600 dark:text-slate-400">
                    <div className="rounded-lg bg-white dark:bg-white/[0.04] py-1.5 border border-slate-200/80 dark:border-white/5">
                      Data
                    </div>
                    <div className="rounded-lg bg-white dark:bg-white/[0.04] py-1.5 border border-slate-200/80 dark:border-white/5">
                      Models
                    </div>
                    <div className="rounded-lg bg-white dark:bg-white/[0.04] py-1.5 border border-slate-200/80 dark:border-white/5">
                      Impact
                    </div>
                  </div>
                </div>
              </div>

              {/* Copy & GitHub CTA */}
              <div className="lg:col-span-7 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/25 dark:border-purple-400/30 bg-purple-500/10 px-3.5 py-1 text-xs font-semibold text-purple-700 dark:text-purple-200 mb-4">
                  <Compass className="h-3.5 w-3.5 text-blue-600 dark:text-cyan-300" aria-hidden="true" />
                  <span>Currently Studying &amp; Experimenting</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
                  Meaningful AI Builds Ahead
                </h3>

                <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                  I&apos;m currently expanding my knowledge and working towards building meaningful AI
                  and Machine Learning projects. Stay tuned for what&apos;s coming next!
                </p>

                <div className="mt-7 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-slate-900 dark:bg-white/[0.08] border border-slate-900 dark:border-white/15 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-slate-800 dark:hover:border-cyan-400/50 dark:hover:bg-white/[0.14] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    <SocialIcon id="github" className="h-4.5 w-4.5 text-cyan-300" />
                    <span>Follow Progress on GitHub</span>
                    <ExternalLink className="h-3.5 w-3.5 text-slate-300 dark:text-slate-400" aria-hidden="true" />
                  </a>

                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                    <Sparkles className="h-3.5 w-3.5 text-pink-500 dark:text-pink-400" aria-hidden="true" />
                    First repositories will appear here soon
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
