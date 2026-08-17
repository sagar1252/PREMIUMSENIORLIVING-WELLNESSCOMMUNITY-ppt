import React, { useState } from 'react';
import { Player } from '@remotion/player';
import { PresentationComposition } from '../../remotion/PresentationComposition';
import { useEditorStore } from '../../store/useEditorStore';
import { X, Download, Loader2 } from 'lucide-react';
import { MagneticButton } from '../animations/MagneticButton';

interface VideoExportModalProps {
  onClose: () => void;
}

export const VideoExportModal: React.FC<VideoExportModalProps> = ({ onClose }) => {
  const { slides } = useEditorStore();
  const [isExporting, setIsExporting] = useState(false);

  // 5 seconds per slide at 30 fps
  const durationInFrames = slides.length * 5 * 30;

  const handleExport = async () => {
    setIsExporting(true);
    // In a real application, this would send the composition data to a Node server running Remotion
    // For this client-side demo, we simulate a fast cloud export delay
    setTimeout(() => {
      setIsExporting(false);
      alert('Video export successfully generated! (Simulated)');
      onClose();
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-8">
      <div className="bg-[#111] border border-white/10 shadow-2xl rounded-2xl w-full max-w-5xl overflow-hidden flex flex-col relative">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-white/5 bg-white/[0.02]">
          <h2 className="text-sm font-semibold text-white/90">Remotion Video Export (1080p 30FPS)</h2>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/70">
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="flex flex-col md:flex-row bg-[#080808]">
          {/* Player Area */}
          <div className="flex-1 p-6 flex items-center justify-center bg-black">
            <div className="rounded-lg overflow-hidden shadow-2xl border border-white/10 w-full max-w-[700px] aspect-video">
              <Player
                component={PresentationComposition}
                inputProps={{ slides }}
                durationInFrames={durationInFrames}
                compositionWidth={1920}
                compositionHeight={1080}
                fps={30}
                style={{
                  width: '100%',
                  height: '100%',
                }}
                controls
                autoPlay
                loop
              />
            </div>
          </div>

          {/* Settings Area */}
          <div className="w-full md:w-80 border-l border-white/5 p-6 space-y-6">
            <div className="space-y-4">
              <div>
                <label className="text-xs text-white/50 block mb-1">Resolution</label>
                <div className="bg-white/5 border border-white/10 rounded-lg p-2.5 text-sm text-white/90">
                  1920 x 1080 (1080p)
                </div>
              </div>
              <div>
                <label className="text-xs text-white/50 block mb-1">Framerate</label>
                <div className="bg-white/5 border border-white/10 rounded-lg p-2.5 text-sm text-white/90">
                  30 FPS
                </div>
              </div>
              <div>
                <label className="text-xs text-white/50 block mb-1">Duration</label>
                <div className="bg-white/5 border border-white/10 rounded-lg p-2.5 text-sm text-amber-400 font-mono">
                  {(durationInFrames / 30).toFixed(1)} Seconds
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/5">
              <MagneticButton
                onClick={handleExport}
                disabled={isExporting}
                className="w-full py-3 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-black font-semibold rounded-xl transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:shadow-[0_0_30px_rgba(245,158,11,0.5)] disabled:opacity-50"
              >
                {isExporting ? <Loader2 size={18} className="animate-spin" /> : <Download size={18} />}
                {isExporting ? 'Rendering Video...' : 'Export MP4'}
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
