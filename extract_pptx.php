<?php
$pptxFile = __DIR__ . '/senior_living_proposal (1).pptx';
$outputFile = __DIR__ . '/slide content';

if (!file_exists($pptxFile)) {
    die("File not found: $pptxFile\n");
}

$zip = new ZipArchive();
if ($zip->open($pptxFile) !== true) {
    die("Failed to open PPTX file\n");
}

$content = "";
$slideIndex = 1;

while (true) {
    $slideFile = "ppt/slides/slide{$slideIndex}.xml";
    if ($zip->locateName($slideFile) === false) {
        break;
    }
    
    $xml = $zip->getFromName($slideFile);
    $dom = new DOMDocument();
    @$dom->loadXML($xml);
    $xpath = new DOMXPath($dom);
    $xpath->registerNamespace('a', 'http://schemas.openxmlformats.org/drawingml/2006/main');
    $xpath->registerNamespace('p', 'http://schemas.openxmlformats.org/presentationml/2006/main');

    $content .= "===== SLIDE {$slideIndex} =====\n";

    // Query paragraphs within shape bodies
    $paragraphs = $xpath->query('//a:p');
    foreach ($paragraphs as $p) {
        $pText = '';
        $textNodes = $xpath->query('.//a:t', $p);
        foreach ($textNodes as $t) {
            $pText .= $t->nodeValue;
        }
        $pText = trim($pText);
        if (!empty($pText)) {
            $content .= $pText . "\n";
        }
    }

    $content .= "\n";
    $slideIndex++;
}

$zip->close();

$slideCount = $slideIndex - 1;
file_put_contents($outputFile, $content);
echo "Extracted $slideCount slides from '$pptxFile'\n";
echo "Content saved to: $outputFile\n";
?>
