import React, { useState } from 'react';
import { Code, Cpu, Network, Globe, Wrench } from 'lucide-react';
import { TECHNICAL_SKILLS } from '../data/portfolioData';
import { soundEngine } from '../utils/audio';

export default function SkillsSection() {
  const [activeTab, setActiveTab] = useState('all');

  const tabs = [
    { id: 'all', label: 'ALL SPECIFICATIONS' },
    { id: 'programming', label: 'PROGRAMMING' },
    { id: 'aiDataScience', label: 'AI & DATA SCIENCE' },
    { id: 'webDev', label: 'WEB DEVELOPMENT' },
    { id: 'toolsPlatforms', label: 'TOOLS & PLATFORMS' },
  ];

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="min-h-screen relative flex flex-col justify-center px-4 sm:px-6 md:px-12 py-24 pointer-events-none"
    >
      <div className="w-full max-w-6xl mx-auto relative z-10 pointer-events-auto">
        
        {/* Section Header */}
        <div className="mb-12 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#FFD84A] border-2 border-[#17130F] shadow-[2px_2px_0px_#17130F] text-[#17130F] text-xs font-mono font-bold mb-3">
            <Network className="w-3.5 h-3.5 text-[#C94D12]" aria-hidden="true" />
            <span className="uppercase tracking-wider text-[11px]">03 // TECHNICAL EQUIPMENT CATALOGUE</span>
          </div>
          <h2
            id="skills-heading"
            className="font-display font-black text-3xl sm:text-5xl text-[#17130F] uppercase tracking-tight mb-3"
          >
            Technical Skill Inventory
          </h2>
          <p className="font-serif italic text-lg sm:text-xl text-stone-700 max-w-2xl font-bold">
            Curated developer toolchain and research competencies across programming, AI systems, and modern web frameworks.
          </p>
        </div>

        {/* Retro Category Tabs */}
        <div className="flex flex-wrap gap-2.5 mb-10">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  soundEngine.playClick();
                  setActiveTab(tab.id);
                }}
                className={`px-4 py-2 rounded-lg font-mono text-xs tracking-wider transition-all border-2 border-[#17130F] cursor-pointer focus-visible:ring-2 focus-visible:ring-[#F47721] focus-visible:outline-none ${
                  isActive
                    ? 'bg-[#F47721] text-white font-black shadow-[4px_4px_0px_#17130F] -translate-y-0.5'
                    : 'bg-white text-[#17130F] font-bold shadow-[2px_2px_0px_#17130F] hover:bg-[#FFD84A]'
                }`}
                aria-pressed={isActive}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Dynamic Catalogue Sections */}
        <div className="space-y-10 text-left">
          
          {/* Programming Category */}
          {(activeTab === 'all' || activeTab === 'programming') && (
            <div className="retro-card p-6 sm:p-8 bg-white">
              <div className="flex items-center justify-between pb-3 mb-5 border-b-2 border-[#17130F]">
                <h3 className="flex items-center gap-2.5 font-display text-lg sm:text-xl font-black text-[#17130F] uppercase">
                  <div className="p-2 rounded bg-[#FFD84A] border border-[#17130F] shadow-[1px_1px_0px_#17130F]">
                    <Code className="w-4 h-4 text-[#17130F]" aria-hidden="true" />
                  </div>
                  <span>PROGRAMMING LANGUAGES</span>
                </h3>
                <span className="font-mono text-xs text-stone-500 font-bold hidden sm:inline">SECTION 01</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {TECHNICAL_SKILLS.programming.map((skill, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-[#FFF8ED] border-2 border-[#17130F] shadow-[3px_3px_0px_#17130F] hover:-translate-y-1 transition-transform group"
                  >
                    <div className="flex justify-between items-start gap-2 mb-2">
                      <h4 className="font-display text-base font-black text-[#17130F] uppercase group-hover:text-[#F47721] transition-colors">
                        {skill.name}
                      </h4>
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#FFD84A] text-[#17130F] border border-[#17130F] shrink-0">
                        {skill.tier}
                      </span>
                    </div>
                    <p className="text-xs text-stone-700 font-sans leading-relaxed">
                      {skill.focus}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* AI & Data Science Category */}
          {(activeTab === 'all' || activeTab === 'aiDataScience') && (
            <div className="retro-card p-6 sm:p-8 bg-white">
              <div className="flex items-center justify-between pb-3 mb-5 border-b-2 border-[#17130F]">
                <h3 className="flex items-center gap-2.5 font-display text-lg sm:text-xl font-black text-[#17130F] uppercase">
                  <div className="p-2 rounded bg-[#F47721] border border-[#17130F] shadow-[1px_1px_0px_#17130F] text-white">
                    <Cpu className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <span>AI & DATA SCIENCE RESEARCH</span>
                </h3>
                <span className="font-mono text-xs text-stone-500 font-bold hidden sm:inline">SECTION 02</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {TECHNICAL_SKILLS.aiDataScience.map((skill, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-[#FFF8ED] border-2 border-[#17130F] shadow-[3px_3px_0px_#17130F] hover:-translate-y-1 transition-transform group"
                  >
                    <div className="flex justify-between items-start gap-2 mb-2">
                      <h4 className="font-display text-base font-black text-[#17130F] uppercase group-hover:text-[#F47721] transition-colors">
                        {skill.name}
                      </h4>
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#F47721] text-white border border-[#17130F] shrink-0">
                        {skill.tier}
                      </span>
                    </div>
                    <p className="text-xs text-stone-700 font-sans leading-relaxed">
                      {skill.focus}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Web Development Category */}
          {(activeTab === 'all' || activeTab === 'webDev') && (
            <div className="retro-card p-6 sm:p-8 bg-white">
              <div className="flex items-center justify-between pb-3 mb-5 border-b-2 border-[#17130F]">
                <h3 className="flex items-center gap-2.5 font-display text-lg sm:text-xl font-black text-[#17130F] uppercase">
                  <div className="p-2 rounded bg-[#2857F5] border border-[#17130F] shadow-[1px_1px_0px_#17130F] text-white">
                    <Globe className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <span>WEB DEVELOPMENT & CREATIVE WEB</span>
                </h3>
                <span className="font-mono text-xs text-stone-500 font-bold hidden sm:inline">SECTION 03</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {TECHNICAL_SKILLS.webDev.map((skill, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-[#FFF8ED] border-2 border-[#17130F] shadow-[3px_3px_0px_#17130F] hover:-translate-y-1 transition-transform group"
                  >
                    <div className="flex justify-between items-start gap-2 mb-2">
                      <h4 className="font-display text-base font-black text-[#17130F] uppercase group-hover:text-[#2857F5] transition-colors">
                        {skill.name}
                      </h4>
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#2857F5] text-white border border-[#17130F] shrink-0">
                        {skill.tier}
                      </span>
                    </div>
                    <p className="text-xs text-stone-700 font-sans leading-relaxed">
                      {skill.focus}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tools and Platforms Category */}
          {(activeTab === 'all' || activeTab === 'toolsPlatforms') && (
            <div className="retro-card p-6 sm:p-8 bg-white">
              <div className="flex items-center justify-between pb-3 mb-5 border-b-2 border-[#17130F]">
                <h3 className="flex items-center gap-2.5 font-display text-lg sm:text-xl font-black text-[#17130F] uppercase">
                  <div className="p-2 rounded bg-[#10B981] border border-[#17130F] shadow-[1px_1px_0px_#17130F] text-[#17130F]">
                    <Wrench className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <span>TOOLS, PLATFORMS & ANALYTICS</span>
                </h3>
                <span className="font-mono text-xs text-stone-500 font-bold hidden sm:inline">SECTION 04</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {TECHNICAL_SKILLS.toolsPlatforms.map((skill, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-[#FFF8ED] border-2 border-[#17130F] shadow-[3px_3px_0px_#17130F] hover:-translate-y-1 transition-transform group"
                  >
                    <div className="flex justify-between items-start gap-2 mb-2">
                      <h4 className="font-display text-base font-black text-[#17130F] uppercase group-hover:text-[#10B981] transition-colors">
                        {skill.name}
                      </h4>
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-white text-[#17130F] border border-[#17130F] shrink-0">
                        {skill.tier}
                      </span>
                    </div>
                    <p className="text-xs text-stone-700 font-sans leading-relaxed">
                      {skill.focus}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
