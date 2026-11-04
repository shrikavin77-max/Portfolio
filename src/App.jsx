import React, { useState, useEffect, useRef } from 'react';
import ThreeCanvas from './components/ThreeCanvas';
import CustomCursor from './components/CustomCursor';
import HudNav from './components/HudNav';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import ExperienceSection from './components/ExperienceSection';
import AchievementsSection from './components/AchievementsSection';
import TerminalSection from './components/TerminalSection';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeZone, setActiveZone] = useState(0);
  const [activeProjectId, setActiveProjectId] = useState(null);
  const [isMuted, setIsMuted] = useState(false);

  // Section references for precise programmatic navigation
  const heroRef = useRef(null);
  const aboutRef = useRef(null);
  const projectsRef = useRef(null);
  const skillsRef = useRef(null);
  const experienceRef = useRef(null);
  const achievementsRef = useRef(null);
  const terminalRef = useRef(null);

  // Scroll listener for 1:1 camera waypoint lerping
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
          const currentScroll = window.scrollY;
          const progress = totalScroll > 0 ? Math.min(Math.max(currentScroll / totalScroll, 0), 1) : 0;
          setScrollProgress(progress);

          // Map progress to active zone index (0 through 6)
          if (progress < 0.12) {
            setActiveZone(0); // Hero
          } else if (progress < 0.28) {
            setActiveZone(1); // About
          } else if (progress < 0.46) {
            setActiveZone(2); // Projects
          } else if (progress < 0.62) {
            setActiveZone(3); // Skills
          } else if (progress < 0.76) {
            setActiveZone(4); // Experience
          } else if (progress < 0.88) {
            setActiveZone(5); // Achievements
          } else {
            setActiveZone(6); // Terminal / Contact
          }

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToZone = (zoneIndex) => {
    const refs = [heroRef, aboutRef, projectsRef, skillsRef, experienceRef, achievementsRef, terminalRef];
    const targetRef = refs[zoneIndex];
    if (targetRef && targetRef.current) {
      targetRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#FFF2DA] text-[#17130F] selection:bg-[#F47721] selection:text-[#FFF2DA] overflow-x-clip font-sans">
      
      {/* 1. Custom Retro Crosshair Cursor (Desktop Only) */}
      <CustomCursor />

      {/* 2. Top Semantic Header & Vintage Navigation Tabs */}
      <HudNav
        scrollProgress={scrollProgress}
        activeZone={activeZone}
        onNavigateZone={scrollToZone}
        isMuted={isMuted}
        setIsMuted={setIsMuted}
      />

      {/* 3. Persistent 3D WebGL Canvas Architecture */}
      <ThreeCanvas
        scrollProgress={scrollProgress}
        onSelectProject={(id) => setActiveProjectId(id)}
        activeProjectId={activeProjectId}
      />

      {/* 4. Retro Editorial Background Overlays */}
      <div className="fixed inset-0 retro-stripes pointer-events-none z-0" aria-hidden="true" />
      <div className="fixed inset-0 retro-halftone pointer-events-none z-0" aria-hidden="true" />

      {/* 5. Semantic Main Landmark */}
      <main className="relative z-10">
        
        {/* Zone 0: Hero & Identity */}
        <div ref={heroRef} id="zone-0">
          <HeroSection
            onStartDescent={() => scrollToZone(1)}
            onDirectUplink={() => scrollToZone(6)}
          />
        </div>

        <div className="w-full max-w-5xl mx-auto my-4 h-1 retro-perforated-divider opacity-30 pointer-events-none" aria-hidden="true" />

        {/* Zone 1: Biographical Dossier (About Section) */}
        <div ref={aboutRef} id="zone-1">
          <AboutSection />
        </div>

        <div className="w-full max-w-5xl mx-auto my-4 h-1 retro-perforated-divider opacity-30 pointer-events-none" aria-hidden="true" />

        {/* Zone 2: Featured Work & Research Lab (Projects) */}
        <div ref={projectsRef} id="zone-2">
          <ProjectsSection
            onSelectProject={(id) => setActiveProjectId(id)}
            activeProjectId={activeProjectId}
          />
        </div>

        <div className="w-full max-w-5xl mx-auto my-4 h-1 retro-perforated-divider opacity-30 pointer-events-none" aria-hidden="true" />

        {/* Zone 3: Technical Arsenal & Research Matrix (Skills) */}
        <div ref={skillsRef} id="zone-3">
          <SkillsSection />
        </div>

        <div className="w-full max-w-5xl mx-auto my-4 h-1 retro-perforated-divider opacity-30 pointer-events-none" aria-hidden="true" />

        {/* Zone 4: Internships & Verified Certifications */}
        <div ref={experienceRef} id="zone-4">
          <ExperienceSection />
        </div>

        <div className="w-full max-w-5xl mx-auto my-4 h-1 retro-perforated-divider opacity-30 pointer-events-none" aria-hidden="true" />

        {/* Zone 5: Competitive Honors & Sprint Wins (Achievements - Unzip My Journey) */}
        <div ref={achievementsRef} id="zone-5">
          <AchievementsSection />
        </div>

        <div className="w-full max-w-5xl mx-auto my-4 h-1 retro-perforated-divider opacity-30 pointer-events-none" aria-hidden="true" />

        {/* Zone 6: Command Uplink & Interactive Terminal */}
        <div ref={terminalRef} id="zone-6">
          <TerminalSection />
        </div>

      </main>

      {/* 6. Semantic Footer Element */}
      <Footer onBackToTop={() => scrollToZone(0)} />

      {/* 7. High-Tech Telemetry Modal for Projects */}
      {activeProjectId && (
        <ProjectModal
          projectId={activeProjectId}
          onClose={() => setActiveProjectId(null)}
        />
      )}

    </div>
  );
}
