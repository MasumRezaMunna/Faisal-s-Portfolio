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
      {/* Decorative AI geometric rings in hero backdrop */}
      <div
        className="pointer-events-none absolute top-16 right-0 left-0 mx-auto max-w-6xl h-full opacity-50 dark:opacity-40"
        aria-hidden="true"
      >
        <div className="absolute -top-12 right-8 h-64 w-64 rounded-full border border-blue-500/20 dark:border-cyan-400/15" />
        <div className="absolute bottom-8 left-4 h-44 w-44 rounded-full border border-purple-500/20" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-blue-500/25 dark:border-cyan-400/30 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-cyan-500/10 dark:from-blue-500/15 dark:via-purple-500/15 dark:to-cyan-500/15 px-4 py-1.5 text-xs sm:text-sm font-medium text-blue-700 dark:text-cyan-200 backdrop-blur-md mb-6"
            >
              <Sparkles className="h-3.5 w-3.5 text-blue-600 dark:text-cyan-300" aria-hidden="true" />
              <span>{PERSONAL_INFO.title}</span>
              <span className="text-slate-400 dark:text-slate-500" aria-hidden="true">·</span>
              <span className="text-purple-700 dark:text-purple-200">{PERSONAL_INFO.department}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-slate-900 dark:text-white leading-[1.12]"
            >
              Hello, I&apos;m{' '}
              <span className="animate-gradient-x bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 dark:from-cyan-300 dark:via-blue-400 dark:via-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
                {PERSONAL_INFO.name}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mt-4 text-xl sm:text-2xl lg:text-[1.65rem] font-display font-semibold text-blue-800 dark:text-blue-100/95"
            >
              {PERSONAL_INFO.heroSubtitle}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="mt-5 max-w-2xl mx-auto lg:mx-0 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed"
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
                className="group relative inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-lg shadow-blue-600/25 dark:shadow-blue-600/30 transition-all duration-300 hover:scale-[1.02] hover:shadow-cyan-500/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <Mail className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden="true" />
                <span>Get In Touch</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" aria-hidden="true" />
              </a>

              <a
                href={PERSONAL_INFO.socials[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-2xl border border-slate-300/90 dark:border-white/15 bg-white/85 dark:bg-white/[0.06] px-7 py-3.5 text-sm sm:text-base font-semibold text-slate-800 dark:text-white shadow-sm dark:shadow-none backdrop-blur-md transition-all duration-300 hover:border-blue-500/50 dark:hover:border-cyan-400/50 hover:bg-white dark:hover:bg-white/[0.1] hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <SocialIcon id="github" className="h-4 w-4 text-blue-600 dark:text-cyan-300" />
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
              <span className="text-xs font-mono uppercase tracking-widest text-slate-500 dark:text-slate-400 mr-1">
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
                  className="group flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/90 dark:border-white/10 bg-white/85 dark:bg-white/[0.04] text-slate-600 dark:text-slate-300 shadow-sm dark:shadow-none transition-all duration-250 hover:-translate-y-0.5 hover:border-blue-400 dark:hover:border-cyan-400/50 hover:bg-gradient-to-br hover:from-blue-500/10 hover:to-purple-500/10 dark:hover:from-blue-500/20 dark:hover:to-purple-500/20 hover:text-blue-700 dark:hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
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
              {/* Outer multi-color ambient aura */}
              <div
                className="animate-pulse-ring absolute -inset-4 rounded-full bg-gradient-to-tr from-blue-500/25 via-purple-500/20 to-cyan-400/25 dark:from-blue-600/35 dark:via-purple-600/30 dark:to-cyan-400/35 blur-2xl"
                aria-hidden="true"
              />

              {/* Rotating dashed orbital neural ring */}
              <motion.svg
                animate={{ rotate: 360 }}
                transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
                viewBox="0 0 400 400"
                className="absolute inset-0 h-full w-full pointer-events-none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="hero-orbit-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.85" />
                    <stop offset="50%" stopColor="#8B5CF6" stopOpacity="0.65" />
                    <stop offset="100%" stopColor="#EC4899" stopOpacity="0.85" />
                  </linearGradient>
                </defs>
                <circle
                  cx="200"
                  cy="200"
                  r="192"
                  fill="none"
                  stroke="url(#hero-orbit-grad)"
                  strokeWidth="1.5"
                  strokeDasharray="10 10"
                />
                <circle cx="200" cy="8" r="4.5" fill="#22D3EE" />
                <circle cx="392" cy="200" r="4" fill="#EC4899" />
                <circle cx="64" cy="336" r="4" fill="#60A5FA" />
              </motion.svg>

              {/* Inner portrait card frame */}
              <div className="relative h-[86%] w-[86%] rounded-full p-[3px] bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 shadow-2xl shadow-blue-900/20 dark:shadow-blue-900/50">
                <div className="relative h-full w-full overflow-hidden rounded-full bg-[radial-gradient(circle_at_50%_25%,rgba(59,130,246,0.22),rgba(139,92,246,0.16)_50%,#e2e8f0_95%)] dark:bg-[radial-gradient(circle_at_50%_25%,rgba(56,189,248,0.32),rgba(99,102,241,0.22)_45%,#091126_85%)] transition-colors duration-300">
                  {/* Subtle inner neural pattern */}
                  <div className="bg-neural-grid absolute inset-0 opacity-60" aria-hidden="true" />

                  <img
                    src={profilePhoto}
                    alt="Faisal Mahmud, AI Engineer Learner"
                    className="relative z-10 h-full w-full object-cover object-top scale-[1.06] translate-y-2 drop-shadow-[0_12px_24px_rgba(15,23,42,0.3)] dark:drop-shadow-[0_12px_24px_rgba(6,11,25,0.6)]"
                  />

                  {/* Soft bottom vignette for seamless suit blend */}
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-16 bg-gradient-to-t from-slate-200/90 via-slate-200/35 dark:from-[#060B19]/90 dark:via-[#060B19]/35 to-transparent"
                    aria-hidden="true"
                  />
                </div>
              </div>

              {/* Floating AI badge top-left */}
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -left-2 sm:-left-5 top-8 sm:top-10 z-30 flex items-center gap-2 rounded-2xl border border-slate-200/90 dark:border-white/15 bg-white/95 dark:bg-[#0B142E]/90 px-3.5 py-2 shadow-xl shadow-slate-900/10 dark:shadow-black/30 backdrop-blur-md"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 text-white">
                  <Cpu className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="leading-tight">
                  <p className="text-[11px] font-semibold text-slate-900 dark:text-white">AI &amp; ML</p>
                  <p className="text-[10px] text-blue-600 dark:text-cyan-300">Learner Focus</p>
                </div>
              </motion.div>

              {/* Floating University badge bottom-right */}
              <motion.div
                animate={{ y: [0, 7, 0] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -right-2 sm:-right-5 bottom-6 sm:bottom-8 z-30 flex items-center gap-2.5 rounded-2xl border border-purple-200 dark:border-purple-400/25 bg-white/95 dark:bg-[#0B142E]/90 px-3.5 py-2 shadow-xl shadow-slate-900/10 dark:shadow-black/30 backdrop-blur-md"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-pink-500 to-orange-400" aria-hidden="true" />
                <div className="leading-tight">
                  <p className="text-[11px] font-semibold text-slate-900 dark:text-white">Software Eng.</p>
                  <p className="text-[10px] text-purple-600 dark:text-purple-200/90">DIU Student</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
