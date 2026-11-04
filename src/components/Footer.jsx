import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { soundEngine } from '../utils/audio';

function LinkedinIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GithubIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}

export default function Footer({ onBackToTop }) {
  const currentYear = 2026;

  return (
    <footer
      role="contentinfo"
      aria-label="Site Footer"
      className="relative z-10 border-t-3 border-[#17130F] bg-[#FFF8ED] py-12 px-4 sm:px-8 font-mono text-xs text-[#17130F]"
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        
        {/* Left Column: Identity & Degree Statement */}
        <div className="space-y-1">
          <div className="text-[#17130F] font-display font-black tracking-tight text-lg uppercase flex items-center justify-center md:justify-start gap-2">
            <span>{PERSONAL_INFO.name}</span>
            <span className="rubber-stamp-orange text-[9px] py-0.5">
              VOL. {currentYear}
            </span>
          </div>
          <div className="text-stone-700 text-xs font-sans font-bold">
            {PERSONAL_INFO.title} • <span>{PERSONAL_INFO.institution}</span>
          </div>
          <div className="text-stone-500 text-[11px] font-mono">
            © {currentYear} • Retro Creative Developer Portfolio • All Rights Reserved.
          </div>
        </div>

        {/* Center: Social & Communication Channels */}
        <div className="flex flex-wrap items-center justify-center gap-3 text-xs">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="retro-button flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white text-[#17130F] hover:bg-[#FFD84A] transition-all focus-visible:ring-2 focus-visible:ring-[#17130F] focus-visible:outline-none font-bold"
            aria-label="GitHub Profile (opens in new tab)"
          >
            <GithubIcon />
            <span>GitHub</span>
          </a>

          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="retro-button flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white text-[#17130F] hover:bg-[#2857F5] hover:text-white transition-all focus-visible:ring-2 focus-visible:ring-[#17130F] focus-visible:outline-none font-bold"
            aria-label="LinkedIn Profile (opens in new tab)"
          >
            <LinkedinIcon />
            <span>LinkedIn</span>
          </a>

          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="retro-button flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white text-[#17130F] hover:bg-[#F47721] hover:text-white transition-all focus-visible:ring-2 focus-visible:ring-[#17130F] focus-visible:outline-none font-bold"
            aria-label="Send direct email"
          >
            <Mail className="w-3.5 h-3.5 text-[#C94D12]" aria-hidden="true" />
            <span>Email</span>
          </a>
        </div>

        {/* Right: Return to Top Action Button */}
        <div>
          <button
            onClick={() => {
              soundEngine.playWarp();
              onBackToTop();
            }}
            className="retro-button inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#F47721] text-white hover:bg-[#C94D12] transition-all cursor-pointer font-display text-xs font-black uppercase tracking-wider group focus-visible:ring-2 focus-visible:ring-[#17130F] focus-visible:outline-none"
            aria-label="Return to top of page"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" aria-hidden="true" />
          </button>
        </div>

      </div>
    </footer>
  );
}
