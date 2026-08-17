import pptxgen from 'pptxgenjs';
import jsPDF from 'jspdf';
import * as htmlToImage from 'html-to-image';
import type { Slide } from '../store/useEditorStore';

/**
 * EXPORT TO EDITABLE POWERPOINT (.pptx) - PPT FRIENDLY NATIVE OBJECTS
 */
export const exportToPPTX = async (
  canvasElement: HTMLElement,
  setCurrentSlideId: (id: string) => void,
  slides: Slide[],
  onStatusUpdate?: (status: string) => void
) => {
  try {
    const pptx = new pptxgen();
    // Ultra-premium 16:9 4K layout (13.333 x 7.5 inches)
    pptx.defineLayout({ name: 'PREMIUM_4K', width: 13.333, height: 7.5 });
    pptx.layout = 'PREMIUM_4K';
    pptx.author = 'Fortune One';
    pptx.company = 'Fortune One';
    pptx.title = 'Business Corporate Profile 2026';

    const SLIDE_W = 13.333;
    const SLIDE_H = 7.5;
    const REF_W = 1920;
    const REF_H = 1080;

    // Define Slide Master for consistent premium aesthetics
    pptx.defineSlideMaster({
      title: 'Premium_Corporate_Master',
      background: { color: '050505' },
      objects: [
        // Subtle gradient background
        { rect: { x: 0, y: 0, w: '100%', h: '100%', fill: { color: '0B0F19' } } },
      ],
    });

    for (let i = 0; i < slides.length; i++) {
      if (onStatusUpdate) onStatusUpdate(`Generating Editable Slide ${i + 1} of ${slides.length}...`);
      const slideData = slides[i];
      const pptSlide = pptx.addSlide({ masterName: 'Premium_Corporate_Master' });

      // Optional Slide Header
      pptSlide.addText(`FORTUNE ONE - SLIDE ${i + 1}`, {
        x: 0.5, y: 0.3, w: 9.0, h: 0.2,
        fontSize: 8, color: 'C5A059', bold: true
      });

      for (const el of slideData.elements) {
        // Parse width and height in inches
        let wInches = typeof el.width === 'number' ? (el.width / REF_W) * SLIDE_W : SLIDE_W * 0.5;
        let hInches = typeof el.height === 'number' ? (el.height / REF_H) * SLIDE_H : SLIDE_H * 0.2;

        // Parse center coordinates
        let centerXInches = typeof el.x === 'string' && el.x.includes('%') 
          ? (parseFloat(el.x) / 100) * SLIDE_W 
          : typeof el.x === 'number' ? (el.x / REF_W) * SLIDE_W : SLIDE_W / 2;
          
        let centerYInches = typeof el.y === 'string' && el.y.includes('%') 
          ? (parseFloat(el.y) / 100) * SLIDE_H 
          : typeof el.y === 'number' ? (el.y / REF_H) * SLIDE_H : SLIDE_H / 2;

        // Apply translate(-50%, -50%) correction for top-left origin
        const isCentered = el.styles?.transform?.includes('translate(-50%, -50%)');
        let xInches = isCentered ? centerXInches - (wInches / 2) : centerXInches;
        let yInches = isCentered ? centerYInches - (hInches / 2) : centerYInches;

        // Common animation settings for smooth reveal
        const animProps = { type: 'fade', speed: 'fast', delay: 0.1 * i };

        if (el.type === 'text') {
          const rawContent = el.content.replace(/\\n/g, '\n');
          
          // Parse colors
          let color = el.styles?.color || '#FFFFFF';
          if (color.includes('rgba(255,255,255,0.9)') || color.includes('rgba(255, 255, 255, 0.9)')) color = 'FFFFFF';
          else if (color.includes('rgba(255,255,255,0.75)') || color.includes('rgba(255, 255, 255, 0.75)')) color = 'CCCCCC';
          else if (color.includes('rgba(255,255,255,0.85)') || color.includes('rgba(255, 255, 255, 0.85)')) color = 'DDDDDD';
          else if (color.startsWith('#')) color = color.replace('#', '');
          else if (color.includes('c5a059') || color.includes('amber')) color = 'C5A059';
          else color = 'FFFFFF';

          // Background Fill for text boxes
          let fill = undefined;
          if (el.styles?.background) {
             if (el.styles.background.includes('rgba(15, 21, 28')) fill = '0F151C';
             else if (el.styles.background.includes('rgba(20, 26, 34')) fill = '141A22';
             else if (el.styles.background.includes('rgba(9, 13, 18')) fill = '090D12';
          }

          // Enforce Typography Standards (Aptos / SF Pro Display)
          let fontSize = el.styles?.fontSize ? parseInt(el.styles.fontSize) * 0.7 : 20;
          let fontFace = 'Aptos'; 
          
          pptSlide.addText(rawContent, {
            x: xInches,
            y: yInches,
            w: wInches,
            h: hInches,
            fontSize: fontSize,
            fontFace: fontFace,
            color: color,
            fill: fill ? { color: fill } : undefined,
            bold: el.styles?.fontWeight === '800' || el.styles?.fontWeight === '900' || el.styles?.fontWeight === '700',
            align: el.styles?.textAlign || 'center',
            valign: 'middle',
            margin: 10,
            anim: { type: 'fly', dir: 'b', delay: 0.3 }
          });
        }
        else if (el.type === 'image') {
           // Handle background images that fill the whole screen (like baner-2.webp)
           if (wInches > 10 && hInches > 6 && el.styles?.opacity) {
              // It's a full background image
              pptSlide.addImage({
                 path: window.location.origin + el.content,
                 x: 0, y: 0, w: SLIDE_W, h: SLIDE_H
              });
           } else {
              pptSlide.addImage({
                 path: window.location.origin + el.content,
                 x: xInches, y: yInches, w: wInches, h: hInches
              });
           }
        }
      }
    }

    if (onStatusUpdate) onStatusUpdate('Saving PPTX file...');
    await pptx.writeFile({ fileName: 'Fortune_One_Presentation.pptx' });
    return true;
  } catch (error) {
    console.error('Failed to export PPTX:', error);
    throw error;
  }
};

