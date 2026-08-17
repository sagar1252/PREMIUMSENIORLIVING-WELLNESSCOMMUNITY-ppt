import React, { useState } from 'react'
import { Toolbar } from './components/layout/Toolbar'
import { SidebarLeft } from './components/layout/SidebarLeft'
import { SidebarRight } from './components/layout/SidebarRight'
import { Canvas } from './components/editor/Canvas'
import { Preloader } from './components/common/Preloader'
import { ReactLenis } from 'lenis/react'
import { useEditorStore } from './store/useEditorStore'

function App() {
  const [loading, setLoading] = useState(true);
  const audioRef = React.useRef<HTMLAudioElement>(null);
  const isAudioPlaying = useEditorStore((state) => state.isAudioPlaying);
  const audioVolume = useEditorStore((state) => state.audioVolume);

  React.useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = audioVolume;
      if (isAudioPlaying) {
        audioRef.current.play().catch(e => console.log('Audio autoplay blocked', e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isAudioPlaying, audioVolume]);

  return (
    <ReactLenis root options={{ lerp: 0.08, smoothWheel: true }}>
    <div className="h-screen w-screen bg-zinc-950 text-white overflow-hidden flex flex-col font-sans">
      <audio ref={audioRef} src="/assets/audio/background.mp3" loop />
      {loading && <Preloader onComplete={() => setLoading(false)} />}
      <div className="hide-on-present">
        <Toolbar />
      </div>
      <div className="flex flex-1 overflow-hidden">
        <div className="hide-on-present flex">
          <SidebarLeft />
        </div>
        <Canvas />
        <div className="hide-on-present flex">
          <SidebarRight />
        </div>
      </div>
    </div>
    </ReactLenis>
  )
}

export default App
