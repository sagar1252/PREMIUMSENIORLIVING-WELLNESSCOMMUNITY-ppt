import fs from 'fs';
import pptxgen from 'pptxgenjs';

async function generate() {
    const pptx = new pptxgen();
    pptx.defineLayout({ name: 'PREMIUM_4K', width: 13.333, height: 7.5 });
    pptx.layout = 'PREMIUM_4K';
    pptx.author = 'Fortune One';
    pptx.company = 'Fortune One';
    pptx.title = 'Presentation';

    pptx.defineSlideMaster({
      title: 'Premium_Corporate_Master',
      background: { color: '050505' },
      objects: [
        { rect: { x: 0, y: 0, w: '100%', h: '100%', fill: { color: '0B0F19' } } },
      ],
    });

    const contentStr = fs.readFileSync('slide content', 'utf-8');
    const slidesData = contentStr.split(/=====\s*SLIDE\s*\d+\s*=====/).map(s => s.trim()).filter(s => s.length > 0);

    for (let i = 0; i < slidesData.length; i++) {
        const lines = slidesData[i].split('\n').map(l => l.trim()).filter(l => l.length > 0);
        if (lines.length === 0) continue;

        const pptSlide = pptx.addSlide({ masterName: 'Premium_Corporate_Master' });

        // Optional Slide Header
        pptSlide.addText(`FORTUNE ONE - SLIDE ${i + 1}`, {
            x: 0.5, y: 0.3, w: 9.0, h: 0.2,
            fontSize: 10, color: 'C5A059', bold: true, fontFace: 'Aptos'
        });

        // Title
        pptSlide.addText(lines[0], {
            x: 0.5, y: 1.0, w: 12.0, h: 1.0,
            fontSize: 40, color: 'FFFFFF', bold: true, fontFace: 'Aptos', valign: 'middle'
        });

        if (lines.length > 1) {
            // Body Content
            let yPos = 2.4;
            for (let j = 1; j < lines.length; j++) {
                const line = lines[j];
                const isHeading = line === line.toUpperCase() && line.length < 50;
                
                pptSlide.addText(line, {
                    x: 0.5, y: yPos, w: 12.0, h: isHeading ? 0.6 : 0.8,
                    fontSize: isHeading ? 22 : 16,
                    color: isHeading ? 'C5A059' : 'CCCCCC',
                    bold: isHeading,
                    fontFace: 'Aptos',
                    valign: 'top',
                    bullet: !isHeading && (line.startsWith('-') || line.startsWith('•') || line.startsWith('✓'))
                });
                yPos += isHeading ? 0.55 : 0.85;
                
                if (yPos > 6.8) {
                    yPos = 2.4;
                }
            }
        }
    }

    await pptx.writeFile({ fileName: 'Fortune_One_Presentation.pptx' });
    console.log('Successfully generated Fortune_One_Presentation.pptx');
}

generate().catch(console.error);
