import React from 'react';
import { useEditorStore } from '@/store/useEditorStore';

import { MagneticButton } from '../animations/MagneticButton';

export const SidebarRight = () => {
  const { selectedElementIds } = useEditorStore();

  return (
    <div className="w-80 border-l border-white/5 bg-black/30 backdrop-blur-3xl shadow-[-10px_0_30px_rgba(0,0,0,0.5)] flex flex-col h-[calc(100vh-4rem)]">
      <div className="p-5 border-b border-white/5 bg-white/[0.02]">
        <span className="font-medium text-sm text-foreground/80">Properties</span>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4">
        {selectedElementIds.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center text-foreground/40 space-y-2">
            <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
            </div>
            <p className="text-sm">Select an element to<br/>edit its properties</p>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Placeholder for properties panel */}
            <div className="space-y-3">
              <h3 className="text-xs font-semibold text-foreground/50 uppercase tracking-wider">Design</h3>
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1.5">
                  <label className="text-xs text-foreground/60">X Position</label>
                  <input type="text" className="w-full bg-black/20 border border-white/10 rounded-md px-3 py-1.5 text-sm focus:outline-none focus:border-blue-500" placeholder="0" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-foreground/60">Y Position</label>
                  <input type="text" className="w-full bg-black/20 border border-white/10 rounded-md px-3 py-1.5 text-sm focus:outline-none focus:border-blue-500" placeholder="0" />
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-[10px] font-bold text-amber-500/80 uppercase tracking-widest">Animation Engine</h3>
              <MagneticButton className="w-full py-2.5 bg-gradient-to-b from-white/10 to-white/5 hover:from-white/15 hover:to-white/10 border border-white/10 rounded-xl text-sm font-medium transition-all flex items-center justify-center gap-2 shadow-[0_4px_15px_rgba(0,0,0,0.2)]">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                Add Timeline Animation
              </MagneticButton>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
