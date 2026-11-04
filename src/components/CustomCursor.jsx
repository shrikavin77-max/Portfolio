import React, { useEffect, useState, useRef } from 'react';

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [cursorText, setCursorText] = useState('');
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  const mousePos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });

  useEffect(() => {
    // Only activate cursor if device supports hover and user has not requested reduced motion
    if (window.matchMedia('(hover: none)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const handleMouseMove = (e) => {
      mousePos.current.x = e.clientX;
      mousePos.current.y = e.clientY;
      if (!visible) setVisible(true);

      const target = e.target;
      const interactiveEl = target.closest('button, a, input, textarea, select, [role="button"], .cursor-pointer');
      const textEl = target.closest('[data-cursor-text]');

      setHovered(!!interactiveEl);
      setCursorText(textEl ? textEl.getAttribute('data-cursor-text') : '');
    };

    const handleMouseLeave = () => {
      setVisible(false);
    };

    let animationId;
    const updateCursor = () => {
      // Direct positioning for center dot
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mousePos.current.x}px, ${mousePos.current.y}px, 0)`;
      }

      // Smooth lerp for outer retro reticle ring
      ringPos.current.x += (mousePos.current.x - ringPos.current.x) * 0.22;
      ringPos.current.y += (mousePos.current.y - ringPos.current.y) * 0.22;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0)`;
      }

      animationId = requestAnimationFrame(updateCursor);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    animationId = requestAnimationFrame(updateCursor);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationId);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden hidden md:block">
      {/* Center retro dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2.5 h-2.5 -ml-1.5 -mt-1.5 rounded-full bg-[#F47721] border border-[#17130F] pointer-events-none transition-transform duration-75 ease-out"
      />

      {/* Trailing retro crosshair reticle */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 -ml-4 -mt-4 rounded-full pointer-events-none transition-all duration-150 border-2 border-[#17130F] flex items-center justify-center ${
          hovered
            ? 'w-12 h-12 -ml-6 -mt-6 bg-[#FFD84A]/30 scale-125 border-dashed border-[#F47721]'
            : 'w-8 h-8 bg-transparent'
        }`}
      >
        {/* Subtle retro crosshairs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -mt-1 w-0.5 h-1.5 bg-[#17130F]" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 -mb-1 w-0.5 h-1.5 bg-[#17130F]" />
        <div className="absolute left-0 top-1/2 -translate-y-1/2 -ml-1 h-0.5 w-1.5 bg-[#17130F]" />
        <div className="absolute right-0 top-1/2 -translate-y-1/2 -mr-1 h-0.5 w-1.5 bg-[#17130F]" />

        {/* Contextual Floating Text Pill (e.g. VIEW / OPEN) */}
        {cursorText && (
          <div className="absolute left-10 -top-2 px-2 py-0.5 rounded bg-[#17130F] text-[#FFF2DA] font-mono text-[9px] font-black tracking-wider uppercase shadow-[2px_2px_0px_#F47721] whitespace-nowrap">
            {cursorText} ↗
          </div>
        )}
      </div>
    </div>
  );
}
