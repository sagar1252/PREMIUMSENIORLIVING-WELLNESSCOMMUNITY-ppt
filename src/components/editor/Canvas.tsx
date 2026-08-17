import React, { useRef, useEffect, useState } from 'react';
import { useEditorStore } from '@/store/useEditorStore';
import { gsap } from 'gsap';
import { cn } from '@/lib/utils';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { WebGLBackground } from './WebGLBackground';
import { TextReveal } from '../animations/TextReveal';
import { MouseParallax } from '../animations/MouseParallax';
import { KenBurnsImage } from '../animations/KenBurnsImage';

export const Canvas = () => {
  const { slides, currentSlideId, selectedElementIds, selectElement, setCurrentSlideId } = useEditorStore();
  const currentSlide = slides.find(s => s.id === currentSlideId);
  const canvasRef = useRef<HTMLDivElement>(null);
  const elementsRef = useRef<Record<string, HTMLDivElement | null>>({});

  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState({ x: 1, y: 1 });

  useEffect(() => {
    const updateScale = () => {
      setTimeout(() => {
        if (containerRef.current) {
          const isFullscreen = document.fullscreenElement !== null;
          let width, height;
          
          if (isFullscreen) {
            width = window.innerWidth;
            height = window.innerHeight;
          } else {
            const rect = containerRef.current.getBoundingClientRect();
            width = rect.width;
            height = rect.height;
          }
          
          const paddingMultiplier = isFullscreen ? 1.0 : 0.95;
          const scaleX = (width * paddingMultiplier) / 1280;
          const scaleY = (height * paddingMultiplier) / 720;
          
          if (isFullscreen) {
            // Fill the screen perfectly without letterboxing
            setScale({ x: scaleX, y: scaleY });
          } else {
            // Keep aspect ratio uniform in the editor
            const s = Math.min(scaleX, scaleY);
            setScale({ x: s, y: s });
          }
        }
      }, 100);
    };
    updateScale();
    window.addEventListener('resize', updateScale);
    document.addEventListener('fullscreenchange', updateScale);
    return () => {
      window.removeEventListener('resize', updateScale);
      document.removeEventListener('fullscreenchange', updateScale);
    };
  }, []);

  const currentIndex = slides.findIndex(s => s.id === currentSlideId);
  const hasNext = currentIndex < slides.length - 1;
  const hasPrev = currentIndex > 0;

  const handleNextSlide = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (hasNext) setCurrentSlideId(slides[currentIndex + 1].id);
  };

  const handlePrevSlide = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (hasPrev) setCurrentSlideId(slides[currentIndex - 1].id);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is typing in an input or contenteditable
      const target = e.target as HTMLElement;
      if (target.isContentEditable || target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') return;

      if (e.key === 'ArrowRight' || e.key === ' ') {
        if (hasNext) setCurrentSlideId(slides[currentIndex + 1].id);
      } else if (e.key === 'ArrowLeft') {
        if (hasPrev) setCurrentSlideId(slides[currentIndex - 1].id);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, slides, hasNext, hasPrev, setCurrentSlideId]);

  useEffect(() => {
    if (canvasRef.current && currentSlide) {
      // Subtle reveal animation for the canvas when slide changes
      gsap.fromTo(canvasRef.current, 
        { opacity: 0.8, scale: 0.98 },
        { opacity: 1, scale: 1, duration: 0.6, ease: "power3.out" }
      );

      // Play GSAP Motion Effects on current slide
      currentSlide.elements.forEach((el, index) => {
        const domEl = elementsRef.current[el.id];
        if (!domEl) return;
        
        // Removed buggy continuous rotation on all shape elements

        // Ken Burns motion for image elements
        if (el.type === 'image') {
          gsap.fromTo(domEl,
            { scale: 1.15, opacity: 0, y: 20 },
            { scale: 1, opacity: 1, y: 0, duration: 1.2, delay: index * 0.15, ease: "power3.out" }
          );
        } else {
          // Staggered motion reveal for text and containers
          gsap.fromTo(domEl,
            { opacity: 0, y: 35, scale: 0.96 },
            { opacity: 1, y: 0, scale: 1, duration: 0.9, delay: index * 0.12, ease: "power4.out" }
          );
        }
      });
    }
  }, [currentSlideId]);

  if (!currentSlide) return <div className="flex-1 flex items-center justify-center bg-black">No slide selected</div>;

  return (
    <div ref={containerRef} className="flex-1 bg-zinc-950 flex items-center justify-center overflow-hidden relative p-8 present-canvas-wrapper group">
      {/* Mesh/Aurora Background placeholder for the editor workspace */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-900 via-black to-black -z-10" />
      
      {/* Presentation Navigation Controls (Visible on Hover in both Editor and Present mode) */}
      {hasPrev && (
        <button 
          onClick={handlePrevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-50 p-3 bg-black/40 hover:bg-black/80 border border-white/10 rounded-full text-white/70 hover:text-white backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all shadow-2xl"
        >
          <ChevronLeft size={32} />
        </button>
      )}
      
      {hasNext && (
        <button 
          onClick={handleNextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-50 p-3 bg-black/40 hover:bg-black/80 border border-white/10 rounded-full text-white/70 hover:text-white backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all shadow-2xl"
        >
          <ChevronRight size={32} />
        </button>
      )}

      {/* Persistent WebGL Background Engine */}
      <WebGLBackground />

      {/* Scaling Wrapper for Responsiveness */}
      <div style={{ transform: `scale(${scale.x}, ${scale.y})`, transformOrigin: 'center' }}>
        {/* The actual slide area */}
        <div 
          ref={canvasRef}
          className="rounded-lg shadow-2xl overflow-hidden relative border border-white/5 present-canvas-container"
          style={{ 
            width: '1280px', 
            height: '720px', 
            // Background is handled by WebGL now, but keep a transparent fallback
            backgroundColor: 'transparent',
          }}
        >
          <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0, scale: 0.98, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 1.02, filter: 'blur(10px)' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
            style={{ background: currentSlide.background }}
          >
            {/* Render elements */}
            {currentSlide.elements.map((el, index) => {
          const isSelected = selectedElementIds.includes(el.id);
          
          // Extract transform style to apply to outer container
          const elementTransform = el.styles?.transform || 'none';
          const safeStyles = { ...el.styles };
          delete safeStyles.transform; // We apply this to the outer wrapper instead

          return (
            <div 
              key={el.id}
              className="absolute pointer-events-none"
              style={{ 
                left: el.x, 
                top: el.y, 
                width: el.width, 
                height: el.height,
                transform: elementTransform,
                zIndex: isSelected ? 50 : 1
              }}
            >
              {/* GSAP Motion Wrapper (Clean Transform State) */}
              <div
                ref={elRef => elementsRef.current[el.id] = elRef}
                className="w-full h-full pointer-events-none"
              >
                {/* Rotation Wrapper with Parallax */}
                <MouseParallax 
                  className="w-full h-full pointer-events-none" 
                  style={{ transform: `rotate(${el.rotation || 0}deg)` }}
                  depth={el.type === 'image' ? 0.02 : el.type === 'text' ? 0.06 : 0.04}
                >
                  {/* Content & Styling Wrapper */}
                  <div
                    className={cn(
                      "w-full h-full cursor-move transition-shadow duration-200 pointer-events-auto",
                      isSelected ? "ring-2 ring-blue-500 shadow-lg" : "hover:ring-1 hover:ring-white/30"
                    )}
                    onClick={(e) => {
                      e.stopPropagation();
                      selectElement(el.id);
                    }}
                    style={safeStyles}
                  >
                    {el.type === 'text' ? (
                      <TextReveal 
                        text={el.content}
                        className="w-full h-full outline-none whitespace-pre-wrap flex flex-col" 
                        style={{ 
                          textAlign: (el.styles.textAlign as any) || 'center',
                          justifyContent: (el.styles.justifyContent as any) || 'flex-start'
                        }}
                        isEditing={isSelected}
                        delay={0.1 * index}
                      />
                    ) : el.type === 'image' ? (
                      // Only apply Ken Burns to background images (1280x720) to prevent small logos from scaling wildly
                      el.width === 1280 && el.height === 720 ? (
                        el.content.endsWith('.mp4') || el.content.endsWith('.webm') ? (
                          <video
                            src={el.content}
                            autoPlay
                            loop
                            muted
                            playsInline
                            className={cn("w-full h-full object-cover pointer-events-none", (el.styles as any)?.boxShadow === 'none' ? '' : 'rounded-lg shadow-2xl')}
                          />
                        ) : (
                          <KenBurnsImage 
                            src={el.content} 
                            className={cn("w-full h-full pointer-events-none", (el.styles as any)?.boxShadow === 'none' ? '' : 'rounded-lg shadow-2xl')}
                          />
                        )
                      ) : (
                        el.content.endsWith('.mp4') || el.content.endsWith('.webm') ? (
                          <video
                            src={el.content}
                            autoPlay
                            loop
                            muted
                            playsInline
                            className={cn("w-full h-full object-cover pointer-events-none", (el.styles as any)?.boxShadow === 'none' ? '' : 'rounded-lg shadow-2xl')}
                          />
                        ) : (
                          <img 
                            src={el.content} 
                            alt="Presentation visual" 
                            className={cn("w-full h-full object-cover pointer-events-none", (el.styles as any)?.boxShadow === 'none' ? '' : 'rounded-lg shadow-2xl')}
                          />
                        )
                      )
                    ) : el.type === 'shape' ? (
                      el.content ? (
                        <div dangerouslySetInnerHTML={{ __html: el.content }} className="w-full h-full flex items-center justify-start [&>svg]:w-full [&>svg]:h-full text-white" />
                      ) : (
                        <div className="w-full h-full" />
                      )
                    ) : null}
                  </div>
                </MouseParallax>
              </div>
            </div>
          );
        })}
          </motion.div>
        </AnimatePresence>
      </div>
      </div>
    </div>
  );
};
