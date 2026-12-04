import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';
import { SocialIcon } from './icons/TechIcons';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const handleShortcut = (e, href) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/90 py-12 text-zinc-600 dark:text-zinc-400 backdrop-blur-md transition-colors duration-300">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-950 dark:bg-white font-display text-xs font-bold text-white dark:text-zinc-950 transition-colors">
                {PERSONAL_INFO.initials}
              </span>
              <div>
                <p className="font-display text-base font-bold text-zinc-950 dark:text-white">
                  {PERSONAL_INFO.name}
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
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
                    className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 rounded"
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
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-400 dark:hover:border-zinc-600 hover:text-zinc-950 dark:hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400"
              >
                <SocialIcon id={social.id} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-8 border-t border-zinc-200 dark:border-zinc-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-500">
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
