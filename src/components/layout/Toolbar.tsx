import React, { useState } from 'react';
import { 
  Plus, 
  Wand2, 
  Save, 
  Video, 
  Presentation,
  Download,
  FileText,
  Loader2,
  CheckCircle2,
  Volume2,
  VolumeX,
  Undo,
  Redo,
  Share2
} from 'lucide-react';
import { useEditorStore } from '../../store/useEditorStore';
import { exportToPPTX, exportToPDF, exportToVideo } from '../../utils/exportUtils';
import { MagneticButton } from '../animations/MagneticButton';
import { VideoExportModal } from './VideoExportModal';

export const Toolbar = () => {
  const { slides, setCurrentSlideId, addSlide, isAudioPlaying, toggleAudio } = useEditorStore();
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [isExportingPPT, setIsExportingPPT] = useState(false);
  const [isExportingPDF, setIsExportingPDF] = useState(false);
  const [isExportingVideo, setIsExportingVideo] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleExportPPT = async () => {
    try {
      setIsExportingPPT(true);
      const canvasEl = document.querySelector('.aspect-video') as HTMLElement;
      if (!canvasEl) {
        alert('Canvas viewport not found');
        return;
      }
      await exportToPPTX(canvasEl, setCurrentSlideId, slides, (msg) => {
        setStatusMessage(msg);
      });
      setStatusMessage('PPT Export Completed!');
      setTimeout(() => setStatusMessage(null), 3000);
    } catch (err) {
      console.error(err);
      setStatusMessage('PPT Export failed.');
      setTimeout(() => setStatusMessage(null), 3000);
    } finally {
      setIsExportingPPT(false);
    }
  };

  const handleExportPDF = async () => {
    try {
      setIsExportingPDF(true);
      const canvasEl = document.querySelector('.aspect-video') as HTMLElement;
      if (!canvasEl) {
        alert('Canvas viewport not found');
        return;
      }
      await exportToPDF(canvasEl, setCurrentSlideId, slides, (msg) => {
        setStatusMessage(msg);
      });
      setStatusMessage('PDF Export Completed!');
      setTimeout(() => setStatusMessage(null), 3000);
    } catch (err) {
      console.error(err);
      setStatusMessage('PDF Export failed.');
      setTimeout(() => setStatusMessage(null), 3000);
    } finally {
      setIsExportingPDF(false);
    }
  };

  const handleExportVideo = () => {
    setShowVideoModal(true);
  };

  const handlePresent = () => {
    if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen();
      // Auto-start audio for cinematic experience
      if (!isAudioPlaying) {
        toggleAudio();
      }
      // Start from first slide!
      if (slides.length > 0) {
        setCurrentSlideId(slides[0].id);
      }
    }
  };

  const isBusy = isExportingPPT || isExportingPDF || isExportingVideo;

  return (
    <div className="h-16 border-b border-white/5 bg-black/40 backdrop-blur-2xl flex items-center justify-between px-6 sticky top-0 z-50 shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
      {/* Left: Brand Logo & Title (Hidden per user request) */}
      <div className="flex items-center gap-3 invisible w-32">
        {/* <img src="/assets/images/logo.png" alt="Fortune One Logo" className="h-8 object-contain" />
        <span className="font-semibold text-xs tracking-widest uppercase text-amber-400 font-serif-luxury hidden lg:inline">
          FORTUNE ONE
        </span> */}
      </div>

      {/* Toast Notification */}
      {statusMessage && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 bg-zinc-900/95 text-amber-400 border border-amber-500/50 px-5 py-2.5 rounded-full text-xs font-mono flex items-center gap-2 shadow-2xl backdrop-blur-lg animate-bounce">
          <CheckCircle2 size={16} />
          <span>{statusMessage}</span>
        </div>
      )}

      {/* Middle Tools */}
      <div className="flex items-center gap-2 bg-white/5 p-1.5 rounded-2xl border border-white/10 shadow-inner">
        <MagneticButton 
          onClick={addSlide}
          className="p-2 px-3 hover:bg-white/10 rounded-xl transition-colors flex items-center gap-2 text-sm text-white/80 hover:text-white"
        >
          <Plus size={16} />
          <span className="hidden sm:inline">New Slide</span>
        </MagneticButton>
        <div className="w-px h-5 bg-white/10 mx-1" />
        <MagneticButton className="p-2 hover:bg-white/10 rounded-full text-white/60 hover:text-white transition-colors" title="Undo">
          <Undo size={16} />
        </MagneticButton>
        <MagneticButton className="p-2 hover:bg-white/10 rounded-full text-white/60 hover:text-white transition-colors" title="Redo">
          <Redo size={16} />
        </MagneticButton>
        
        <div className="flex items-center gap-2 px-2 border-l border-white/10 ml-1">
          <MagneticButton 
            className="p-2 hover:bg-white/10 rounded-full text-white/60 hover:text-white transition-colors" 
            title="Toggle Audio"
            onClick={toggleAudio}
          >
            {isAudioPlaying ? <Volume2 size={16} className="text-amber-400" /> : <VolumeX size={16} />}
          </MagneticButton>
          
          <input 
            type="range" 
            min="0" max="1" step="0.01" 
            value={useEditorStore((state) => state.audioVolume)} 
            onChange={(e) => useEditorStore.getState().setAudioVolume(parseFloat(e.target.value))}
            className="w-16 h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-amber-400"
            title="Volume"
          />
        </div>

        {/* <div className="w-px h-5 bg-white/10 mx-1" />
        <MagneticButton className="p-2 px-3 hover:bg-white/10 rounded-xl transition-colors flex items-center gap-2 text-sm bg-amber-500/10 text-amber-400 hover:bg-amber-500/20 border border-amber-500/20 shadow-[0_0_15px_rgba(245,158,11,0.15)]">
          <Wand2 size={16} />
          <span className="hidden sm:inline">AI Generate</span>
        </MagneticButton>
        <MagneticButton className="p-2 px-3 hover:bg-white/10 rounded-xl transition-colors text-white/80 hover:text-white" title="Save">
          <Save size={16} />
        </MagneticButton> */}
      </div>

      {/* Right Export Action Buttons */}
      <div className="flex items-center gap-2">
        {/* Export actions hidden per user request */}
        {/* 
        <MagneticButton 
          onClick={handleShare}
          className="p-2 px-3 hover:bg-white/10 rounded-xl transition-colors flex items-center gap-2 text-sm text-blue-400 border border-blue-500/20 bg-blue-500/10 hover:bg-blue-500/20"
        >
          {isCopied ? <CheckCircle2 size={16} /> : <Share2 size={16} />}
          <span className="hidden sm:inline">{isCopied ? "Copied!" : "Share Link"}</span>
        </MagneticButton>

        <MagneticButton 
          onClick={handleExportPDF}
          disabled={isBusy}
          className="p-2.5 px-3 hover:bg-white/10 rounded-xl transition-colors text-white/90 hover:text-white flex items-center gap-1.5 text-xs font-medium border border-white/10 bg-white/5 disabled:opacity-50 hover:shadow-[0_0_15px_rgba(255,255,255,0.05)]"
        >
          {isExportingPDF ? <Loader2 size={15} className="animate-spin text-amber-400" /> : <FileText size={15} />}
          <span className="hidden lg:inline">{isExportingPDF ? 'PDF...' : 'Export PDF'}</span>
        </MagneticButton>

        <MagneticButton 
          onClick={handleExportVideo}
          disabled={isBusy}
          className="p-2.5 px-3 hover:bg-white/10 rounded-xl transition-colors text-white/90 hover:text-white flex items-center gap-1.5 text-xs font-medium border border-white/10 bg-white/5 disabled:opacity-50 hover:shadow-[0_0_15px_rgba(255,255,255,0.05)]"
        >
          {isExportingVideo ? <Loader2 size={15} className="animate-spin text-amber-400" /> : <Video size={15} />}
          <span className="hidden lg:inline">{isExportingVideo ? 'Video...' : 'Export Video'}</span>
        </MagneticButton>

        <MagneticButton 
          onClick={handleExportPPT}
          disabled={isBusy}
          className="p-2.5 px-4 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-black font-semibold rounded-xl transition-all flex items-center gap-1.5 text-xs shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:shadow-[0_0_30px_rgba(245,158,11,0.5)] disabled:opacity-50"
        >
          {isExportingPPT ? <Loader2 size={15} className="animate-spin" /> : <Download size={15} />}
          <span className="hidden sm:inline">{isExportingPPT ? 'PPT...' : 'Export PPT'}</span>
        </MagneticButton>

        <div className="w-px h-6 bg-white/10 mx-2" />
        */}

        {/* Present Button */}
        <MagneticButton 
          onClick={handlePresent}
          className="p-2.5 px-5 bg-white text-black hover:bg-gray-200 rounded-xl transition-all flex items-center gap-2 text-sm font-semibold shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] hover:scale-105"
        >
          <Presentation size={16} />
          <span className="hidden sm:inline">Present</span>
        </MagneticButton>
      </div>

      {showVideoModal && <VideoExportModal onClose={() => setShowVideoModal(false)} />}
    </div>
  );
};
