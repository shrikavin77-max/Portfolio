import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Radio, Compass, Menu, X, Sparkles, Folder } from 'lucide-react';
import { soundEngine } from '../utils/audio';

export default function HudNav({ scrollProgress, activeZone, onNavigateZone, isMuted, setIsMuted }) {
  const [currentTime, setCurrentTime] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options = {
        timeZone: 'Asia/Kolkata',
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      };
      try {
        const timeStr = new Intl.DateTimeFormat('en-GB', options).format(now);
        setCurrentTime(`${timeStr} IST`);
      } catch {
        setCurrentTime(now.toLocaleTimeString());
      }
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const toggleSound = () => {
    const next = !isMuted;
    setIsMuted(next);
    soundEngine.setMuted(next);
    if (!next) {
      soundEngine.playSuccess();
    }
  };

  const navItems = [
    { zone: 0, label: 'HOME', id: 'home' },
    { zone: 1, label: 'ABOUT', id: 'about' },
    { zone: 2, label: 'PROJECTS', id: 'projects' },
    { zone: 3, label: 'SKILLS', id: 'skills' },
    { zone: 4, label: 'EXPERIENCE', id: 'experience' },
    { zone: 5, label: 'ACHIEVEMENTS', id: 'achievements' },
    { zone: 6, label: 'CONTACT', id: 'contact' },
  ];

  const pct = Math.round(scrollProgress * 100);

  const handleMobileSelect = (zoneIndex) => {
    soundEngine.playClick();
    setMobileMenuOpen(false);
    onNavigateZone(zoneIndex);
  };

  return (
    <header className="fixed top-0 left-0 w-full z-40 pointer-events-auto">
      {/* Top Retro Header Bar */}
      <div className="bg-[#FFF2DA] border-b-2 border-[#17130F] px-3 py-2 sm:px-6 md:px-8 shadow-[0_2px_0px_#17130F]">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          
          {/* Identity & Retro Stamp */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#F47721] border-2 border-[#17130F] shadow-[2px_2px_0px_#17130F] flex items-center justify-center font-display text-white text-xs font-black">
              SK
            </div>

            <div className="flex flex-col text-left">
              <div className="flex items-center gap-2">
                <span className="font-display text-xs sm:text-sm font-black tracking-tight text-[#17130F]">
                  SHRI KAVIN D K
                </span>
                <span className="hidden sm:inline-block px-2 py-0.5 rounded bg-[#FFD84A] text-[#17130F] border border-[#17130F] font-mono text-[10px] font-bold shadow-[1px_1px_0px_#17130F]">
                  SKCET // AI & DS
                </span>
              </div>
              <span className="text-[10px] font-mono text-[#C94D12] font-bold tracking-tight flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-ping inline-block" />
                <span>OPEN TO WORK & RESEARCH</span>
              </span>
            </div>
          </div>

          {/* Center Coordinates & Time (Desktop) */}
          <div className="hidden lg:flex items-center gap-4 font-mono text-xs text-[#17130F]">
            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-white border border-[#17130F] rounded shadow-[2px_2px_0px_#17130F]">
              <Compass className="w-3.5 h-3.5 text-[#F47721]" aria-hidden="true" />
              <span>11.0168° N, 76.9558° E [COIMBATORE]</span>
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-[#FFD84A]/40 border border-[#17130F] rounded font-bold shadow-[2px_2px_0px_#17130F]">
              <Radio className="w-3.5 h-3.5 text-[#C94D12] animate-pulse" aria-hidden="true" />
              <span>{currentTime}</span>
            </div>
          </div>

          {/* Right Controls: Audio Toggle, Scroll Progress & Mobile Menu Toggle */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Scroll Progress Meter */}
            <div className="flex items-center gap-1.5 sm:gap-2 bg-white border-2 border-[#17130F] px-2.5 py-1 rounded-md text-xs font-mono shadow-[2px_2px_0px_#17130F]">
              <span className="text-[#17130F] text-[10px] font-bold hidden sm:inline">INDEX:</span>
              <span className="text-[#F47721] font-black tabular-nums">
                {pct.toString().padStart(3, '0')}%
              </span>
              <div className="w-10 sm:w-12 h-2 bg-[#FFF2DA] border border-[#17130F] rounded-sm overflow-hidden hidden sm:block">
                <div
                  className="h-full bg-[#F47721] transition-all duration-150"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>

            {/* Audio Synthesis Toggle */}
            <button
              onClick={toggleSound}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-md font-mono text-xs transition-all border-2 border-[#17130F] shadow-[2px_2px_0px_#17130F] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none focus-visible:ring-2 focus-visible:ring-[#F47721] focus-visible:outline-none ${
                !isMuted
                  ? 'bg-[#FFD84A] text-[#17130F] font-bold'
                  : 'bg-white text-stone-500 hover:text-[#17130F]'
              }`}
              title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
              aria-label={isMuted ? 'Unmute synthesized audio' : 'Mute synthesized audio'}
              aria-pressed={!isMuted}
            >
              {!isMuted ? (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-[#C94D12]" aria-hidden="true" />
                  <span className="text-[10px] font-black hidden sm:inline">SFX ON</span>
                  {/* Retro Equalizer */}
                  <div className="flex items-end gap-0.5 h-2.5" aria-hidden="true">
                    <span className="w-1 bg-[#17130F] animate-[pulse_0.6s_ease-in-out_infinite] h-2" />
                    <span className="w-1 bg-[#17130F] animate-[pulse_0.4s_ease-in-out_infinite] h-3" />
                    <span className="w-1 bg-[#17130F] animate-[pulse_0.8s_ease-in-out_infinite] h-1.5" />
                  </div>
                </>
              ) : (
                <>
                  <VolumeX className="w-3.5 h-3.5 text-stone-400" aria-hidden="true" />
                  <span className="text-[10px] font-bold hidden sm:inline">MUTED</span>
                </>
              )}
            </button>

            {/* Mobile Navigation Toggle Button (< 768px) */}
            <button
              onClick={() => {
                soundEngine.playClick();
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              className="md:hidden p-2 rounded-md bg-white text-[#17130F] border-2 border-[#17130F] shadow-[2px_2px_0px_#17130F] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all focus-visible:ring-2 focus-visible:ring-[#F47721] focus-visible:outline-none"
              aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4 text-[#F47721]" aria-hidden="true" />
              ) : (
                <Menu className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Folder-Style Navigation Tabs (>= 768px) */}
      <div className="hidden md:flex justify-center -mt-px pointer-events-none">
        <nav
          aria-label="Desktop Folder Navigation"
          className="flex items-center gap-1.5 pointer-events-auto px-4 pt-1"
        >
          {navItems.map((item) => {
            const isActive = activeZone === item.zone;
            return (
              <button
                key={item.id}
                onClick={() => {
                  soundEngine.playClick();
                  onNavigateZone(item.zone);
                }}
                className={`px-4 py-1.5 rounded-t-lg font-mono text-xs tracking-wider transition-all duration-150 border-2 border-[#17130F] cursor-pointer focus-visible:ring-2 focus-visible:ring-[#F47721] focus-visible:outline-none flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-[#F47721] text-white font-black shadow-[3px_3px_0px_#17130F] -translate-y-1'
                    : 'bg-[#FFF8ED] text-[#17130F] font-bold shadow-[2px_2px_0px_#17130F] hover:bg-[#FFD84A] hover:-translate-y-0.5'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                <Folder className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Mobile Navigation Dropdown (< 768px) */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-label="Mobile Navigation Menu"
          className="md:hidden bg-[#FFF2DA] border-b-2 border-[#17130F] px-4 py-4 shadow-[0_6px_0px_#17130F] animate-in fade-in slide-in-from-top-2"
        >
          <div className="text-[11px] font-mono text-[#C94D12] uppercase font-bold tracking-wider mb-2 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>SELECT WORKSPACE DOSSIER:</span>
          </div>
          <nav aria-label="Mobile Navigation Links" className="grid grid-cols-2 gap-2 font-mono text-xs">
            {navItems.map((item) => {
              const isActive = activeZone === item.zone;
              return (
                <button
                  key={item.id}
                  onClick={() => handleMobileSelect(item.zone)}
                  className={`px-3 py-2.5 rounded-lg text-left transition-all border-2 border-[#17130F] font-bold flex items-center justify-between ${
                    isActive
                      ? 'bg-[#F47721] text-white shadow-[2px_2px_0px_#17130F]'
                      : 'bg-white text-[#17130F] hover:bg-[#FFD84A] shadow-[2px_2px_0px_#17130F]'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="w-2 h-2 rounded-full bg-[#FFD84A]" aria-hidden="true" />}
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
