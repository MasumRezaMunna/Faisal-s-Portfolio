import { motion } from 'framer-motion';
import { ArrowDownRight, Cpu, Mail, Sparkles } from 'lucide-react';
import profilePhoto from '../assets/faisal-profile.png';
import { PERSONAL_INFO } from '../data/portfolioData';
import { SocialIcon } from './icons/TechIcons';

export default function Hero() {
  const scrollToContact = (e) => {
    e.preventDefault();
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28 overflow-hidden"
    >
      {/* Decorative monochrome geometric rings in hero backdrop */}
      <div
        className="pointer-events-none absolute top-16 right-0 left-0 mx-auto max-w-6xl h-full opacity-50"
        aria-hidden="true"
      >
        <div className="absolute -top-12 right-8 h-64 w-64 rounded-full border border-zinc-200 dark:border-zinc-800/80" />
        <div className="absolute bottom-8 left-4 h-44 w-44 rounded-full border border-zinc-200 dark:border-zinc-800/80" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-zinc-200 dark:border-zinc-800 bg-zinc-100/80 dark:bg-zinc-900/80 px-4 py-1.5 text-xs sm:text-sm font-medium text-zinc-700 dark:text-zinc-300 backdrop-blur-md mb-6"
            >
              <Sparkles className="h-3.5 w-3.5 text-zinc-900 dark:text-zinc-100" aria-hidden="true" />
              <span>{PERSONAL_INFO.title}</span>
              <span className="text-zinc-400 dark:text-zinc-600" aria-hidden="true">·</span>
              <span className="text-zinc-900 dark:text-zinc-100">{PERSONAL_INFO.department}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-zinc-950 dark:text-white leading-[1.12]"
            >
              Hello, I&apos;m{' '}
              <span className="underline decoration-zinc-300 dark:decoration-zinc-700 decoration-2 underline-offset-8">
                {PERSONAL_INFO.name}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mt-5 text-xl sm:text-2xl lg:text-[1.65rem] font-display font-semibold text-zinc-700 dark:text-zinc-300"
            >
              {PERSONAL_INFO.heroSubtitle}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="mt-5 max-w-2xl mx-auto lg:mx-0 text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed"
            >
              {PERSONAL_INFO.heroDescription}
            </motion.p>

            {/* Primary & Secondary Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <a
                href="#contact"
                onClick={scrollToContact}
                className="group relative inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-2xl bg-zinc-950 dark:bg-white px-7 py-3.5 text-sm sm:text-base font-semibold text-white dark:text-zinc-950 shadow-lg shadow-zinc-950/15 dark:shadow-black/30 transition-all duration-300 hover:scale-[1.02] hover:bg-zinc-800 dark:hover:bg-zinc-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400"
              >
                <Mail className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden="true" />
                <span>Get In Touch</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" aria-hidden="true" />
              </a>

              <a
                href={PERSONAL_INFO.socials[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-2xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-7 py-3.5 text-sm sm:text-base font-semibold text-zinc-900 dark:text-zinc-100 shadow-sm transition-all duration-300 hover:border-zinc-500 dark:hover:border-zinc-500 hover:bg-zinc-50 dark:hover:bg-zinc-800 hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400"
              >
                <SocialIcon id="github" className="h-4 w-4 text-zinc-900 dark:text-zinc-100" />
                <span>View GitHub</span>
              </a>
            </motion.div>

            {/* Social Media Icon Row */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-9 flex flex-wrap items-center justify-center lg:justify-start gap-3"
            >
              <span className="text-xs font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mr-1">
                Connect
              </span>
              {PERSONAL_INFO.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label} profile`}
                  title={social.label}
                  className="group flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 shadow-sm transition-all duration-250 hover:-translate-y-0.5 hover:border-zinc-400 dark:hover:border-zinc-600 hover:text-zinc-950 dark:hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400"
                >
                  <SocialIcon id={social.id} className="h-4.5 w-4.5" />
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Prominent AI-Framed Profile Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
            className="lg:col-span-5 flex justify-center order-1 lg:order-2"
          >
            <div className="relative flex items-center justify-center w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] lg:w-[390px] lg:h-[390px]">
              {/* Subtle monochrome aura */}
              <div
                className="animate-pulse-ring absolute -inset-4 rounded-full bg-zinc-300/40 dark:bg-zinc-700/25 blur-2xl"
                aria-hidden="true"
              />

              {/* Rotating dashed orbital ring */}
              <motion.svg
                animate={{ rotate: 360 }}
                transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
                viewBox="0 0 400 400"
                className="absolute inset-0 h-full w-full pointer-events-none text-zinc-400 dark:text-zinc-600"
                aria-hidden="true"
              >
                <circle
                  cx="200"
                  cy="200"
                  r="192"
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity="0.65"
                  strokeWidth="1.5"
                  strokeDasharray="10 10"
                />
                <circle cx="200" cy="8" r="4.5" fill="currentColor" />
                <circle cx="392" cy="200" r="4" fill="currentColor" />
                <circle cx="64" cy="336" r="4" fill="currentColor" />
              </motion.svg>

              {/* Inner portrait card frame */}
              <div className="relative h-[86%] w-[86%] rounded-full p-[2px] bg-gradient-to-br from-zinc-300 via-zinc-400 to-zinc-200 dark:from-zinc-700 dark:via-zinc-500 dark:to-zinc-800 shadow-2xl shadow-zinc-950/15 dark:shadow-black/60">
                <div className="relative h-full w-full overflow-hidden rounded-full bg-[radial-gradient(circle_at_50%_25%,#ffffff,#e4e4e7_85%)] dark:bg-[radial-gradient(circle_at_50%_25%,#27272a,#09090b_85%)] transition-colors duration-300">
                  <div className="bg-neural-grid absolute inset-0 opacity-60" aria-hidden="true" />

                  <img
                    src={profilePhoto}
                    alt="Faisal Mahmud, AI Engineer Learner"
                    className="relative z-10 h-full w-full object-cover object-top scale-[1.06] translate-y-2 drop-shadow-[0_12px_24px_rgba(9,9,11,0.3)] dark:drop-shadow-[0_12px_24px_rgba(0,0,0,0.7)]"
                  />

                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-16 bg-gradient-to-t from-zinc-200/90 via-zinc-200/35 dark:from-zinc-950/90 dark:via-zinc-950/35 to-transparent"
                    aria-hidden="true"
                  />
                </div>
              </div>

              {/* Floating AI badge top-left */}
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -left-2 sm:-left-5 top-8 sm:top-10 z-30 flex items-center gap-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-zinc-900/95 px-3.5 py-2 shadow-xl shadow-zinc-950/10 dark:shadow-black/40 backdrop-blur-md"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-zinc-950 dark:bg-white text-white dark:text-zinc-950">
                  <Cpu className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="leading-tight">
                  <p className="text-[11px] font-semibold text-zinc-900 dark:text-white">AI &amp; ML</p>
                  <p className="text-[10px] text-zinc-500 dark:text-zinc-400">Learner Focus</p>
                </div>
              </motion.div>

              {/* Floating University badge bottom-right */}
              <motion.div
                animate={{ y: [0, 7, 0] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -right-2 sm:-right-5 bottom-6 sm:bottom-8 z-30 flex items-center gap-2.5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-zinc-900/95 px-3.5 py-2 shadow-xl shadow-zinc-950/10 dark:shadow-black/40 backdrop-blur-md"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-900 dark:bg-zinc-100" aria-hidden="true" />
                <div className="leading-tight">
                  <p className="text-[11px] font-semibold text-zinc-900 dark:text-white">Software Eng.</p>
                  <p className="text-[10px] text-zinc-500 dark:text-zinc-400">DIU Student</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
