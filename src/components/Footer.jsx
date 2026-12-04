import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';
import { SocialIcon } from './icons/TechIcons';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const handleShortcut = (e, href) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-slate-200/80 dark:border-white/10 bg-white/80 dark:bg-[#050914] py-12 text-slate-600 dark:text-slate-300 backdrop-blur-md transition-colors duration-300">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 via-purple-600 to-cyan-400 p-[1.5px]">
                <span className="flex h-full w-full items-center justify-center rounded-[10px] bg-white dark:bg-[#070E22] font-display text-xs font-bold text-slate-900 dark:text-white transition-colors">
                  {PERSONAL_INFO.initials}
                </span>
              </span>
              <div>
                <p className="font-display text-base font-bold text-slate-900 dark:text-white">
                  {PERSONAL_INFO.name}
                </p>
                <p className="text-xs text-blue-600 dark:text-cyan-300/90">
                  {PERSONAL_INFO.title}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation Shortcuts */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={(e) => handleShortcut(e, link.href)}
                    className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social Links */}
          <div className="flex items-center gap-2.5">
            {PERSONAL_INFO.socials.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${social.label} profile`}
                title={social.label}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.04] text-slate-600 dark:text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400 dark:hover:border-cyan-400/50 hover:text-blue-700 dark:hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <SocialIcon id={social.id} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-8 border-t border-slate-200/80 dark:border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>
            &copy; {CURRENT_YEAR} {PERSONAL_INFO.name}. All rights reserved.
          </p>
          <p>
            {PERSONAL_INFO.department} &middot; {PERSONAL_INFO.university}
          </p>
        </div>
      </div>
    </footer>
  );
}
