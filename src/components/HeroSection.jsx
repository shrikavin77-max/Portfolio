import React, { useState, useRef } from 'react';
import { ArrowDown, Terminal, Award, Briefcase, GraduationCap, User, Sparkles, RotateCw, ExternalLink } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { soundEngine } from '../utils/audio';
import { handleMagneticMove, handleMagneticLeave } from '../utils/magnetic';

function LinkedinIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GithubIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}

// Safe asset lookup via Vite glob: will never crash the build even if profile-ai.png is absent
const profileModules = import.meta.glob('../assets/profile-ai.png', { eager: true, import: 'default' });
const profileImage = profileModules['../assets/profile-ai.png'] || null;

export default function HeroSection({ onStartDescent, onDirectUplink }) {
  const [imageError, setImageError] = useState(!profileImage);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isJumping, setIsJumping] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const isAnimatingRef = useRef(false);

  const handleCardClick = () => {
    if (isAnimatingRef.current) return;
    isAnimatingRef.current = true;

    // Trigger flip audio
    soundEngine.playFlip();

    // Trigger squash & stretch jump animation
    setIsJumping(true);

    // Stagger flip slightly with jump apex
    setTimeout(() => {
      setIsFlipped((prev) => !prev);
    }, 120);

    setTimeout(() => {
      setIsJumping(false);
      isAnimatingRef.current = false;
    }, 650);
  };

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="min-h-screen relative flex flex-col justify-center items-center px-4 sm:px-6 md:px-12 pt-32 pb-16 pointer-events-none"
    >
      <div className="w-full max-w-6xl mx-auto relative z-10 pointer-events-auto">
        
        {/* Main Hero Asymmetric Composition: Editorial Poster (Left) & Hanging 3D ID Badge (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-12">
          
          {/* Left Column: Bold Three-Line Editorial Typography Poster (7 cols) */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1">
            
            {/* Vintage Scrapbook Stamp Label */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded bg-[#FFD84A] border-2 border-[#17130F] shadow-[3px_3px_0px_#17130F] text-[#17130F] text-xs font-mono font-bold uppercase mb-4 tracking-wider -rotate-1 hover:rotate-0 transition-transform">
              <Sparkles className="w-3.5 h-3.5 text-[#C94D12]" aria-hidden="true" />
              <span>✦ RETRO CREATIVE PORTFOLIO // VOL. 2026 ✦</span>
            </div>

            {/* Dominant Three-Line Editorial Name Typography */}
            <div className="mb-4 select-none w-full">
              <div className="font-mono text-xs sm:text-sm font-bold text-[#F47721] uppercase tracking-wider mb-1 flex items-center justify-center lg:justify-start gap-2">
                <span className="w-2 h-2 rounded-full bg-[#F47721] animate-pulse" />
                <span>{PERSONAL_INFO.headlineIntro}</span>
              </div>

              {/* THREE SEPARATE LINES */}
              <h1
                id="hero-heading"
                className="font-display font-black tracking-tight leading-[0.88] uppercase text-center lg:text-left flex flex-col items-center lg:items-start"
              >
                {/* Line 1: SHRI (Bold Black) */}
                <span
                  className="animate-title-line-1 block text-[#17130F] text-6xl sm:text-7xl md:text-8xl lg:text-[6.5rem] xl:text-[7.5rem] hover:-translate-y-1 hover:rotate-0.5 transition-transform duration-200 cursor-default"
                  style={{ textShadow: '3px 3px 0px rgba(23,19,15,0.08)' }}
                >
                  SHRI
                </span>

                {/* Line 2: KAVIN (Deep Burnt Orange) */}
                <span
                  className="animate-title-line-2 block text-[#F47721] text-6xl sm:text-7xl md:text-8xl lg:text-[6.5rem] xl:text-[7.5rem] hover:-translate-y-1 hover:-rotate-0.5 transition-transform duration-200 cursor-default"
                  style={{ textShadow: '3px 3px 0px rgba(244,119,33,0.18)' }}
                >
                  KAVIN
                </span>

                {/* Line 3: D K (Contrasting Electric Blue) */}
                <span
                  className="animate-title-line-3 block text-[#2857F5] text-6xl sm:text-7xl md:text-8xl lg:text-[6.5rem] xl:text-[7.5rem] hover:-translate-y-1 hover:rotate-0.5 transition-transform duration-200 cursor-default"
                  style={{ textShadow: '3px 3px 0px rgba(40,87,245,0.18)' }}
                >
                  D K
                </span>
              </h1>

              {/* Verified Title Pill */}
              <div className="mt-3 inline-block px-3.5 py-1.5 bg-[#FFD84A] text-[#17130F] font-mono text-xs sm:text-sm font-black border-2 border-[#17130F] shadow-[3px_3px_0px_#17130F] rotate-1 hover:rotate-0 transition-transform">
                ★ {PERSONAL_INFO.headlineRole} ★
              </div>
            </div>

            {/* Supporting Statement in Editorial Serif */}
            <p className="font-serif italic text-base sm:text-xl text-[#17130F] max-w-xl mb-6 font-bold leading-snug">
              "{PERSONAL_INFO.supportingStatement}"
            </p>

            {/* Academic Dossier Snippet */}
            <div className="p-3.5 rounded-xl bg-white border-2 border-[#17130F] shadow-[3px_3px_0px_#17130F] max-w-xl mb-7 font-mono text-xs text-[#17130F] text-left w-full sm:w-auto">
              <div className="flex flex-wrap items-center gap-2 font-bold mb-1">
                <span className="text-[#F47721]">DEGREE:</span>
                <span>{PERSONAL_INFO.degree}</span>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-stone-600">
                <span>{PERSONAL_INFO.institution}</span>
                <span className="px-2 py-0.5 rounded bg-[#10B981]/15 text-[#065F46] font-bold border border-[#10B981]">
                  CGPA: {PERSONAL_INFO.cgpa}
                </span>
                <span>{PERSONAL_INFO.location}</span>
              </div>
            </div>

            {/* Physical Retro Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 w-full sm:w-auto mb-6">
              {/* Primary Action: Explore Projects */}
              <button
                onMouseMove={(e) => handleMagneticMove(e, 0.2)}
                onMouseLeave={handleMagneticLeave}
                onClick={() => {
                  soundEngine.playWarp();
                  onStartDescent();
                }}
                className="retro-button px-6 py-3.5 rounded-xl bg-[#F47721] text-[#FFF2DA] font-display text-sm font-black tracking-wide flex items-center justify-center gap-2 group cursor-pointer focus-visible:ring-2 focus-visible:ring-[#17130F] focus-visible:outline-none"
                aria-label="Explore Selected Projects"
              >
                <span>EXPLORE PROJECTS</span>
                <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform animate-arrow-wiggle" aria-hidden="true" />
              </button>

              {/* Secondary Action: Contact / Terminal */}
              <button
                onMouseMove={(e) => handleMagneticMove(e, 0.2)}
                onMouseLeave={handleMagneticLeave}
                onClick={() => {
                  soundEngine.playClick();
                  onDirectUplink();
                }}
                className="retro-button px-5 py-3.5 rounded-xl bg-[#FFD84A] text-[#17130F] font-display text-sm font-black tracking-wide flex items-center justify-center gap-2 cursor-pointer focus-visible:ring-2 focus-visible:ring-[#17130F] focus-visible:outline-none"
                aria-label="Open Interactive Terminal and Contact"
              >
                <Terminal className="w-4 h-4 text-[#C94D12]" aria-hidden="true" />
                <span>TERMINAL & CONTACT</span>
              </button>

              {/* Vintage Social Postage Stamps */}
              <div className="flex items-center gap-2 pt-2 sm:pt-0">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="retro-button p-3 rounded-xl bg-white text-[#17130F] hover:bg-[#FFD84A] transition-colors focus-visible:ring-2 focus-visible:ring-[#17130F] focus-visible:outline-none"
                  aria-label="Shri Kavin's GitHub Profile (opens in new tab)"
                  title="GitHub Profile"
                >
                  <GithubIcon />
                </a>

                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="retro-button p-3 rounded-xl bg-white text-[#17130F] hover:bg-[#2857F5] hover:text-white transition-colors focus-visible:ring-2 focus-visible:ring-[#17130F] focus-visible:outline-none"
                  aria-label="Shri Kavin's LinkedIn Profile (opens in new tab)"
                  title="LinkedIn Profile"
                >
                  <LinkedinIcon />
                </a>
              </div>
            </div>

            {/* Vintage Serial Number Badge */}
            <div className="font-mono text-[10px] text-stone-500 uppercase tracking-widest flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#F47721]" />
              <span>SERIAL ID: SKCET-2026-AI-8.40 // STATUS: READY</span>
            </div>

          </div>

          {/* Right Column: Physical Hanging Lanyard + 3D Flipping ID Card + Stickers (5 cols) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center order-1 lg:order-2 relative pt-8 sm:pt-12">
            
            {/* Hanging Lanyard Assembly */}
            <div className="flex flex-col items-center pointer-events-none z-20 -mb-3 animate-lanyard-sway">
              {/* Lanyard Webbing Ribbon */}
              <div className="w-5 h-16 sm:h-20 bg-[#F47721] border-x-2 border-[#17130F] shadow-sm flex justify-center relative">
                {/* Center Contrast Stripe */}
                <div className="w-1.5 h-full bg-[#FFD84A] border-x border-[#17130F]/40" />
              </div>
              {/* Metal Clasp / Swivel Clip */}
              <div className="w-7 h-3 bg-gradient-to-r from-stone-200 via-stone-100 to-stone-300 border-2 border-[#17130F] rounded-t-sm" />
              <div className="w-4 h-4 rounded-full border-2 border-[#17130F] bg-stone-200 -mt-1 shadow-sm flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-[#17130F]" />
              </div>
            </div>

            {/* Floating Retro Stickers Around Card */}
            <div className="absolute top-2 left-2 sm:left-4 z-30 pointer-events-auto">
              <div
                className="w-9 h-9 rounded-xl bg-[#FFD84A] border-2 border-[#17130F] shadow-[3px_3px_0px_#17130F] flex items-center justify-center text-sm font-black animate-sticker-1 retro-sticker cursor-pointer"
                title="Star Badge"
              >
                ⭐
              </div>
            </div>

            <div className="absolute top-4 right-2 sm:right-4 z-30 pointer-events-auto">
              <div
                className="px-2.5 py-1 rounded-lg bg-[#F47721] text-white border-2 border-[#17130F] shadow-[3px_3px_0px_#17130F] font-mono text-[11px] font-black flex items-center gap-1 animate-sticker-pulse retro-sticker cursor-pointer"
                title="Lightning"
              >
                ⚡ AI
              </div>
            </div>

            <div className="absolute bottom-12 -left-3 sm:-left-6 z-30 pointer-events-auto hidden sm:block">
              <div
                className="px-2.5 py-1 rounded bg-[#2857F5] text-white border-2 border-[#17130F] shadow-[2px_2px_0px_#17130F] font-mono text-xs font-black animate-sticker-2 retro-sticker cursor-pointer"
                title="Code"
              >
                &lt;CODE&gt;
              </div>
            </div>

            <div className="absolute bottom-16 -right-2 sm:-right-4 z-30 pointer-events-auto hidden sm:block">
              <div
                className="px-2 py-1 rounded bg-[#FFF2DA] text-[#17130F] border-2 border-[#17130F] shadow-[2px_2px_0px_#17130F] font-mono text-[10px] font-black -rotate-6 animate-sticker-3 retro-sticker cursor-pointer"
                title="Explore"
              >
                EXPLORE ✦
              </div>
            </div>

            {/* Card Physical Wrapper (Handles Idle Float, Hover Shake, and Click Jump) */}
            <div
              className={`w-full max-w-[340px] sm:max-w-[360px] relative z-10 ${
                isJumping ? 'animate-id-jump' : isHovered ? 'animate-id-shake' : 'animate-id-float'
              }`}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              
              {/* 3D Perspective Card Container */}
              <div
                role="button"
                tabIndex={0}
                aria-label={`Interactive Identity Badge of ${PERSONAL_INFO.name}. Currently showing ${isFlipped ? 'Back Dossier' : 'Front ID'}. Click or press Enter to flip.`}
                onClick={handleCardClick}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleCardClick();
                  }
                }}
                className="w-full aspect-[1/1.44] perspective-1200 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#F47721] rounded-2xl relative"
              >
                
                {/* 3D Rotating Inner Card */}
                <div
                  className={`w-full h-full relative preserve-3d transition-transform duration-700 ease-[cubic-bezier(0.34,1.4,0.64,1)] ${
                    isFlipped ? 'rotate-y-180' : ''
                  }`}
                >

                  {/* ==================== FRONT SIDE ==================== */}
                  <div className="absolute inset-0 backface-hidden w-full h-full bg-[#FFF9EE] border-4 border-[#17130F] shadow-[8px_8px_0px_#17130F] rounded-2xl p-4 sm:p-5 flex flex-col justify-between text-left overflow-hidden">
                    
                    {/* Retro Halftone Texture Accent */}
                    <div className="absolute inset-0 bg-[radial-gradient(#17130F_1px,transparent_1px)] bg-[size:12px_12px] opacity-5 pointer-events-none" />

                    {/* Top Punch Slot & Eyelet (Connects to Lanyard Clip) */}
                    <div className="relative z-10 flex flex-col items-center mb-2">
                      <div className="w-8 h-2.5 rounded-full bg-[#17130F] border-2 border-stone-400 shadow-inner flex items-center justify-center">
                        <div className="w-5 h-1 rounded-full bg-[#FFF9EE]/20" />
                      </div>
                    </div>

                    {/* ID Header Ribbon */}
                    <div className="relative z-10 flex items-center justify-between pb-2 mb-2 border-b-2 border-[#17130F] font-mono text-[10px] text-[#17130F] font-bold">
                      <span className="uppercase tracking-wider flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-[#F47721]" aria-hidden="true" />
                        SKCET OFFICIAL ID PASS
                      </span>
                      <span className="bg-[#17130F] text-[#FFF2DA] px-2 py-0.5 rounded font-bold text-[9px]">
                        2025–2029
                      </span>
                    </div>

                    {/* Portrait Photo Frame with Corner Tabs */}
                    <div className="relative z-10 w-full aspect-[4/3.8] rounded-xl overflow-hidden bg-white border-2 border-[#17130F] shadow-[3px_3px_0px_#17130F] mb-3 flex items-center justify-center">
                      {profileImage && !imageError ? (
                        <img
                          src={profileImage}
                          alt="Portrait of Shri Kavin D K - AI & Data Science Student"
                          onError={() => setImageError(true)}
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        /* Fallback Avatar */
                        <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-[#FFF2DA]">
                          <div className="w-14 h-14 rounded-full border-2 border-[#17130F] bg-[#FFD84A] flex items-center justify-center mb-2 shadow-[2px_2px_0px_#17130F]">
                            <User className="w-7 h-7 text-[#17130F]" aria-hidden="true" />
                          </div>
                          <span className="font-display font-black text-xs text-[#17130F]">
                            SHRI KAVIN D K
                          </span>
                          <span className="font-mono text-[10px] text-[#F47721] font-bold">
                            SKCET // AI & DS
                          </span>
                        </div>
                      )}

                      {/* Red Rubber Stamp Overlay */}
                      <div className="absolute bottom-2 right-2 rubber-stamp-red text-[9px] bg-white/95">
                        ★ VERIFIED ★
                      </div>
                    </div>

                    {/* Identity Details */}
                    <div className="relative z-10 space-y-1 font-mono text-xs border-t-2 border-[#17130F] pt-2">
                      <div className="flex items-center justify-between">
                        <span className="font-display font-black text-sm sm:text-base text-[#17130F]">
                          {PERSONAL_INFO.name}
                        </span>
                        <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#F47721] text-white font-bold">
                          SKCET
                        </span>
                      </div>

                      <div className="text-[11px] text-[#C94D12] font-bold">
                        {PERSONAL_INFO.title}
                      </div>

                      <div className="text-[10px] text-stone-600 truncate">
                        {PERSONAL_INFO.institution}
                      </div>

                      {/* Barcode & Decorative Spec */}
                      <div className="pt-2 flex items-center justify-between border-t border-stone-300">
                        <div className="font-mono text-[8px] text-stone-500 tracking-tighter">
                          ||| | |||| | ||| || |||||| | ||| ||| 840-SK
                        </div>
                        <div className="text-[8px] font-mono text-stone-500">
                          AI-generated portrait
                        </div>
                      </div>
                    </div>

                    {/* Interactive "FLIP ME" Bouncing Hint Pill */}
                    <div className="relative z-10 pt-2 flex justify-center">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFD84A] border-2 border-[#17130F] shadow-[2px_2px_0px_#17130F] font-mono text-[10px] font-black text-[#17130F] animate-flip-hint">
                        <RotateCw className="w-3 h-3 text-[#C94D12]" aria-hidden="true" />
                        <span>CLICK / TAP TO FLIP ↺</span>
                      </div>
                    </div>

                  </div>

                  {/* ==================== BACK SIDE ==================== */}
                  <div className="absolute inset-0 backface-hidden rotate-y-180 w-full h-full bg-[#FFF4DC] border-4 border-[#17130F] shadow-[8px_8px_0px_#17130F] rounded-2xl p-4 sm:p-5 flex flex-col justify-between text-left overflow-hidden">
                    
                    {/* Magnetic Stripe Graphic */}
                    <div className="relative z-10 -mx-4 sm:-mx-5 -mt-4 sm:-mt-5 mb-2 bg-[#17130F] px-4 py-2 flex items-center justify-between text-[8px] font-mono text-stone-400">
                      <span>MAGNETIC STRIPE // SKCET-AI</span>
                      <span>TRACK 01 // VERIFIED</span>
                    </div>

                    {/* Top Punch Slot */}
                    <div className="relative z-10 flex flex-col items-center mb-1">
                      <div className="w-8 h-2.5 rounded-full bg-[#17130F] border-2 border-stone-400 shadow-inner flex items-center justify-center">
                        <div className="w-5 h-1 rounded-full bg-[#FFF4DC]/20" />
                      </div>
                    </div>

                    {/* Dossier Title */}
                    <div className="relative z-10 flex items-center justify-between pb-1.5 border-b-2 border-[#17130F] font-mono text-[10px] text-[#17130F] font-bold">
                      <span className="text-[#C94D12] uppercase tracking-wider flex items-center gap-1">
                        <Award className="w-3 h-3 text-[#F47721]" aria-hidden="true" />
                        ACADEMIC PROFILE DOSSIER
                      </span>
                      <span className="bg-[#10B981] text-white px-1.5 py-0.5 rounded font-bold text-[9px]">
                        CGPA 8.40
                      </span>
                    </div>

                    {/* Brief Introduction Narrative */}
                    <p className="relative z-10 text-[11px] sm:text-xs text-stone-800 leading-snug font-sans my-1">
                      B.Tech Artificial Intelligence and Data Science undergraduate at SKCET, Coimbatore. Passionate about engineering trustworthy AI systems, privacy-first prompt firewalls, and high-performance intelligent web applications.
                    </p>

                    {/* Verified Academic Metadata */}
                    <div className="relative z-10 space-y-1 font-mono text-[10px] bg-white p-2.5 rounded-lg border border-[#17130F] shadow-sm">
                      <div>
                        <span className="font-bold text-[#F47721]">DEGREE:</span> B.Tech AI & Data Science
                      </div>
                      <div>
                        <span className="font-bold text-[#F47721]">COLLEGE:</span> SKCET, Coimbatore
                      </div>
                      <div>
                        <span className="font-bold text-[#F47721]">BATCH:</span> 2025–2029
                      </div>
                      <div>
                        <span className="font-bold text-[#F47721]">CGPA:</span> 8.40 / 10.0 (Confirmed)
                      </div>
                    </div>

                    {/* Core Technical Interests */}
                    <div className="relative z-10 my-1">
                      <div className="font-mono text-[9px] font-bold text-stone-500 uppercase tracking-wider mb-1">
                        CORE INTERESTS:
                      </div>
                      <div className="flex flex-wrap gap-1 font-mono text-[9px]">
                        <span className="px-1.5 py-0.5 rounded bg-[#FFD84A] border border-[#17130F] font-bold">AI & ML</span>
                        <span className="px-1.5 py-0.5 rounded bg-[#2857F5] text-white border border-[#17130F] font-bold">Generative AI</span>
                        <span className="px-1.5 py-0.5 rounded bg-[#FFF2DA] border border-[#17130F] font-bold">Data Science</span>
                        <span className="px-1.5 py-0.5 rounded bg-[#E83232] text-white border border-[#17130F] font-bold">Security</span>
                      </div>
                    </div>

                    {/* Verified Profile Links on Back */}
                    <div className="relative z-10 flex items-center gap-2 pt-1 border-t border-stone-300">
                      <a
                        href={PERSONAL_INFO.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="flex-1 py-1 px-2 rounded bg-white hover:bg-[#FFD84A] text-[#17130F] border border-[#17130F] text-[10px] font-mono font-bold flex items-center justify-center gap-1 transition-colors"
                        title="GitHub Profile"
                      >
                        <GithubIcon />
                        <span>GitHub</span>
                        <ExternalLink className="w-2.5 h-2.5" />
                      </a>

                      <a
                        href={PERSONAL_INFO.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="flex-1 py-1 px-2 rounded bg-white hover:bg-[#2857F5] hover:text-white text-[#17130F] border border-[#17130F] text-[10px] font-mono font-bold flex items-center justify-center gap-1 transition-colors"
                        title="LinkedIn Profile"
                      >
                        <LinkedinIcon />
                        <span>LinkedIn</span>
                        <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    </div>

                    {/* Return prompt */}
                    <div className="relative z-10 pt-1 text-center font-mono text-[9px] text-stone-500 font-bold flex items-center justify-center gap-1">
                      <RotateCw className="w-2.5 h-2.5" />
                      <span>CLICK TO FLIP TO FRONT</span>
                    </div>

                  </div>

                </div>
              </div>

            </div>

          </div>

        </div>

        {/* Confirmed Credential Badges Grid (Full Width Bottom Bar) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 w-full text-left">
          
          <div className="retro-card p-4 rounded-xl bg-white hover:-translate-y-1 transition-transform">
            <div className="flex items-center gap-1.5 text-[#2857F5] text-xs font-mono mb-1 font-bold">
              <GraduationCap className="w-4 h-4" aria-hidden="true" />
              <span>SKCET CGPA</span>
            </div>
            <div className="text-xl sm:text-2xl font-black font-display text-[#17130F]">8.40 / 10.0</div>
            <div className="text-xs text-stone-600 font-mono mt-0.5">B.Tech AI & Data Sci</div>
          </div>

          <div className="retro-card p-4 rounded-xl bg-white hover:-translate-y-1 transition-transform">
            <div className="flex items-center gap-1.5 text-[#10B981] text-xs font-mono mb-1 font-bold">
              <Award className="w-4 h-4" aria-hidden="true" />
              <span>HACKZEN '26</span>
            </div>
            <div className="text-xl sm:text-2xl font-black font-display text-[#17130F]">2nd Runner-Up</div>
            <div className="text-xs text-stone-600 font-mono mt-0.5">Team Member & AI Solution</div>
          </div>

          <div className="retro-card p-4 rounded-xl bg-white hover:-translate-y-1 transition-transform">
            <div className="flex items-center gap-1.5 text-[#C94D12] text-xs font-mono mb-1 font-bold">
              <Briefcase className="w-4 h-4" aria-hidden="true" />
              <span>INTERNSHIPS</span>
            </div>
            <div className="text-xl sm:text-2xl font-black font-display text-[#17130F]">Thirenex & KRG</div>
            <div className="text-xs text-stone-600 font-mono mt-0.5">Completed Internships</div>
          </div>

          <div className="retro-card p-4 rounded-xl bg-white hover:-translate-y-1 transition-transform">
            <div className="flex items-center gap-1.5 text-[#F47721] text-xs font-mono mb-1 font-bold">
              <Award className="w-4 h-4" aria-hidden="true" />
              <span>NPTEL CREDENTIAL</span>
            </div>
            <div className="text-xl sm:text-2xl font-black font-display text-[#17130F]">Elite Credential</div>
            <div className="text-xs text-stone-600 font-mono mt-0.5">IIT Madras Python Course</div>
          </div>

        </div>

      </div>
    </section>
  );
}
