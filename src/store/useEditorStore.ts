import { create } from 'zustand'
import { defaultSlides } from './defaultSlides'

export type ElementType = 'text' | 'image' | 'shape' | 'chart' | 'video' | 'audio';

export interface SlideElement {
  id: string;
  type: ElementType;
  x: number | string;
  y: number | string;
  width: number | string;
  height: number | string;
  rotation: number;
  content: string; // text content, image URL, etc.
  styles: Record<string, any>;
  animations: any[];
}

export interface Slide {
  id: string;
  title?: string;
  background: string;
  transition: string;
  elements: SlideElement[];
}

interface EditorState {
  slides: Slide[];
  currentSlideId: string | null;
  selectedElementIds: string[];
  addSlide: () => void;
  setCurrentSlideId: (id: string) => void;
  addElement: (slideId: string, element: Omit<SlideElement, 'id'>) => void;
  updateElement: (slideId: string, elementId: string, updates: Partial<SlideElement>) => void;
  selectElement: (id: string, multi?: boolean) => void;
  clearSelection: () => void;
  isAudioPlaying: boolean;
  audioVolume: number;
  toggleAudio: () => void;
  setAudioVolume: (volume: number) => void;
}

const generateId = () => Math.random().toString(36).substr(2, 9);

export const useEditorStore = create<EditorState>((set) => ({
  slides: defaultSlides,
  currentSlideId: defaultSlides[0]?.id || null,
  selectedElementIds: [],
  isAudioPlaying: false,
  audioVolume: 0.5,
  toggleAudio: () => set((state) => ({ isAudioPlaying: !state.isAudioPlaying })),
  setAudioVolume: (volume) => set({ audioVolume: volume }),
  addSlide: () => set((state) => {
    const newSlide: Slide = {
      id: `slide-${generateId()}`,
      title: `Slide ${state.slides.length + 1}`,
      elements: [],
      background: '#0d1217',
      transition: 'fade',
    };
    return { 
      slides: [...state.slides, newSlide],
      currentSlideId: newSlide.id
    };
  }),

  setCurrentSlideId: (id) => set({ currentSlideId: id }),

  addElement: (slideId, element) => set((state) => ({
    slides: state.slides.map(slide => 
      slide.id === slideId 
        ? { ...slide, elements: [...slide.elements, { ...element, id: `el-${generateId()}` }] }
        : slide
    )
  })),

  updateElement: (slideId, elementId, updates: Partial<SlideElement>) => set((state) => ({
    slides: state.slides.map(slide => 
      slide.id === slideId 
        ? {
            ...slide,
            elements: slide.elements.map(el => 
              el.id === elementId ? { ...el, ...updates } : el
            )
          }
        : slide
    )
  })),

  selectElement: (id, multi = false) => set((state) => ({
    selectedElementIds: multi 
      ? [...state.selectedElementIds, id]
      : [id]
  })),

  clearSelection: () => set({ selectedElementIds: [] }),
}));
