import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, ExternalLink, Mail, Phone } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { SocialIcon } from './icons/TechIcons';
import SectionHeading from './SectionHeading';

export default function Contact() {
  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = async (value, field) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts; direct mailto/tel links remain primary.
    }
  };

  return (
    <section id="contact" className="relative scroll-mt-20 py-20 sm:py-24 lg:py-28 overflow-hidden">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Reach Out"
          title="Let's Connect"
          subtitle="Have an interesting idea, collaboration opportunity, or just want to talk about AI and technology? Feel free to reach out!"
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl p-[1.5px] bg-gradient-to-r from-blue-500 via-purple-500 via-pink-500 to-cyan-400 shadow-xl shadow-slate-900/5 dark:shadow-2xl dark:shadow-blue-950/50"
        >
          <div className="relative overflow-hidden rounded-[22px] bg-white/95 dark:bg-[#0A1229]/95 p-6 sm:p-10 backdrop-blur-xl transition-colors duration-300">
            <div
              className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-56 w-96 rounded-full bg-blue-400/15 dark:bg-blue-500/15 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Direct Contact Methods */}
              <div className="lg:col-span-7 space-y-4">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                  Direct Contact
                </h3>

                {/* Email Card */}
                <div className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-slate-200/90 dark:border-white/10 bg-slate-50/90 dark:bg-white/[0.04] p-4 sm:p-5 transition-all duration-250 hover:border-blue-400 dark:hover:border-cyan-400/40 hover:bg-white dark:hover:bg-white/[0.07]">
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 text-white shadow-md shadow-blue-500/25">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Email
                      </p>
                      <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white truncate">
                        {PERSONAL_INFO.email}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleCopy(PERSONAL_INFO.email, 'email')}
                      aria-label="Copy email address"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 hover:text-slate-900 dark:hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                    >
                      {copiedField === 'email' ? (
                        <Check className="h-4 w-4 text-emerald-500 dark:text-emerald-400" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-600/25 transition-transform duration-200 hover:scale-[1.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Email Me</span>
                    </a>
                  </div>
                </div>

                {/* Phone Card */}
                <div className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-slate-200/90 dark:border-white/10 bg-slate-50/90 dark:bg-white/[0.04] p-4 sm:p-5 transition-all duration-250 hover:border-purple-400 dark:hover:border-purple-400/40 hover:bg-white dark:hover:bg-white/[0.07]">
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 text-white shadow-md shadow-purple-500/25">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Phone
                      </p>
                      <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white">
                        {PERSONAL_INFO.phone}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleCopy(PERSONAL_INFO.phone, 'phone')}
                      aria-label="Copy phone number"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 hover:text-slate-900 dark:hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                    >
                      {copiedField === 'phone' ? (
                        <Check className="h-4 w-4 text-emerald-500 dark:text-emerald-400" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                    <a
                      href={`tel:${PERSONAL_INFO.phone}`}
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-purple-600/25 transition-transform duration-200 hover:scale-[1.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      <span>Call Now</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Social Profiles */}
              <div className="lg:col-span-5">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                  Social Profiles
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                  {PERSONAL_INFO.socials.map((social) => (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between rounded-2xl border border-slate-200/90 dark:border-white/10 bg-slate-50/90 dark:bg-white/[0.04] px-4 py-3.5 transition-all duration-250 hover:-translate-y-0.5 hover:border-blue-400 dark:hover:border-cyan-400/45 hover:bg-white dark:hover:bg-white/[0.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#060B19] text-blue-600 dark:text-cyan-300 group-hover:text-blue-700 dark:group-hover:text-white group-hover:border-blue-400/50 dark:group-hover:border-cyan-400/40 transition-colors">
                          <SocialIcon id={social.id} className="h-5 w-5" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-slate-900 dark:text-white">
                            {social.label}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                            {social.handle}
                          </p>
                        </div>
                      </div>
                      <ExternalLink
                        className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-blue-600 dark:group-hover:text-cyan-300"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
