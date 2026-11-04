import React, { useState, useEffect, useRef } from 'react';
import { Trophy, Award, Sparkles, Zap, Users, Clock, ChevronDown, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundEngine } from '../utils/audio';

// 3 Verified Genuine Achievements
const JOURNEY_ACHIEVEMENTS = [
  {
    id: "hackzen-26",
    number: "01",
    title: "HackZen '26",
    subtitle: "2nd Runner-Up",
    event: "HackZen National Hackathon Sprint",
    role: "Team Member & AI Solution Contributor",
    date: "2026",
    badge: "2ND RUNNER-UP",
    isUpcoming: false,
    accent: "#F47721",
    revealThreshold: 0.25, // Begins appearing at 25% scroll progress
    fullReveal: 0.40,
    description: "Collaborated as a core team member contributing to AI solution architecture and defensive prompt engineering during an intensive 36-hour sprint. The team was awarded 2nd Runner-Up by the jury for architectural safety, execution speed, and defense against prompt vulnerabilities.",
    highlights: [
      { label: "36-Hour National Sprint", icon: Zap },
      { label: "Team Member & AI Solution", icon: Users },
      { label: "Defensive AI Architecture", icon: Award }
    ]
  },
  {
    id: "hack-with-amypo",
    number: "02",
    title: "Hack With AmyPo",
    subtitle: "Finalist — Finals Upcoming",
    event: "Hack With AmyPo",
    status: "Finals Upcoming (Pending Conduct)",
    date: "2026",
    badge: "FINALIST — FINALS UPCOMING",
    isUpcoming: true,
    accent: "#E83232",
    revealThreshold: 0.48, // Begins appearing at ~48% scroll progress
    fullReveal: 0.65,
    description: "Selected as a finalist in Hack With AmyPo and advanced to the final round. The finals have not yet been conducted.",
    highlights: [
      { label: "Finalist Recognition", icon: Sparkles },
      { label: "Advanced to Final Round", icon: Zap },
      { label: "Finals Upcoming / Pending Conduct", icon: Clock }
    ]
  },
  {
    id: "nptel-elite",
    number: "03",
    title: "NPTEL Python for Data Science",
    subtitle: "Elite Credential",
    event: "IIT Madras / NPTEL (Govt of India MOOC)",
    role: "2 Academic Credits Awarded",
    date: "Confirmed",
    badge: "ELITE CREDENTIAL",
    isUpcoming: false,
    accent: "#10B981",
    revealThreshold: 0.70, // Begins appearing at ~70% scroll progress
    fullReveal: 0.85,
    description: "Awarded Elite credential in Python for Data Science covering vectorized computation, statistical data analysis with Pandas, and algorithmic data modeling with certified credits.",
    highlights: [
      { label: "Elite Score Credential", icon: Award },
      { label: "IIT Madras / NPTEL MOOC", icon: CheckCircle2 },
      { label: "2 Academic Credits", icon: Trophy }
    ]
  }
];