/**
 * EXPORT TO PDF (.pdf) - BULLETPROOF
 */
export const exportToPDF = async (
  canvasElement: HTMLElement,
  setCurrentSlideId: (id: string) => void,
  slides: Slide[],
  onStatusUpdate?: (status: string) => void
) => {
  try {
    const pdf = new jsPDF({
      orientation: 'landscape',
      unit: 'px',
      format: [1920, 1080],
    });

    for (let i = 0; i < slides.length; i++) {
      if (onStatusUpdate) onStatusUpdate(`Capturing Slide ${i + 1} of ${slides.length} for PDF...`);

      // Switch slide and allow DOM render
      setCurrentSlideId(slides[i].id);
      await new Promise((r) => setTimeout(r, 700));

      try {
        const dataUrl = await htmlToImage.toPng(canvasElement, {
          quality: 0.95,
          pixelRatio: 1.5,
          cacheBust: true,
          skipPixelRatio: false,
        });

        if (i > 0) pdf.addPage([1920, 1080], 'landscape');
        pdf.addImage(dataUrl, 'PNG', 0, 0, 1920, 1080);
      } catch (err) {
        console.warn(`Frame error on slide ${i + 1}:`, err);
      }
    }

    if (onStatusUpdate) onStatusUpdate('Saving PDF file...');
    pdf.save('Fortune_One_Presentation.pdf');
    return true;
  } catch (error) {
    console.error('Failed to export PDF:', error);
    throw error;
  }
};

/**
 * EXPORT TO VIDEO (.webm) - BULLETPROOF FRAME-BY-FRAME
 */
export const exportToVideo = async (
  canvasElement: HTMLElement,
  setCurrentSlideId: (id: string) => void,
  slides: Slide[],
  onStatusUpdate?: (status: string) => void
) => {
  try {
    if (onStatusUpdate) onStatusUpdate('Initializing Video Recorder...');

    const capturedImages: HTMLImageElement[] = [];

    // Step 1: Capture pristine high-res frames for all slides
    for (let i = 0; i < slides.length; i++) {
      if (onStatusUpdate) onStatusUpdate(`Rendering Slide ${i + 1} of ${slides.length}...`);
      setCurrentSlideId(slides[i].id);
      await new Promise((r) => setTimeout(r, 650));

      try {
        const dataUrl = await htmlToImage.toPng(canvasElement, {
          quality: 0.95,
          pixelRatio: 1.5,
          cacheBust: true,
        });
        const img = new Image();
        img.src = dataUrl;
        await new Promise((resolve) => {
          img.onload = resolve;
        });
        capturedImages.push(img);
      } catch (err) {
        console.warn(`Notice capturing slide ${i + 1}:`, err);
      }
    }

    if (capturedImages.length === 0) {
      throw new Error('No slide frames captured.');
    }

    if (onStatusUpdate) onStatusUpdate('Encoding Video Slideshow...');

    // Step 2: Render captured frames onto canvas stream
    const recCanvas = document.createElement('canvas');
    recCanvas.width = 1920;
    recCanvas.height = 1080;
    const ctx = recCanvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D context unavailable');

    const stream = recCanvas.captureStream(30);
    const mediaRecorder = new MediaRecorder(stream, {
      mimeType: MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
        ? 'video/webm;codecs=vp9'
        : 'video/webm',
    });

    const chunks: Blob[] = [];
    mediaRecorder.ondataavailable = (e) => {
      if (e.data.size > 0) chunks.push(e.data);
    };

    const recordPromise = new Promise<Blob>((resolve) => {
      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'video/webm' });
        resolve(blob);
      };
    });

    mediaRecorder.start();

    // Draw each slide for 2 seconds (60 frames at 30fps)
    for (let i = 0; i < capturedImages.length; i++) {
      const img = capturedImages[i];
      for (let frame = 0; frame < 60; frame++) {
        ctx.clearRect(0, 0, 1920, 1080);
        ctx.drawImage(img, 0, 0, 1920, 1080);
        await new Promise((r) => setTimeout(r, 1000 / 30));
      }
    }

    mediaRecorder.stop();

    const videoBlob = await recordPromise;
    const videoUrl = URL.createObjectURL(videoBlob);
    const downloadAnchor = document.createElement('a');
    downloadAnchor.href = videoUrl;
    downloadAnchor.download = 'Fortune_One_Presentation.webm';
    downloadAnchor.click();
    URL.revokeObjectURL(videoUrl);

    return true;
  } catch (error) {
    console.error('Failed to export Video:', error);
    throw error;
  }
};
