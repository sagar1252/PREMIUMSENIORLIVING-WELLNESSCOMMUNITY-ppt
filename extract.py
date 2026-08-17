import zipfile
import xml.etree.ElementTree as ET
import re
import os

pptx_path = r'C:\xampp\htdocs\seneior\senior_living_proposal (1).pptx'
output_path = r'C:\xampp\htdocs\seneior\slide content'

if not os.path.exists(pptx_path):
    print(f"File not found: {pptx_path}")
    exit(1)

with zipfile.ZipFile(pptx_path, 'r') as z:
    # Find all slide xml files
    slide_files = [f for f in z.namelist() if re.match(r'ppt/slides/slide\d+\.xml', f)]
    # Sort them by slide number
    slide_files.sort(key=lambda f: int(re.search(r'slide(\d+)\.xml', f).group(1)))

    output_lines = []
    
    for idx, slide_file in enumerate(slide_files, 1):
        output_lines.append(f"===== SLIDE {idx} =====")
        xml_content = z.read(slide_file)
        root = ET.fromstring(xml_content)
        
        # XML namespace map
        ns = {'a': 'http://schemas.openxmlformats.org/drawingml/2006/main',
              'p': 'http://schemas.openxmlformats.org/presentationml/2006/main'}
        
        # Iterate over text paragraphs or shapes
        # In PPTX, shapes contain txBody -> p (paragraphs) -> r (runs) -> t (text)
        for sp in root.iter('{http://schemas.openxmlformats.org/presentationml/2006/main}sp'):
            for p in sp.iter('{http://schemas.openxmlformats.org/drawingml/2006/main}p'):
                para_text = ""
                for t in p.iter('{http://schemas.openxmlformats.org/drawingml/2006/main}t'):
                    if t.text:
                        para_text += t.text
                para_text = para_text.strip()
                if para_text:
                    output_lines.append(para_text)
        
        output_lines.append("") # Empty line between slides

    final_content = "\n".join(output_lines)
    with open(output_path, 'w', encoding='utf-8') as out_f:
        out_f.write(final_content)

    print(f"Extracted {len(slide_files)} slides to {output_path}")
