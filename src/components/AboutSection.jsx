import React from 'react';
import { User, GraduationCap, ShieldCheck, Cpu, Database, Eye, Sparkles } from 'lucide-react';
import { PERSONAL_INFO, ABOUT_DATA } from '../data/portfolioData';

const PILLAR_ICONS = [
  ShieldCheck,
  Database,
  Cpu,
  Eye,
];

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="min-h-screen relative flex flex-col justify-center px-4 sm:px-6 md:px-12 py-24 pointer-events-none"
    >
      <div className="w-full max-w-6xl mx-auto relative z-10 pointer-events-auto">
        
        {/* Section Header */}
        <div className="mb-12 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#FFD84A] border-2 border-[#17130F] shadow-[2px_2px_0px_#17130F] text-[#17130F] text-xs font-mono font-bold mb-3">
            <User className="w-3.5 h-3.5 text-[#C94D12]" aria-hidden="true" />
            <span className="uppercase tracking-wider text-[11px]">01 // EDITORIAL PROFILE & BACKGROUND</span>
          </div>
          <h2
            id="about-heading"
            className="font-display font-black text-3xl sm:text-5xl text-[#17130F] uppercase tracking-tight mb-3"
          >
            About Me & Research Interests
          </h2>
          <p className="font-serif italic text-lg sm:text-xl text-stone-700 max-w-2xl font-bold">
            "Exploring intelligent systems. Building ideas into reality through continuous experimentation."
          </p>
        </div>

        {/* Narrative & Academic Sticky Notes Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
          
          {/* Left Column: Magazine Editorial Spread (7 cols) */}
          <div className="lg:col-span-7 retro-card p-6 sm:p-9 bg-white relative flex flex-col justify-between text-left">
            
            {/* Corner Tape Effect */}
            <div className="absolute -top-3 left-8 w-20 h-5 bg-[#FFD84A]/80 border border-[#17130F] -rotate-2" />

            <div>
              <div className="flex items-center justify-between pb-4 mb-6 border-b-2 border-[#17130F] font-mono text-xs">
                <span className="font-bold text-[#F47721] tracking-wider uppercase">
                  PERSONAL STATEMENT
                </span>
                <span className="rubber-stamp-orange text-[10px]">
                  VERIFIED CANDIDATE
                </span>
              </div>

              {/* Exact user-specified narrative paragraphs */}
              <div className="space-y-4 text-stone-800 text-base sm:text-lg leading-relaxed font-sans">
                {ABOUT_DATA.narrative.map((paragraph, idx) => (
                  <p key={idx} className={idx === 0 ? "font-medium text-[#17130F]" : ""}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Academic Dossier Sticky Note */}
            <div className="mt-8 pt-6 border-t-2 border-[#17130F] bg-[#FFF8ED] -mx-6 sm:-mx-9 -mb-6 sm:-mb-9 p-6 rounded-b-xl border-b-0">
              <div className="font-mono text-xs font-bold text-[#C94D12] uppercase mb-3 flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-[#F47721]" aria-hidden="true" />
                <span>CONFIRMED ACADEMIC DOSSIER</span>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs text-[#17130F]">
                <div className="p-2.5 rounded bg-white border border-[#17130F] shadow-[2px_2px_0px_#17130F]">
                  <span className="text-stone-500 text-[10px] block uppercase font-bold">DEGREE</span>
                  <span className="font-bold">{PERSONAL_INFO.degree}</span>
                </div>

                <div className="p-2.5 rounded bg-white border border-[#17130F] shadow-[2px_2px_0px_#17130F]">
                  <span className="text-stone-500 text-[10px] block uppercase font-bold">INSTITUTION</span>
                  <span className="font-bold">{PERSONAL_INFO.institution}</span>
                </div>

                <div className="p-2.5 rounded bg-white border border-[#17130F] shadow-[2px_2px_0px_#17130F]">
                  <span className="text-stone-500 text-[10px] block uppercase font-bold">CGPA</span>
                  <span className="font-bold text-[#065F46]">{PERSONAL_INFO.cgpa}</span>
                </div>

                <div className="p-2.5 rounded bg-white border border-[#17130F] shadow-[2px_2px_0px_#17130F]">
                  <span className="text-stone-500 text-[10px] block uppercase font-bold">LOCATION</span>
                  <span className="font-bold">{PERSONAL_INFO.location}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Research Focus Pillars (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-4 text-left">
            <div className="font-mono text-xs font-bold text-[#17130F] uppercase tracking-wider flex items-center gap-1.5 px-1">
              <Sparkles className="w-4 h-4 text-[#F47721]" aria-hidden="true" />
              <span>CORE RESEARCH PILLARS</span>
            </div>

            {ABOUT_DATA.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx] || ShieldCheck;
              const badgeColors = ['bg-[#FFD84A]', 'bg-[#FFF2DA]', 'bg-[#10B981]/20', 'bg-[#F47721]/20'];
              return (
                <div
                  key={idx}
                  className="retro-card p-4 sm:p-5 bg-white relative group"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`p-2 rounded-lg border border-[#17130F] ${badgeColors[idx % badgeColors.length]} shadow-[2px_2px_0px_#17130F]`}>
                      <Icon className="w-4 h-4 text-[#17130F]" aria-hidden="true" />
                    </div>
                    <h3 className="font-display font-black text-sm sm:text-base text-[#17130F] uppercase">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="text-stone-700 text-xs sm:text-sm font-sans leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
