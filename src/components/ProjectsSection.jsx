import React from 'react';
import { Shield, Database, Leaf, Eye, ArrowUpRight, Cpu, Users, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/portfolioData';
import { soundEngine } from '../utils/audio';

// 1. PromptShield AI: Cyber-Security Retro Cover (Privacy Shield, Redactions, Warning Stamps)
function PromptShieldCover() {
  return (
    <div className="relative w-full h-full bg-[#FFF8ED] p-5 flex flex-col justify-between border-b-2 border-[#17130F] overflow-hidden select-none">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#17130F_1px,transparent_1px)] bg-[size:14px_14px] opacity-10" />

      {/* Top Warning Banner */}
      <div className="relative z-10 flex items-center justify-between border-b-2 border-[#17130F] pb-2 font-mono text-[10px]">
        <span className="bg-[#E83232] text-white px-2 py-0.5 font-bold uppercase rounded-sm flex items-center gap-1 shadow-[1px_1px_0px_#17130F]">
          <AlertTriangle className="w-3 h-3" aria-hidden="true" />
          SECURITY LEVEL: RESTRICTED
        </span>
        <span className="font-bold text-[#17130F]">PROMPT FIREWALL v2.4</span>
      </div>

      {/* Center Shield & Redaction Graphic */}
      <div className="relative z-10 my-3 flex items-center justify-between gap-4">
        {/* Redacted Prompt Visual */}
        <div className="flex-1 space-y-1.5 font-mono text-xs bg-white p-3 rounded border-2 border-[#17130F] shadow-[2px_2px_0px_#17130F]">
          <div className="text-[10px] text-stone-500 font-bold uppercase">PROMPT INSPECTION STREAM:</div>
          <div className="text-stone-800 text-[11px] font-bold">
            USER_QUERY: "Analyze database credentials for <span className="bg-[#17130F] text-[#17130F] px-1 selection:bg-none">████████</span>"
          </div>
          <div className="flex items-center gap-1.5 text-[10px] text-[#065F46] font-bold">
            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>PII REDACTED • TOKEN MAPPED</span>
          </div>
        </div>

        {/* Shield Icon Badge */}
        <div className="w-16 h-16 rounded-xl bg-[#2857F5] border-2 border-[#17130F] shadow-[3px_3px_0px_#17130F] flex items-center justify-center shrink-0 -rotate-3 group-hover:rotate-0 transition-transform">
          <Shield className="w-9 h-9 text-white" aria-hidden="true" />
        </div>
      </div>

      {/* Bottom Telemetry Stamp Strip */}
      <div className="relative z-10 flex items-center justify-between pt-2 border-t-2 border-[#17130F] font-mono text-[10px]">
        <span className="rubber-stamp-red text-[9px] py-0.5">
          ★ INJECTION BLOCKED ★
        </span>
        <span className="font-bold text-[#2857F5]">
          LATENCY: 12ms // VERIFIED
        </span>
      </div>
    </div>
  );
}

// 2. THERMO-BLOOM AI: Science-Magazine Cover (Thermal Flow, Microalgae, Cooling Priority)
function ThermoBloomCover() {
  return (
    <div className="relative w-full h-full bg-[#F0FDF4] p-5 flex flex-col justify-between border-b-2 border-[#17130F] overflow-hidden select-none">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(16,185,129,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(16,185,129,0.1)_1px,transparent_1px)] bg-[size:16px_16px]" />

      {/* Top Scientific Journal Header */}
      <div className="relative z-10 flex items-center justify-between border-b-2 border-[#17130F] pb-2 font-mono text-[10px]">
        <span className="bg-[#10B981] text-[#17130F] px-2 py-0.5 font-black uppercase rounded-sm border border-[#17130F] shadow-[1px_1px_0px_#17130F]">
          GREEN AI JOURNAL // ISSUE 03
        </span>
        <span className="font-bold text-[#065F46]">THERMAL BIO-RECOVERY</span>
      </div>

      {/* Center Science Graphic: Server Cooling -> Microalgae kinetics */}
      <div className="relative z-10 my-3 flex items-center justify-between gap-4">
        <div className="flex-1 space-y-1.5 font-mono text-xs bg-white p-3 rounded border-2 border-[#17130F] shadow-[2px_2px_0px_#17130F]">
          <div className="text-[10px] text-[#C94D12] font-black uppercase flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#E83232] animate-pulse" />
            <span>PRIMARY SAFETY RULE:</span>
          </div>
          <div className="text-[11px] font-bold text-[#17130F]">
            SERVER COOLING ALWAYS TAKES PRIORITY OVER HEAT RECOVERY
          </div>
          <div className="text-[10px] text-emerald-800 font-bold">
            CHLORELLA KINETICS: ΔT 45°C → 28°C
          </div>
        </div>

        <div className="w-16 h-16 rounded-xl bg-[#10B981] border-2 border-[#17130F] shadow-[3px_3px_0px_#17130F] flex items-center justify-center shrink-0 rotate-2 group-hover:rotate-0 transition-transform">
          <Leaf className="w-9 h-9 text-[#17130F]" aria-hidden="true" />
        </div>
      </div>

      {/* Bottom Temperature Indicator */}
      <div className="relative z-10 flex items-center justify-between pt-2 border-t-2 border-[#17130F] font-mono text-[10px]">
        <span className="rubber-stamp-orange text-[9px] py-0.5 bg-white">
          CO2 OFFSET VERIFIED
        </span>
        <span className="font-bold text-[#065F46]">
          FAIL-SAFE: ACTIVE
        </span>
      </div>
    </div>
  );
}

// 3. TRUSTDB-AI: Database-Inspired Editorial Cover (With Nikhil Sanjay)
function TrustDBCover() {
  return (
    <div className="relative w-full h-full bg-[#FFF8ED] p-5 flex flex-col justify-between border-b-2 border-[#17130F] overflow-hidden select-none">
      <div className="absolute inset-0 bg-[radial-gradient(#C94D12_1px,transparent_1px)] bg-[size:14px_14px] opacity-10" />

      {/* Top Academic Ribbon */}
      <div className="relative z-10 flex items-center justify-between border-b-2 border-[#17130F] pb-2 font-mono text-[10px]">
        <span className="bg-[#FFD84A] text-[#17130F] px-2 py-0.5 font-black uppercase rounded-sm border border-[#17130F] shadow-[1px_1px_0px_#17130F] flex items-center gap-1">
          <Users className="w-3 h-3 text-[#17130F]" aria-hidden="true" />
          COLLABORATIVE ACADEMIC PROJECT
        </span>
        <span className="font-bold text-[#C94D12]">AST SCHEMA VALIDATOR</span>
      </div>

      {/* Center Database Graphic */}
      <div className="relative z-10 my-3 flex items-center justify-between gap-4">
        <div className="flex-1 space-y-1.5 font-mono text-xs bg-white p-3 rounded border-2 border-[#17130F] shadow-[2px_2px_0px_#17130F]">
          <div className="text-[10px] text-stone-500 font-bold uppercase">TEAM ATTRIBUTION:</div>
          <div className="text-[11px] font-bold text-[#17130F]">
            Co-engineered with teammate <span className="text-[#C94D12] underline decoration-2">Nikhil Sanjay</span>
          </div>
          <div className="text-[10px] text-[#2857F5] font-bold">
            VALIDATES ANSWERS BEFORE PRESENTATION
          </div>
        </div>

        <div className="w-16 h-16 rounded-xl bg-[#F47721] border-2 border-[#17130F] shadow-[3px_3px_0px_#17130F] flex items-center justify-center shrink-0 -rotate-2 group-hover:rotate-0 transition-transform">
          <Database className="w-9 h-9 text-white" aria-hidden="true" />
        </div>
      </div>

      {/* Bottom Stamp */}
      <div className="relative z-10 flex items-center justify-between pt-2 border-t-2 border-[#17130F] font-mono text-[10px]">
        <span className="rubber-stamp-orange text-[9px] py-0.5 bg-white">
          ZERO SQL HALLUCINATIONS
        </span>
        <span className="font-bold text-[#C94D12]">
          READ-ONLY GUARD: LOCKED
        </span>
      </div>
    </div>
  );
}

// 4. HemoVision: Healthcare Computer Vision Cover (With Yadunath H)
function HemoVisionCover() {
  return (
    <div className="relative w-full h-full bg-[#FFF1F2] p-5 flex flex-col justify-between border-b-2 border-[#17130F] overflow-hidden select-none">
      <div className="absolute inset-0 bg-[radial-gradient(#E83232_1px,transparent_1px)] bg-[size:14px_14px] opacity-10" />

      {/* Top Clinical Research Header */}
      <div className="relative z-10 flex items-center justify-between border-b-2 border-[#17130F] pb-2 font-mono text-[10px]">
        <span className="bg-[#E83232] text-white px-2 py-0.5 font-black uppercase rounded-sm shadow-[1px_1px_0px_#17130F] flex items-center gap-1">
          <Users className="w-3 h-3" aria-hidden="true" />
          COLLABORATIVE RESEARCH
        </span>
        <span className="font-bold text-[#9F1239]">PALPEBRAL CV SCREENING</span>
      </div>

      {/* Center CV Target Graphic */}
      <div className="relative z-10 my-3 flex items-center justify-between gap-4">
        <div className="flex-1 space-y-1.5 font-mono text-xs bg-white p-3 rounded border-2 border-[#17130F] shadow-[2px_2px_0px_#17130F]">
          <div className="text-[10px] text-stone-500 font-bold uppercase">RESEARCH ATTRIBUTION:</div>
          <div className="text-[11px] font-bold text-[#17130F]">
            Associated with collaborator <span className="text-[#E83232] underline decoration-2">Yadunath H</span>
          </div>
          <div className="text-[10px] text-[#9F1239] font-bold">
            COLOR SPACE: LAB / YCrCb VASCULAR PALLOR
          </div>
        </div>

        <div className="w-16 h-16 rounded-xl bg-[#E83232] border-2 border-[#17130F] shadow-[3px_3px_0px_#17130F] flex items-center justify-center shrink-0 rotate-3 group-hover:rotate-0 transition-transform">
          <Eye className="w-9 h-9 text-white" aria-hidden="true" />
        </div>
      </div>

      {/* Bottom Stamp */}
      <div className="relative z-10 flex items-center justify-between pt-2 border-t-2 border-[#17130F] font-mono text-[10px]">
        <span className="rubber-stamp-red text-[9px] py-0.5 bg-white">
          NON-INVASIVE SCREENING
        </span>
        <span className="font-bold text-[#E83232]">
          EDGE CV MODEL
        </span>
      </div>
    </div>
  );
}

const PROJECT_COVERS = {
  promptshield: PromptShieldCover,
  thermobloom: ThermoBloomCover,
  trustdb: TrustDBCover,
  hemovision: HemoVisionCover,
};

export default function ProjectsSection({ onSelectProject, activeProjectId }) {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="min-h-screen relative flex flex-col justify-center px-4 sm:px-6 md:px-12 py-24 pointer-events-none"
    >
      <div className="w-full max-w-6xl mx-auto relative z-10 pointer-events-auto">
        
        {/* Section Header */}
        <div className="mb-14 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#FFD84A] border-2 border-[#17130F] shadow-[2px_2px_0px_#17130F] text-[#17130F] text-xs font-mono font-bold mb-3">
            <Cpu className="w-3.5 h-3.5 text-[#C94D12]" aria-hidden="true" />
            <span className="uppercase tracking-wider text-[11px]">02 // CURATED TECHNICAL EXHIBITION</span>
          </div>
          <h2
            id="projects-heading"
            className="font-display font-black text-3xl sm:text-5xl text-[#17130F] uppercase tracking-tight mb-3"
          >
            Selected Works & Prototypes
          </h2>
          <p className="font-serif italic text-lg sm:text-xl text-stone-700 max-w-2xl font-bold">
            Original engineering prototypes and defensive AI systems. Click any card to inspect full technical blueprints.
          </p>
        </div>

        {/* Project Cards Grid with Asymmetric Editorial Compositions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          {FEATURED_PROJECTS.map((project, idx) => {
            const CoverComponent = PROJECT_COVERS[project.id] || PromptShieldCover;
            const isSelected = activeProjectId === project.id;

            return (
              <div
                key={project.id}
                role="button"
                tabIndex={0}
                data-cursor-text="VIEW"
                aria-haspopup="dialog"
                aria-label={`Inspect ${project.title}: ${project.subtitle}`}
                onClick={() => {
                  soundEngine.playClick();
                  onSelectProject(project.id);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    soundEngine.playClick();
                    onSelectProject(project.id);
                  }
                }}
                onMouseMove={(e) => {
                  if (window.matchMedia('(hover: none)').matches) return;
                  const rect = e.currentTarget.getBoundingClientRect();
                  const x = (e.clientX - rect.left) / rect.width - 0.5;
                  const y = (e.clientY - rect.top) / rect.height - 0.5;
                  e.currentTarget.style.transform = `perspective(1000px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg) translateY(-4px)`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = '';
                }}
                className={`bg-white rounded-2xl border-3 border-[#17130F] transition-all duration-200 cursor-pointer overflow-hidden flex flex-col justify-between group focus-visible:ring-3 focus-visible:ring-[#F47721] focus-visible:outline-none ${
                  isSelected
                    ? 'shadow-[10px_10px_0px_#F47721] -translate-y-1'
                    : 'shadow-[6px_6px_0px_#17130F] hover:shadow-[10px_10px_0px_#17130F]'
                }`}
                style={{ transformStyle: 'preserve-3d', transition: 'transform 0.15s ease-out, box-shadow 0.2s ease' }}
              >
                <div>
                  {/* Bespoke Retro Visual Cover Area */}
                  <div className="h-48 sm:h-52 w-full">
                    <CoverComponent />
                  </div>

                  {/* Card Content Body */}
                  <div className="p-6">
                    {/* Index & Badge */}
                    <div className="flex items-center justify-between gap-2 mb-3 font-mono text-xs">
                      <span className="font-black text-[#17130F] px-2 py-0.5 rounded bg-[#FFF2DA] border border-[#17130F]">
                        CASE STUDY 0{idx + 1}
                      </span>
                      <span className="font-bold text-[10px] text-stone-600 uppercase">
                        {project.repoStatus}
                      </span>
                    </div>

                    {/* Title & Subtitle */}
                    <h3 className="font-display font-black text-2xl sm:text-3xl text-[#17130F] uppercase group-hover:text-[#F47721] transition-colors mb-1">
                      {project.title}
                    </h3>
                    <p className="font-mono text-xs text-[#C94D12] font-bold mb-3">
                      {project.subtitle}
                    </p>

                    {/* Description */}
                    <p className="text-stone-700 text-sm font-sans mb-5 leading-relaxed line-clamp-3">
                      {project.description}
                    </p>

                    {/* Verified Technical Attribute Pills */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-2.5 rounded-lg bg-[#FFF8ED] border-2 border-[#17130F] shadow-[2px_2px_0px_#17130F] mb-5 font-mono text-xs">
                      {project.metrics.map((m, mIdx) => (
                        <div key={mIdx} className="text-left sm:text-center">
                          <div className="text-[9px] text-stone-500 font-bold uppercase">{m.label}</div>
                          <div className="text-[#17130F] font-bold text-xs truncate mt-0.5">
                            {m.value}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Tech Stack Labels */}
                    <div className="flex flex-wrap gap-1.5 mb-2">
                      {project.stack.map((tech, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-white text-[#17130F] border border-[#17130F] shadow-[1px_1px_0px_#17130F]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Action Link Bar */}
                <div className="px-6 py-4 border-t-2 border-[#17130F] bg-[#FFF2DA] flex items-center justify-between font-mono text-xs">
                  <span className="text-[#17130F] font-black group-hover:text-[#F47721] flex items-center gap-1.5 transition-colors uppercase tracking-wider">
                    INSPECT BLUEPRINT DOSSIER
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
                  </span>
                  <span className="text-[10px] text-stone-500 font-bold hidden sm:inline">
                    CLICK TO EXPAND [↵]
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
