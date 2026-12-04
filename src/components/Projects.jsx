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
          className="relative overflow-hidden rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-7 sm:p-10 lg:p-12 shadow-xl shadow-zinc-950/5 dark:shadow-black/30 transition-colors duration-300"
        >
          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Creative Blueprint Graphic */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[280px] rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-5 shadow-inner">
                <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-3 mb-4">
                  <span className="flex items-center gap-2 text-xs font-mono text-zinc-700 dark:text-zinc-300">
                    <Code2 className="h-4 w-4" aria-hidden="true" />
                    AI Lab Blueprint
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-200/80 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 px-2.5 py-0.5 text-[10px] font-semibold text-zinc-800 dark:text-zinc-200">
                    <span className="h-1.5 w-1.5 rounded-full bg-zinc-900 dark:bg-zinc-100 animate-pulse" />
                    In Progress
                  </span>
                </div>

                {/* Abstract Architectural Placeholder SVG */}
                <svg
                  viewBox="0 0 220 150"
                  className="w-full h-auto text-zinc-900 dark:text-zinc-100"
                  role="img"
                  aria-label="Abstract AI blueprint illustration for upcoming projects"
                >
                  <rect
                    x="14"
                    y="14"
                    width="192"
                    height="122"
                    rx="12"
                    fill="none"
                    stroke="currentColor"
                    strokeOpacity="0.28"
                    strokeWidth="1.5"
                    strokeDasharray="6 4"
                  />
                  <circle cx="62" cy="60" r="18" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeOpacity="0.65" strokeWidth="1.6" />
                  <circle cx="110" cy="96" r="18" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeOpacity="0.8" strokeWidth="1.6" />
                  <circle cx="158" cy="56" r="18" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeOpacity="0.65" strokeWidth="1.6" />
                  <path d="M78 68 L94 86 M126 86 L142 66" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.8" strokeLinecap="round" />
                  <rect x="42" y="118" width="136" height="6" rx="3" className="fill-zinc-200 dark:fill-zinc-800" />
                  <rect x="42" y="118" width="72" height="6" rx="3" fill="currentColor" />
                </svg>

                <div className="mt-4 grid grid-cols-3 gap-2 text-center text-[11px] font-mono text-zinc-600 dark:text-zinc-400">
                  <div className="rounded-lg bg-white dark:bg-zinc-900 py-1.5 border border-zinc-200 dark:border-zinc-800">
                    Data
                  </div>
                  <div className="rounded-lg bg-white dark:bg-zinc-900 py-1.5 border border-zinc-200 dark:border-zinc-800">
                    Models
                  </div>
                  <div className="rounded-lg bg-white dark:bg-zinc-900 py-1.5 border border-zinc-200 dark:border-zinc-800">
                    Impact
                  </div>
                </div>
              </div>
            </div>

            {/* Copy & GitHub CTA */}
            <div className="lg:col-span-7 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-800 px-3.5 py-1 text-xs font-semibold text-zinc-800 dark:text-zinc-200 mb-4">
                <Compass className="h-3.5 w-3.5 text-zinc-900 dark:text-zinc-100" aria-hidden="true" />
                <span>Currently Studying &amp; Experimenting</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-zinc-950 dark:text-white tracking-tight">
                Meaningful AI Builds Ahead
              </h3>

              <p className="mt-4 text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
                I&apos;m currently expanding my knowledge and working towards building meaningful AI
                and Machine Learning projects. Stay tuned for what&apos;s coming next!
              </p>

              <div className="mt-7 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-zinc-950 dark:bg-white px-6 py-3 text-sm font-semibold text-white dark:text-zinc-950 transition-all duration-300 hover:bg-zinc-800 dark:hover:bg-zinc-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400"
                >
                  <SocialIcon id="github" className="h-4.5 w-4.5" />
                  <span>Follow Progress on GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                </a>

                <span className="inline-flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                  <Sparkles className="h-3.5 w-3.5 text-zinc-700 dark:text-zinc-300" aria-hidden="true" />
                  First repositories will appear here soon
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