export default function AchievementsSection() {
  const containerRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isReducedMotion, setIsReducedMotion] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });
  const hasTriggeredCelebration = useRef(false);

  // Check reduced-motion preference
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const listener = (e) => setIsReducedMotion(e.matches);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, []);

  // Purely Scroll-Driven Progress Calculation (No Click Triggers, Continuous & Reversible)
  useEffect(() => {
    if (isReducedMotion) return;

    const calculateScrollProgress = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const totalDistance = rect.height - windowHeight;

      if (totalDistance > 0) {
        // Scrolled distance while container is pinned in viewport
        const scrolled = -rect.top;
        const progress = Math.max(0, Math.min(1, scrolled / totalDistance));
        setScrollProgress(progress);

        // Celebratory trigger on full completion
        if (progress >= 0.92 && !hasTriggeredCelebration.current) {
          hasTriggeredCelebration.current = true;
          try {
            soundEngine.playSuccess();
            confetti({
              particleCount: 36,
              spread: 60,
              origin: { y: 0.75 },
              colors: ['#F47721', '#FFD84A', '#2857F5', '#17130F', '#E83232']
            });
          } catch {
            // Ignore confetti/sound error
          }
        } else if (progress < 0.6) {
          hasTriggeredCelebration.current = false;
        }
      }
    };

    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          calculateScrollProgress();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    calculateScrollProgress();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [isReducedMotion]);

  const p = isReducedMotion ? 1 : scrollProgress;

  // Zipper Slider Travel Position (From 10% to 88% down the vertical track)
  // Starts moving at progress >= 0.08
  const sliderTopPercent = p <= 0.08
    ? 10
    : 10 + Math.min(1, (p - 0.08) / 0.84) * 78;

  // Fabric Flap Peel Width (Opens progressively from top as slider travels down)
  const flapOpeningPercent = p <= 0.10
    ? 0
    : Math.min(120, ((p - 0.10) / 0.80) * 120);

  // Left flap: peels from top-center to top-left
  const leftFlapClip = `polygon(0 0, ${Math.max(0, 100 - flapOpeningPercent)}% 0, 100% ${sliderTopPercent}%, 100% 100%, 0 100%)`;
  // Right flap: peels from top-center to top-right
  const rightFlapClip = `polygon(0 0, 0 100%, 100% 100%, 100% ${sliderTopPercent}%, ${Math.min(100, flapOpeningPercent)}% 0)`;

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      ref={containerRef}
      className={`relative w-full ${isReducedMotion ? 'min-h-screen py-24' : 'h-[260vh] sm:h-[280vh]'}`}
    >
      {/* Sticky Stage Container (Pins smoothly in viewport while scrolling through section) */}
      <div className={`${isReducedMotion ? 'relative' : 'sticky top-0 h-screen'} w-full flex flex-col justify-center items-center overflow-hidden bg-[#FFF2DA]`}>
        
        {/* Background Paper Texture & Draft Grid */}
        <div className="absolute inset-0 bg-[radial-gradient(#17130F_1px,transparent_1px)] bg-[size:16px_16px] opacity-10 pointer-events-none" />

        {/* =========================================================================
            LAYER 1: REVEALED CONTENT INSIDE THE ZIPPER (Visible as Flaps Open)
        ========================================================================= */}
        <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 md:px-12 flex flex-col justify-between py-6 h-full max-h-[92vh]">
          
          {/* Section Header */}
          <div className="text-center pt-2 sm:pt-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#FFD84A] border-2 border-[#17130F] shadow-[3px_3px_0px_#17130F] text-[#17130F] text-xs font-mono font-bold uppercase mb-2 tracking-wider">
              <Trophy className="w-3.5 h-3.5 text-[#C94D12]" aria-hidden="true" />
              <span>✦ UNZIP MY JOURNEY // SCROLL-DRIVEN REVEAL ✦</span>
            </div>

            <h2
              id="achievements-heading"
              className="font-display font-black text-2xl sm:text-4xl md:text-5xl text-[#17130F] uppercase tracking-tight mb-1"
            >
              UNZIP MY JOURNEY
            </h2>
            <p className="font-serif italic text-sm sm:text-lg text-stone-700 max-w-xl mx-auto font-bold leading-snug">
              "Every achievement has a story. Let's reveal mine."
            </p>
          </div>

          {/* Staggered Revealed Achievement Cards (3 Cards) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 my-auto text-left w-full items-stretch">
            {JOURNEY_ACHIEVEMENTS.map((card, idx) => {
              // Exact threshold calculation matching user spec:
              // Card 1 starts at 0.25, full at 0.40
              // Card 2 starts at 0.48, full at 0.65
              // Card 3 starts at 0.70, full at 0.85
              const isStarted = p >= card.revealThreshold;
              const cardProgress = Math.max(0, Math.min(1, (p - card.revealThreshold) / (card.fullReveal - card.revealThreshold)));
              
              const cardOpacity = isReducedMotion ? 1 : cardProgress;
              const cardTranslateY = isReducedMotion ? 0 : (1 - cardProgress) * 28;
              const cardScale = isReducedMotion ? 1 : 0.94 + cardProgress * 0.06;
              const rotation = idx === 0 ? '-rotate-1' : idx === 1 ? 'rotate-1' : '-rotate-0.5';

              return (
                <div
                  key={card.id}
                  style={{
                    opacity: cardOpacity,
                    transform: `translate3d(0, ${cardTranslateY}px, 0) scale(${cardScale})`,
                    pointerEvents: isStarted ? 'auto' : 'none',
                    transition: 'box-shadow 0.25s ease'
                  }}
                  className={`retro-card p-5 sm:p-6 bg-white relative flex flex-col justify-between overflow-hidden group hover:-translate-y-2 hover:shadow-[7px_7px_0px_#17130F] transition-all duration-300 ${rotation}`}
                >
                  {/* Decorative Ticket Perforation Cutouts */}
                  <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-[#FFF2DA] border-2 border-[#17130F]" />
                  <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-[#FFF2DA] border-2 border-[#17130F]" />

                  {/* Header / Number & Status */}
                  <div>
                    <div className="flex items-center justify-between pb-3 mb-3 border-b-2 border-dashed border-[#17130F] font-mono text-[10px]">
                      <span className="font-bold text-[#F47721] flex items-center gap-1">
                        <Sparkles className="w-3 h-3" />
                        MILESTONE #{card.number}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded font-black border text-[9px] ${
                          card.isUpcoming
                            ? 'rubber-stamp-red bg-white'
                            : 'rubber-stamp-orange bg-[#FFD84A]'
                        }`}
                      >
                        {card.badge}
                      </span>
                    </div>

                    {/* Title & Subtitle */}
                    <div className="mb-3">
                      <h3 className="font-display font-black text-xl sm:text-2xl text-[#17130F] uppercase tracking-tight">
                        {card.title}
                      </h3>
                      <div className="font-mono text-xs font-bold text-[#C94D12] mt-0.5">
                        {card.subtitle}
                      </div>
                      <div className="font-mono text-[11px] text-stone-600 mt-1">
                        {card.event}
                      </div>
                    </div>

                    {/* Verified Role / Status Badges */}
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {card.role && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#10B981]/15 text-[#065F46] border border-[#10B981] font-mono text-[10px] font-bold">
                          <Users className="w-3 h-3" />
                          {card.role}
                        </span>
                      )}
                      {card.status && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#FFD84A] text-[#17130F] border border-[#17130F] font-mono text-[10px] font-black">
                          <Clock className="w-3 h-3 text-[#C94D12]" />
                          {card.status}
                        </span>
                      )}
                    </div>

                    {/* Narrative Description */}
                    <p className="text-stone-700 text-xs sm:text-sm font-sans leading-relaxed mb-4">
                      {card.description}
                    </p>
                  </div>

                  {/* Highlights Row */}
                  <div className="space-y-1.5 pt-3 border-t-2 border-[#17130F] font-mono text-[10px]">
                    {card.highlights.map((h, hIdx) => {
                      const Icon = h.icon;
                      return (
                        <div
                          key={hIdx}
                          className="flex items-center gap-1.5 p-1.5 rounded bg-[#FFF8ED] border border-[#17130F]/40 text-[#17130F] font-bold"
                        >
                          <Icon className="w-3 h-3 text-[#F47721] shrink-0" aria-hidden="true" />
                          <span className="truncate">{h.label}</span>
                        </div>
                      );
                    })}
                  </div>

                </div>
              );
            })}
          </div>

          {/* Completion Milestone Banner (Progressively revealed when zipper reaches full open state) */}
          <div
            style={{
              opacity: isReducedMotion ? 1 : p >= 0.88 ? Math.min(1, (p - 0.88) / 0.10) : 0,
              transform: isReducedMotion ? 'none' : `translate3d(0, ${Math.max(0, (1 - p) * 20)}px, 0)`
            }}
            className="pb-2 text-center transition-opacity duration-300"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl bg-[#17130F] text-[#FFF2DA] font-display text-xs sm:text-sm font-black border-2 border-[#17130F] shadow-[3px_3px_0px_#F47721]">
              <Sparkles className="w-3.5 h-3.5 text-[#FFD84A] animate-pulse" />
              <span>EVERY MILESTONE MOVES ME FORWARD</span>
              <Sparkles className="w-3.5 h-3.5 text-[#FFD84A] animate-pulse" />
            </div>
            <div className="font-mono text-[9px] text-stone-500 mt-1 uppercase tracking-wider">
              ✦ SCROLL DOWN TO ENTER COMMAND UPLINK & CONTACT ✦
            </div>
          </div>

        </div>

        {/* =========================================================================
            LAYER 2: PHYSICAL ZIPPER FLAPS & INTERLOCKING TEETH (Left & Right)
            (Strictly pointer-events-none: never blocks clicking, solely scroll-driven)
        ========================================================================= */}
        {!isReducedMotion && p < 0.98 && (
          <div className="absolute inset-0 pointer-events-none z-20 overflow-hidden">
            
            {/* LEFT FABRIC PANEL */}
            <div
              style={{
                clipPath: leftFlapClip,
                WebkitClipPath: leftFlapClip
              }}
              className="absolute top-0 bottom-0 left-0 w-1/2 bg-[#F47721] border-r border-[#17130F] shadow-2xl transition-all duration-75 ease-out overflow-hidden"
            >
              {/* Retro vertical stripes and halftone texture on fabric */}
              <div className="absolute inset-0 retro-stripes opacity-20" />
              <div className="absolute inset-0 bg-[radial-gradient(#17130F_1.5px,transparent_1.5px)] bg-[size:14px_14px] opacity-10" />
              <div className="absolute top-0 bottom-0 right-0 w-8 bg-gradient-to-l from-black/20 to-transparent" />
            </div>

            {/* RIGHT FABRIC PANEL */}
            <div
              style={{
                clipPath: rightFlapClip,
                WebkitClipPath: rightFlapClip
              }}
              className="absolute top-0 bottom-0 right-0 w-1/2 bg-[#F47721] border-l border-[#17130F] shadow-2xl transition-all duration-75 ease-out overflow-hidden"
            >
              {/* Retro vertical stripes and halftone texture on fabric */}
              <div className="absolute inset-0 retro-stripes opacity-20" />
              <div className="absolute inset-0 bg-[radial-gradient(#17130F_1.5px,transparent_1.5px)] bg-[size:14px_14px] opacity-10" />
              <div className="absolute top-0 bottom-0 left-0 w-8 bg-gradient-to-r from-black/20 to-transparent" />
            </div>

            {/* CLOSED INTERLOCKING ZIPPER TEETH (Continuous along center seam below the slider) */}
            <div
              style={{
                top: `${sliderTopPercent}%`,
                bottom: 0,
                left: '50%',
                transform: 'translateX(-50%)'
              }}
              className="absolute w-4 flex flex-col items-center justify-start overflow-hidden pointer-events-none"
            >
              {Array.from({ length: 42 }).map((_, i) => (
                <div
                  key={i}
                  className={`w-3.5 h-2 my-0.5 rounded-sm border border-[#17130F] shadow-sm ${
                    i % 2 === 0
                      ? 'bg-gradient-to-r from-stone-300 via-stone-100 to-stone-400 translate-x-0.5'
                      : 'bg-gradient-to-r from-stone-400 via-stone-200 to-stone-300 -translate-x-0.5'
                  }`}
                />
              ))}
            </div>

            {/* =========================================================================
                LAYER 3: METALLIC ZIPPER SLIDER & HANGING PULL TAB
                (Position derived purely from scroll progress; no click requirement)
            ========================================================================= */}
            <div
              style={{
                top: `${sliderTopPercent}%`,
                left: '50%',
                transform: 'translate(-50%, -35%)'
              }}
              className="absolute z-30 pointer-events-none flex flex-col items-center select-none"
            >
              {/* Metallic Slider Body (Beveled Zinc/Brass Head) */}
              <div className="w-12 h-14 bg-gradient-to-b from-stone-200 via-stone-100 to-stone-400 border-3 border-[#17130F] shadow-[4px_4px_0px_#17130F] rounded-t-lg rounded-b-md flex flex-col items-center justify-between p-1 relative">
                {/* Metallic Highlights & Ridges */}
                <div className="w-7 h-1.5 rounded-full bg-stone-300 border border-[#17130F] shadow-inner" />
                
                {/* Center Stamped Crown */}
                <div className="font-mono text-[8px] font-black tracking-widest text-[#17130F] uppercase">
                  SKCET
                </div>

                {/* Swivel Clasp Hole */}
                <div className="w-3.5 h-3.5 rounded-full bg-[#17130F] border border-stone-400 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-stone-300" />
                </div>
              </div>

              {/* Hanging Pull Tab (Sways gently, strictly scroll-driven) */}
              <div className="w-6 h-12 bg-gradient-to-b from-stone-300 via-stone-200 to-stone-400 border-2 border-[#17130F] shadow-[3px_3px_0px_#17130F] rounded-b-xl flex flex-col items-center justify-between py-1 animate-pull-sway -mt-0.5">
                {/* Punch Slot */}
                <div className="w-2.5 h-2.5 rounded-full bg-[#17130F] border border-stone-300" />
                {/* Tactile Grooves & Text */}
                <span className="font-mono text-[7px] font-black text-[#17130F] tracking-tighter">
                  PULL
                </span>
                <div className="w-3 h-0.5 bg-[#17130F] rounded-full" />
              </div>

              {/* Bouncing Guidance Indicator (Visible when zipper is mostly closed, prompts scroll) */}
              {p < 0.20 && (
                <div className="absolute top-24 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1 rounded-full bg-[#FFD84A] text-[#17130F] font-mono text-[10px] font-black border-2 border-[#17130F] shadow-[3px_3px_0px_#17130F] flex items-center gap-1.5 animate-unzip-bounce">
                  <span>SCROLL TO UNZIP</span>
                  <ChevronDown className="w-3.5 h-3.5 text-[#C94D12]" aria-hidden="true" />
                </div>
              )}
            </div>

          </div>
        )}

      </div>
    </section>
  );
}
