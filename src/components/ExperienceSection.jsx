import React from 'react';
import { Briefcase, Award, CheckCircle2, Building, Sparkles } from 'lucide-react';
import { INTERNSHIPS, CERTIFICATIONS } from '../data/portfolioData';

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="min-h-screen relative flex flex-col justify-center px-4 sm:px-6 md:px-12 py-24 pointer-events-none"
    >
      <div className="w-full max-w-6xl mx-auto relative z-10 pointer-events-auto">
        
        {/* Section Header */}
        <div className="mb-14 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#FFD84A] border-2 border-[#17130F] shadow-[2px_2px_0px_#17130F] text-[#17130F] text-xs font-mono font-bold mb-3">
            <Briefcase className="w-3.5 h-3.5 text-[#C94D12]" aria-hidden="true" />
            <span className="uppercase tracking-wider text-[11px]">04 // EMPLOYMENT RECORD & CREDENTIALS</span>
          </div>
          <h2
            id="experience-heading"
            className="font-display font-black text-3xl sm:text-5xl text-[#17130F] uppercase tracking-tight mb-3"
          >
            Work History & Credentials
          </h2>
          <p className="font-serif italic text-lg sm:text-xl text-stone-700 max-w-2xl font-bold">
            Verified industry internships and national academic certifications documented in permanent record.
          </p>
        </div>

        {/* Part 1: Completed Industry Internships */}
        <div className="mb-14 text-left">
          <div className="flex items-center gap-2 mb-6 font-mono text-xs font-bold text-[#17130F] uppercase tracking-wider">
            <Building className="w-4 h-4 text-[#F47721]" aria-hidden="true" />
            <span>RECORD OF INDUSTRY INTERNSHIPS</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {INTERNSHIPS.map((internship, idx) => (
              <div
                key={idx}
                className="retro-card p-6 sm:p-8 bg-white relative flex flex-col justify-between"
              >
                {/* Decorative Pin / Tape */}
                <div className="absolute -top-3 right-8 w-16 h-5 bg-[#FFD84A]/80 border border-[#17130F] rotate-2" />

                <div>
                  <div className="flex items-start justify-between gap-3 mb-4 pb-4 border-b-2 border-[#17130F]">
                    <div>
                      <h4 className="font-display font-black text-xl sm:text-2xl text-[#17130F] uppercase">
                        {internship.role}
                      </h4>
                      <div className="font-mono text-sm text-[#C94D12] font-black mt-1">
                        {internship.company}
                      </div>
                    </div>
                    <span className="rubber-stamp-orange text-[9px] py-0.5 bg-[#FFF2DA]">
                      {internship.badge}
                    </span>
                  </div>

                  <ul className="space-y-3 mt-4">
                    {internship.contributions.map((bullet, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-stone-800 font-sans leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Part 2: Verified Academic Certifications */}
        <div className="text-left">
          <div className="flex items-center gap-2 mb-6 font-mono text-xs font-bold text-[#17130F] uppercase tracking-wider">
            <Award className="w-4 h-4 text-[#2857F5]" aria-hidden="true" />
            <span>ACCREDITED NATIONAL CERTIFICATIONS</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CERTIFICATIONS.map((cert, idx) => (
              <div
                key={idx}
                className="retro-card p-6 sm:p-8 bg-white relative"
              >
                <div className="flex items-start justify-between gap-3 mb-4 pb-4 border-b-2 border-[#17130F]">
                  <div>
                    <h4 className="font-display font-black text-lg sm:text-xl text-[#17130F] uppercase">
                      {cert.title}
                    </h4>
                    <div className="font-mono text-xs text-stone-600 font-bold mt-1">
                      {cert.issuer}
                    </div>
                  </div>
                  <span className="rubber-stamp-red text-[9px] py-0.5 bg-[#FFF2DA]">
                    {cert.badge}
                  </span>
                </div>

                <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#FFD84A] text-[#17130F] border border-[#17130F] font-mono text-xs font-bold mb-3 shadow-[2px_2px_0px_#17130F]">
                  <Sparkles className="w-3.5 h-3.5 text-[#C94D12]" aria-hidden="true" />
                  <span>{cert.academicCredits}</span>
                </div>

                <p className="text-stone-700 text-xs sm:text-sm font-sans leading-relaxed mt-2 pt-3 border-t border-stone-200">
                  {cert.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
