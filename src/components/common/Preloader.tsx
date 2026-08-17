import React, { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';

export const Preloader: React.FC<{ onComplete?: () => void }> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    // 0 to 100% counter
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + Math.floor(Math.random() * 8) + 4;
      });
    }, 40);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      // Cinematic GSAP Exit Curtain Animation
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          onComplete: () => {
            if (onComplete) onComplete();
          }
        });

        tl.to(textRef.current, { opacity: 0, y: -20, duration: 0.4 })
          .to(logoRef.current, { scale: 1.3, opacity: 0, duration: 0.5, ease: 'power2.in' }, '-=0.2')
          .to(containerRef.current, {
            yPercent: -100,
            duration: 0.9,
            ease: 'power4.inOut'
          });
      }, containerRef);

      return () => ctx.revert();
    }
  }, [progress, onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999] bg-[#070a0e] text-white flex flex-col items-center justify-center overflow-hidden font-sans select-none"
    >
      {/* Subtle Ambient Radial Glow */}
      <div className="absolute w-[600px] h-[600px] rounded-full bg-amber-500/10 blur-[120px] pointer-events-none" />

      {/* Circulating Rotating Circle Graphic from Fortune folder */}
      <div className="relative mb-8 flex items-center justify-center">
        <img
          ref={logoRef}
          src="/assets/images/logo.gif"
          alt="Fortune Circulating Logo"
          className="w-32 h-32 object-contain filter drop-shadow-[0_0_25px_rgba(197,160,89,0.7)]"
        />
        {/* Ring Orbit Indicator */}
        <div className="absolute inset-0 rounded-full border border-amber-500/30 animate-ping opacity-25" />
      </div>

      {/* Brand Title */}
      <div ref={textRef} className="text-center z-10 px-4">
        <h2 className="text-amber-400 text-xs tracking-[0.4em] uppercase font-mono font-semibold mb-2">
          FORTUNE ONE
        </h2>
        <h1 className="text-white text-2xl md:text-3xl font-serif-luxury tracking-wide font-bold mb-6">
          PRESENTATION PLATFORM
        </h1>

        {/* Counter Percentage */}
        <div className="flex items-center justify-center gap-3">
          <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-amber-600 via-amber-400 to-amber-200 transition-all duration-75 ease-out shadow-[0_0_12px_rgba(197,160,89,0.8)]"
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
          <span className="font-mono text-amber-400 font-bold text-sm w-12 text-right">
            {Math.min(progress, 100)}%
          </span>
        </div>
      </div>
    </div>
  );
};
