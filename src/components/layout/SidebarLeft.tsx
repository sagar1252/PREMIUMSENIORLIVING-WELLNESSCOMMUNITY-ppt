import React from 'react';
import { useEditorStore } from '@/store/useEditorStore';
import { Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

export const SidebarLeft = () => {
  const { slides, currentSlideId, setCurrentSlideId, addSlide } = useEditorStore();

  return (
    <div className="w-64 border-r border-white/10 bg-black/40 backdrop-blur-md flex flex-col h-[calc(100vh-3.5rem)]">
      <div className="p-4 border-b border-white/10 flex items-center justify-between">
        <span className="font-medium text-sm text-foreground/80">Slides</span>
        <button 
          onClick={addSlide}
          className="p-1.5 hover:bg-white/10 rounded-md transition-colors text-foreground/60 hover:text-foreground"
        >
          <Plus size={16} />
        </button>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {slides.map((slide, index) => (
          <div 
            key={slide.id}
            onClick={() => setCurrentSlideId(slide.id)}
            className={cn(
              "group relative aspect-video rounded-lg border border-white/10 bg-zinc-900/80 cursor-pointer overflow-hidden transition-all duration-300 flex flex-col justify-between p-3",
              currentSlideId === slide.id ? "ring-2 ring-amber-500 border-transparent shadow-[0_0_15px_rgba(212,175,55,0.4)]" : "hover:border-white/30"
            )}
            style={{ background: slide.background }}
          >
            <div className="flex items-center justify-between w-full z-10">
              <div className="w-5 h-5 rounded bg-black/60 backdrop-blur-md flex items-center justify-center text-xs font-mono text-amber-400 font-bold border border-amber-500/30">
                {index + 1}
              </div>
              <span className="text-[10px] uppercase font-bold tracking-wider text-white/70 truncate max-w-[120px]">
                {slide.title || `Slide ${index + 1}`}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
