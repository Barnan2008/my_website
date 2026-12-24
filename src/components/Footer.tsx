import React from 'react';
import { Mail } from 'lucide-react';
import { GitHubMark, LinkedInMark } from './BrandIcons';
import type { PortfolioData } from '../data/portfolioData';

interface FooterProps {
  profile: PortfolioData['profile'];
  onOpenCustomizer?: () => void;
}

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export function Footer({ profile, onOpenCustomizer }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-[#04060A] py-14">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <a
              href="#home"
              className="font-display text-lg font-bold tracking-tight text-slate-50 hover:text-blue-400 transition-colors"
            >
              {profile.name}
            </a>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-400">
              Designed with curiosity. Built with code.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-400"
          >
            {QUICK_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-slate-100 transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.08] hover:border-blue-400/40 text-slate-300 hover:text-white hover:-translate-y-0.5 transition-all duration-150"
            >
              <GitHubMark className="w-4 h-4" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.08] hover:border-blue-400/40 text-slate-300 hover:text-white hover:-translate-y-0.5 transition-all duration-150"
            >
              <LinkedInMark className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Send email"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.08] hover:border-blue-400/40 text-slate-300 hover:text-white hover:-translate-y-0.5 transition-all duration-150"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="pt-6 border-t border-white/[0.05] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 text-xs text-slate-500">
          <p className="tabular-nums">
            &copy; {currentYear} {profile.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>B.Tech Information Technology · VIT Vellore</span>
            {onOpenCustomizer && (
              <>
                <span aria-hidden="true" className="text-slate-700">
                  ·
                </span>
                <button
                  type="button"
                  onClick={onOpenCustomizer}
                  className="text-slate-400 hover:text-blue-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded"
                >
                  Customize &amp; Backup
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
