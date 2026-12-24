import React from 'react';

interface IconProps {
  className?: string;
}

export function GitHubMark({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

export function LinkedInMark({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export function SkillGlyph({ id, className = 'w-5 h-5' }: { id: string; className?: string }) {
  switch (id) {
    case 'python':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={className} aria-hidden="true">
          <path d="M12 3c-3.5 0-4 .9-4 3.2V8h4v1H6.8C4.4 9 3 10.6 3 13.5S4.4 18 6.8 18H8v-2.2c0-1.8 1.4-3.3 3.2-3.3h3.6c1.6 0 2.9-1.3 2.9-2.9V6.2C17.7 3.9 15.5 3 12 3Z" />
          <path d="M12 21c3.5 0 4-.9 4-3.2V16h-4v-1h5.2c2.4 0 3.8-1.6 3.8-4.5S19.6 6 17.2 6H16v2.2c0 1.8-1.4 3.3-3.2 3.3H9.2c-1.6 0-2.9 1.3-2.9 2.9v3.4C6.3 20.1 8.5 21 12 21Z" />
          <circle cx="10" cy="6" r="0.8" fill="currentColor" />
          <circle cx="14" cy="18" r="0.8" fill="currentColor" />
        </svg>
      );
    case 'cpp':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={className} aria-hidden="true">
          <path d="M10.5 8.5a4.5 4.5 0 1 0 0 7" strokeLinecap="round" />
          <path d="M14.5 10.5v3M13 12h3M19.5 10.5v3M18 12h3" strokeLinecap="round" />
          <rect x="2.5" y="3.5" width="19" height="17" rx="3" strokeOpacity="0.4" />
        </svg>
      );
    case 'html':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={className} aria-hidden="true">
          <path d="M4 3h16l-1.5 15.2L12 21l-6.5-2.8L4 3Z" />
          <path d="M16 7.5H8l.4 4.2h7.2l-.4 4.1-3.2.9-3.2-.9-.2-2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'css':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={className} aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="2.5" />
          <path d="M3 9h18M9 9v11" />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={className} aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
          <path d="M10.5 10.5v5.2a1.8 1.8 0 0 1-3.2 1.1" strokeLinecap="round" />
          <path d="M17.2 11.2c-.5-.6-1.8-.8-2.5-.2-.7.6-.5 1.8.6 2.2l1.2.5c1.1.4 1.3 1.7.5 2.4-.8.7-2.2.5-2.9-.3" strokeLinecap="round" />
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={className} aria-hidden="true">
          <circle cx="6" cy="6" r="2.2" />
          <circle cx="18" cy="8" r="2.2" />
          <circle cx="6" cy="18" r="2.2" />
          <path d="M6 8.2v7.6M8.2 6h4.3a3.5 3.5 0 0 1 3.5 3.5v.3" strokeLinecap="round" />
        </svg>
      );
    case 'github':
      return <GitHubMark className={className} />;
    case 'vscode':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={className} aria-hidden="true">
          <path d="M16.5 3.5 20.5 5.5v13l-4 2-9.5-9.2 9.5-7.8Z" strokeLinejoin="round" />
          <path d="M16.5 3.5v17M7 11.3l-3.5-2.8v7l3.5-2.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={className} aria-hidden="true">
          <path d="m8 9-4 3 4 3M16 9l4 3-4 3M13.5 6l-3 12" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}
