import { BrainCircuit, Layers, Sparkles } from 'lucide-react';

/**
 * Clean monochrome SVG icons for Faisal's listed technologies and social platforms.
 */
export function TechIcon({ id, className = 'w-7 h-7' }) {
  switch (id) {
    case 'python':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M15.88 3C11.16 3 11.46 5.05 11.46 5.05l.01 2.13h4.5v.64H9.67S6.6 7.47 6.6 12.23c0 4.77 2.68 4.6 2.68 4.6h1.6v-2.21s-.09-2.68 2.64-2.68h4.53s2.55.04 2.55-2.47V5.48S21 3 15.88 3Zm-2.51 1.43a.82.82 0 1 1 0 1.64.82.82 0 0 1 0-1.64Z"
            fill="currentColor"
          />
          <path
            d="M16.12 29c4.72 0 4.42-2.05 4.42-2.05l-.01-2.13h-4.5v-.64h6.3s3.07.35 3.07-4.41c0-4.77-2.68-4.6-2.68-4.6h-1.6v2.21s.09 2.68-2.64 2.68h-4.53s-2.55-.04-2.55 2.47v3.99S11 29 16.12 29Zm2.51-1.43a.82.82 0 1 1 0-1.64.82.82 0 0 1 0 1.64Z"
            fill="currentColor"
            fillOpacity="0.6"
          />
        </svg>
      );

    case 'sql':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <ellipse cx="16" cy="8" rx="10" ry="3.5" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.8" />
          <path d="M6 8v8c0 1.93 4.48 3.5 10 3.5s10-1.57 10-3.5V8" stroke="currentColor" strokeWidth="1.8" />
          <path d="M6 16v8c0 1.93 4.48 3.5 10 3.5s10-1.57 10-3.5v-8" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1.8" />
        </svg>
      );

    case 'numpy':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M16 3 27 9.2v13.6L16 29 5 22.8V9.2L16 3Z" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.8" />
          <path d="M16 3v13m0 0 11-6.8M16 16 5 9.2M16 16v13" stroke="currentColor" strokeWidth="1.4" strokeOpacity="0.55" />
          <path d="M11 21V11l4.5 6.5V11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'pandas':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="8" y="5" width="3.5" height="10" rx="1.2" fill="currentColor" />
          <rect x="8" y="18" width="3.5" height="9" rx="1.2" fill="currentColor" fillOpacity="0.55" />
          <rect x="14.2" y="9" width="3.5" height="18" rx="1.2" fill="currentColor" fillOpacity="0.85" />
          <rect x="20.5" y="5" width="3.5" height="9" rx="1.2" fill="currentColor" fillOpacity="0.55" />
          <rect x="20.5" y="17" width="3.5" height="10" rx="1.2" fill="currentColor" />
        </svg>
      );

    case 'matplotlib':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="11" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1.7" />
          <path d="M16 16V5a11 11 0 0 1 9.53 5.5L16 16Z" fill="currentColor" fillOpacity="0.75" />
          <path d="M16 16l9.53-5.5A11 11 0 0 1 21.5 25.5L16 16Z" fill="currentColor" fillOpacity="0.4" />
          <path d="M16 16 8.2 23.8" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
          <circle cx="16" cy="16" r="2.2" fill="currentColor" />
        </svg>
      );

    case 'seaborn':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M4 22c3-8 6-13 10-13s5 10 9 10c2.5 0 4-3 5-6"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M4 24c4-4 7-7 11-7s6 6 13 4"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeOpacity="0.55"
          />
          <circle cx="14" cy="9" r="2.2" fill="currentColor" />
          <circle cx="23" cy="19" r="2.2" fill="currentColor" fillOpacity="0.7" />
        </svg>
      );

    case 'machine-learning':
      return <BrainCircuit className={className} aria-hidden="true" />;

    case 'scikit-learn':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="12.5" cy="17" r="7.5" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="20.5" cy="14" r="6.5" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeOpacity="0.75" strokeWidth="1.8" />
          <circle cx="16" cy="15.5" r="2" fill="currentColor" />
        </svg>
      );

    case 'deep-learning':
      return <Layers className={className} aria-hidden="true" />;

    case 'tensorflow':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M16 4 6 9.8v5.5l6.5-3.8v14.8L16 28.4V4Z" fill="currentColor" />
          <path d="M16 4l10 5.8v5.5l-6.5-3.8v4.2l3.8 2.2v4.8l-3.8-2.2v5.8L16 28.4V4Z" fill="currentColor" fillOpacity="0.6" />
        </svg>
      );

    case 'keras':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="4" width="24" height="24" rx="5" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.8" />
          <path d="M11 9v14M11 16l9.5-7M14.5 13.5 21 23" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    default:
      return <Sparkles className={className} aria-hidden="true" />;
  }
}

export function SocialIcon({ id, className = 'w-5 h-5' }) {
  switch (id) {
    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
        </svg>
      );

    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
        </svg>
      );

    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12Z" />
        </svg>
      );

    case 'x':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
        </svg>
      );

    default:
      return null;
  }
}
