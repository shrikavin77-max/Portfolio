import React, { useEffect } from 'react';
import { X, ExternalLink, ShieldCheck, GitBranch, Layers, CheckCircle2, FileText, Users } from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/portfolioData';
import { soundEngine } from '../utils/audio';

export default function ProjectModal({ projectId, onClose }) {
  const project = FEATURED_PROJECTS.find((p) => p.id === projectId);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        soundEngine.playClick();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
    >
      {/* Darkened Backdrop */}
      <div
        onClick={() => {
          soundEngine.playClick();
          onClose();
        }}
        className="fixed inset-0 bg-[#17130F]/70 backdrop-blur-sm transition-opacity"
        aria-hidden="true"
      />

      {/* Vintage Confidential Dossier Window */}
      <div className="relative w-full max-w-3xl bg-[#FFF8ED] rounded-2xl p-6 sm:p-8 z-10 my-auto text-left border-3 border-[#17130F] shadow-[10px_10px_0px_#17130F] max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200">
        
        {/* Top File Folder Tab Header */}
        <div className="flex items-start justify-between gap-4 mb-6 pb-4 border-b-2 border-[#17130F]">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2 font-mono text-xs">
              <span className="font-black text-[#17130F] px-2 py-0.5 rounded bg-[#FFD84A] border border-[#17130F] shadow-[1px_1px_0px_#17130F]">
                DOSSIER FILE // {project.number}
              </span>
              <span className="rubber-stamp-red text-[10px]">
                CONFIDENTIAL
              </span>
              <span className="px-2 py-0.5 rounded font-mono text-[10px] text-stone-700 bg-white border border-[#17130F] font-bold">
                {project.repoStatus}
              </span>
            </div>
            <h2 id="modal-project-title" className="font-display font-black text-2xl sm:text-4xl text-[#17130F] uppercase tracking-tight">
              {project.title}
            </h2>
            <p className="font-mono text-sm text-[#C94D12] mt-1 font-bold">
              {project.subtitle}
            </p>
          </div>

          <button
            onClick={() => {
              soundEngine.playClick();
              onClose();
            }}
            className="retro-button p-2 rounded-lg bg-white text-[#17130F] hover:bg-[#E83232] hover:text-white transition-colors focus-visible:ring-2 focus-visible:ring-[#17130F] focus-visible:outline-none"
            aria-label="Close dossier modal [Escape]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Project Overview */}
        <div className="mb-6">
          <h3 className="font-mono text-xs uppercase tracking-wider text-[#17130F] mb-2 flex items-center gap-1.5 font-black">
            <FileText className="w-4 h-4 text-[#F47721]" aria-hidden="true" />
            PROJECT OVERVIEW & CORE PURPOSE
          </h3>
          <p className="text-stone-800 text-sm sm:text-base leading-relaxed font-sans bg-white p-4 rounded-xl border border-[#17130F] shadow-[2px_2px_0px_#17130F]">
            {project.longDescription}
          </p>
        </div>

        {/* Teammate Attribution Note if collaborative */}
        {project.repoNote && (
          <div className="mb-6 p-4 rounded-xl bg-[#FFD84A]/30 border-2 border-[#17130F] shadow-[3px_3px_0px_#17130F] flex items-start gap-3 font-mono text-xs text-[#17130F]">
            <Users className="w-4 h-4 text-[#C94D12] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <span className="font-black uppercase block text-[10px] text-[#C94D12]">COLLABORATIVE ATTRIBUTION:</span>
              <span className="font-bold">{project.repoNote}</span>
            </div>
          </div>
        )}

        {/* Architecture Pipeline Flow Box */}
        <div className="mb-6 p-4 rounded-xl bg-white border-2 border-[#17130F] shadow-[3px_3px_0px_#17130F]">
          <h3 className="font-mono text-xs uppercase tracking-wider text-[#F47721] mb-2 flex items-center gap-1.5 font-black">
            <Layers className="w-4 h-4 text-[#F47721]" aria-hidden="true" />
            PIPELINE ARCHITECTURE SPECIFICATION
          </h3>
          <p className="font-mono text-xs text-[#17130F] bg-[#FFF2DA] p-3.5 rounded-lg border border-[#17130F] break-words leading-relaxed font-bold">
            {project.architecture}
          </p>
        </div>

        {/* Technical Specification Matrix */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
          {project.metrics.map((metric, idx) => (
            <div key={idx} className="p-3 rounded-xl bg-white border-2 border-[#17130F] shadow-[2px_2px_0px_#17130F] text-left sm:text-center">
              <div className="font-mono text-[10px] text-stone-500 font-bold uppercase">{metric.label}</div>
              <div className="font-mono text-xs sm:text-sm font-black text-[#17130F] mt-0.5">
                {metric.value}
              </div>
            </div>
          ))}
        </div>

        {/* Key Features & Defensive Guardrails */}
        <div className="mb-6">
          <h3 className="font-mono text-xs uppercase tracking-wider text-[#17130F] mb-3 flex items-center gap-1.5 font-black">
            <ShieldCheck className="w-4 h-4 text-[#065F46]" aria-hidden="true" />
            CONFIRMED TECHNICAL CAPABILITIES
          </h3>
          <ul className="space-y-2.5">
            {project.features.map((feat, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-stone-800 font-sans">
                <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Verified Tech Stack Chips */}
        <div className="mb-8">
          <h3 className="font-mono text-xs uppercase tracking-wider text-stone-600 mb-2 font-bold">
            VERIFIED TECHNOLOGY LABELS
          </h3>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((item, i) => (
              <span
                key={i}
                className="px-2.5 py-1 rounded text-xs font-mono font-bold bg-white text-[#17130F] border border-[#17130F] shadow-[1px_1px_0px_#17130F]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-5 border-t-2 border-[#17130F]">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="retro-button w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#F47721] text-[#FFF2DA] font-display text-xs font-black uppercase tracking-wider hover:bg-[#C94D12] transition-colors focus-visible:ring-2 focus-visible:ring-[#17130F] focus-visible:outline-none"
            aria-label={
              project.isAuthorRepo
                ? `View ${project.title} on GitHub (opens in new tab)`
                : `View author GitHub profile for ${project.title} (opens in new tab)`
            }
          >
            <GitBranch className="w-4 h-4" aria-hidden="true" />
            <span>{project.isAuthorRepo ? 'VIEW REPOSITORY ON GITHUB' : 'VIEW AUTHOR GITHUB PROFILE'}</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <button
            onClick={() => {
              soundEngine.playClick();
              onClose();
            }}
            className="retro-button w-full sm:w-auto px-5 py-3 rounded-xl bg-white text-[#17130F] font-mono text-xs font-bold border-2 border-[#17130F] hover:bg-stone-100 transition-colors focus-visible:ring-2 focus-visible:ring-[#17130F] focus-visible:outline-none"
          >
            DISMISS DOSSIER [ESC]
          </button>
        </div>

      </div>
    </div>
  );
}
