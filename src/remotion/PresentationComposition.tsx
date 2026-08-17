import React from 'react';
import { Sequence, useCurrentFrame, useVideoConfig, AbsoluteFill, Audio, staticFile } from 'remotion';
import type { Slide as SlideType } from '@/store/useEditorStore';

interface PresentationProps {
  slides: SlideType[];
}

export const PresentationComposition: React.FC<PresentationProps> = ({ slides }) => {
  const { fps } = useVideoConfig();
  const framesPerSlide = fps * 5; // 5 seconds per slide

  return (
    <AbsoluteFill style={{ backgroundColor: 'black' }}>
      {slides.map((slide, index) => {
        return (
          <Sequence
            key={slide.id}
            from={index * framesPerSlide}
            durationInFrames={framesPerSlide}
          >
            <AbsoluteFill style={{ backgroundColor: slide.background }}>
              {slide.elements.map(el => (
                <div
                  key={el.id}
                  style={{
                    position: 'absolute',
                    left: el.x,
                    top: el.y,
                    width: el.width,
                    height: el.height,
                    transform: el.styles?.transform?.includes('translate(-50%, -50%)') 
                      ? 'translate(-50%, -50%)' 
                      : 'none',
                    ...el.styles
                  }}
                >
                  {el.type === 'text' && (
                    <div style={{ width: '100%', height: '100%', textAlign: el.styles.textAlign as any || 'center', whiteSpace: 'pre-wrap' }}>
                      {el.content}
                    </div>
                  )}
                  {el.type === 'image' && (
                    <img 
                      src={el.content} 
                      alt="" 
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                    />
                  )}
                  {el.type === 'shape' && (
                    <div style={{ width: '100%', height: '100%' }} />
                  )}
                </div>
              ))}
            </AbsoluteFill>
          </Sequence>
        );
      })}
      {/* Cinematic Background Audio */}
      <Audio src={staticFile("assets/audio/background.mp3")} />
    </AbsoluteFill>
  );
};
