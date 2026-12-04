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
          className="relative overflow-hidden rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-10 shadow-xl shadow-zinc-950/5 dark:shadow-black/30 transition-colors duration-300"
        >
          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Direct Contact Methods */}
            <div className="lg:col-span-7 space-y-4">
              <h3 className="text-xl font-bold text-zinc-950 dark:text-white mb-4">
                Direct Contact
              </h3>

              {/* Email Card */}
              <div className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/70 p-4 sm:p-5 transition-all duration-250 hover:border-orange-500/50 hover:bg-white dark:hover:bg-zinc-800/70">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-500 text-white shadow-sm shadow-orange-500/20">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      Email
                    </p>
                    <p className="text-sm sm:text-base font-semibold text-zinc-950 dark:text-white truncate">
                      {PERSONAL_INFO.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleCopy(PERSONAL_INFO.email, 'email')}
                    aria-label="Copy email address"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-orange-600 dark:hover:text-orange-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                  >
                    {copiedField === 'email' ? (
                      <Check className="h-4 w-4 text-orange-500" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-orange-500/20 transition-all duration-200 hover:bg-orange-600 hover:scale-[1.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Email Me</span>
                  </a>
                </div>
              </div>

              {/* Phone Card */}
              <div className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/70 p-4 sm:p-5 transition-all duration-250 hover:border-orange-500/50 hover:bg-white dark:hover:bg-zinc-800/70">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-zinc-950 dark:bg-zinc-800 text-orange-400 border border-zinc-800 dark:border-zinc-700 shadow-sm">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      Phone
                    </p>
                    <p className="text-sm sm:text-base font-semibold text-zinc-950 dark:text-white">
                      {PERSONAL_INFO.phone}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleCopy(PERSONAL_INFO.phone, 'phone')}
                    aria-label="Copy phone number"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-orange-600 dark:hover:text-orange-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="h-4 w-4 text-orange-500" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                  <a
                    href={`tel:${PERSONAL_INFO.phone}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 dark:bg-white px-4 py-2.5 text-sm font-semibold text-white dark:text-zinc-950 shadow-sm transition-transform duration-200 hover:scale-[1.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>Call Now</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Social Profiles */}
            <div className="lg:col-span-5">
              <h3 className="text-xl font-bold text-zinc-950 dark:text-white mb-4">
                Social Profiles
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                {PERSONAL_INFO.socials.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/70 px-4 py-3.5 transition-all duration-250 hover:-translate-y-0.5 hover:border-orange-500/50 hover:bg-white dark:hover:bg-zinc-800/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 group-hover:text-orange-600 dark:group-hover:text-orange-400 group-hover:border-orange-500/40 transition-colors">
                        <SocialIcon id={social.id} className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-zinc-950 dark:text-white">
                          {social.label}
                        </p>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                          {social.handle}
                        </p>
                      </div>
                    </div>
                    <ExternalLink
                      className="h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-orange-500"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
