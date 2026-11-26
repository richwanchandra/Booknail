// generate_skripsi_pdf.cjs
// Converts the Booknail thesis markdown to HTML and then to PDF via Chrome headless
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const MD_PATH = String.raw`C:\Users\richw\.gemini\antigravity\brain\742d598a-af4c-4880-a5b4-d8093da693e1\Laporan_Skripsi_Lengkap_Booknail.md`;
const HTML_PATH = path.join(__dirname, 'Laporan_Skripsi_Booknail_2026.html');
const PDF_PATH = path.join(__dirname, 'Laporan_Skripsi_Booknail_Nail_Glam_Studio.pdf');
const CHROME = String.raw`C:\Program Files\Google\Chrome\Application\chrome.exe`;

console.log('Reading markdown...');
const md = fs.readFileSync(MD_PATH, 'utf-8');

// ---- Markdown to HTML conversion ----

function escapeHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function inlineFormat(text) {
  // Bold
  text = text.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  // Italic
  text = text.replace(/\*(.+?)\*/g, '<em>$1</em>');
  // Inline code
  text = text.replace(/`([^`]+)`/g, '<code>$1</code>');
  // Links
  text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
  // <br>
  text = text.replace(/\\$/gm, '<br>');
  return text;
}

function convertTable(lines) {
  let html = '<div class="table-container"><table class="academic-table">\n';
  let isHeader = true;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (line.match(/^\|[\s\-:|]+\|$/)) {
      // separator row - skip
      continue;
    }
    const cells = line.split('|').slice(1, -1).map(c => c.trim());
    if (isHeader) {
      html += '<thead><tr>' + cells.map(c => `<th>${inlineFormat(c)}</th>`).join('') + '</tr></thead>\n<tbody>\n';
      isHeader = false;
    } else {
      html += '<tr>' + cells.map(c => `<td>${inlineFormat(c)}</td>`).join('') + '</tr>\n';
    }
  }
  html += '</tbody></table></div>\n';
  return html;
}

function convertMarkdownToHtml(md) {
  const lines = md.split('\n');
  let html = '';
  let i = 0;
  let inList = false;
  let listType = '';
  let paragraphBuffer = [];

  function flushParagraph() {
    if (paragraphBuffer.length > 0) {
      const text = paragraphBuffer.join(' ').trim();
      if (text) {
        html += `<p>${inlineFormat(text)}</p>\n`;
      }
      paragraphBuffer = [];
    }
  }

  function closeList() {
    if (inList) {
      html += listType === 'ol' ? '</ol>\n' : '</ul>\n';
      inList = false;
      listType = '';
    }
  }

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    // Empty line
    if (trimmed === '') {
      flushParagraph();
      closeList();
      i++;
      continue;
    }

    // Horizontal rule / page break
    if (trimmed === '---') {
      flushParagraph();
      closeList();
      html += '<hr class="page-break">\n';
      i++;
      continue;
    }

    // Code blocks (mermaid, plantuml, or generic)
    if (trimmed.startsWith('```')) {
      flushParagraph();
      closeList();
      const lang = trimmed.slice(3).trim().toLowerCase();
      let codeLines = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      i++; // skip closing ```

      if (lang === 'mermaid') {
        html += `<div class="mermaid">\n${codeLines.join('\n')}\n</div>\n`;
      } else if (lang === 'plantuml') {
        html += `<div class="code-container"><div class="code-title">PlantUML Class Diagram</div><pre>${escapeHtml(codeLines.join('\n'))}</pre></div>\n`;
      } else {
        const title = lang ? lang.toUpperCase() : 'CODE';
        html += `<div class="code-container"><div class="code-title">${title}</div><pre>${escapeHtml(codeLines.join('\n'))}</pre></div>\n`;
      }
      continue;
    }

    // Tables
    if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
      flushParagraph();
      closeList();
      let tableLines = [];
      while (i < lines.length && lines[i].trim().startsWith('|') && lines[i].trim().endsWith('|')) {
        tableLines.push(lines[i]);
        i++;
      }
      html += convertTable(tableLines);
      continue;
    }

    // Headings
    const headingMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      flushParagraph();
      closeList();
      const level = headingMatch[1].length;
      const text = headingMatch[2];
      const classes = ['', 'chapter-title', 'section-title', 'subsection-title', 'subsubsection-title'];
      const isChapter = text.match(/^BAB\s+[IVX]+/i) || text.startsWith('LAPORAN') || text.startsWith('DAFTAR') || text.startsWith('LAMPIRAN');
      const pageBreak = (level === 1 && i > 5) ? ' page-break' : '';
      html += `<h${level} class="${classes[level]}${pageBreak}">${inlineFormat(text)}</h${level}>\n`;
      i++;
      continue;
    }

    // Ordered list
    const olMatch = trimmed.match(/^(\d+)\.\s+(.+)$/);
    if (olMatch) {
      flushParagraph();
      if (!inList || listType !== 'ol') {
        closeList();
        html += '<ol class="academic-list">\n';
        inList = true;
        listType = 'ol';
      }
      html += `<li>${inlineFormat(olMatch[2])}</li>\n`;
      i++;
      continue;
    }

    // Unordered list
    const ulMatch = trimmed.match(/^[-*•]\s+(.+)$/);
    if (ulMatch) {
      flushParagraph();
      if (!inList || listType !== 'ul') {
        closeList();
        html += '<ul class="academic-list">\n';
        inList = true;
        listType = 'ul';
      }
      html += `<li>${inlineFormat(ulMatch[1])}</li>\n`;
      i++;
      continue;
    }

    // Sub-list items (indented with spaces)
    const subListMatch = trimmed.match(/^\s{2,}[-*•]\s+(.+)$/);
    if (subListMatch && inList) {
      html += `<li style="margin-left: 1.5rem;">${inlineFormat(subListMatch[1])}</li>\n`;
      i++;
      continue;
    }

    // Regular paragraph text
    paragraphBuffer.push(trimmed);
    i++;
  }

  flushParagraph();
  closeList();
  return html;
}

console.log('Converting markdown to HTML...');
const bodyHtml = convertMarkdownToHtml(md);

const fullHtml = `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>SKRIPSI - PERANCANGAN APLIKASI LAYANAN RESERVASI NAIL ART BERBASIS WEB PADA NAIL GLAM STUDIO (BOOKNAIL)</title>
<script src="https://cdn.jsdelivr.net/npm/mermaid@10/dist/mermaid.min.js"></script>
<script>
  mermaid.initialize({
    startOnLoad: true,
    theme: 'default',
    securityLevel: 'loose',
    flowchart: { useMaxWidth: true, htmlLabels: true },
    sequence: { useMaxWidth: true },
    er: { useMaxWidth: true }
  });
</script>
<style>
    @page {
        size: A4 portrait;
        margin: 30mm 25mm 25mm 30mm;
        @bottom-center {
            content: counter(page);
            font-family: "Times New Roman", Times, serif;
            font-size: 11pt;
        }
    }

    @page:first {
        @bottom-center { content: ""; }
    }

    * { box-sizing: border-box; }

    body {
        font-family: "Times New Roman", Times, serif;
        font-size: 12pt;
        line-height: 1.5;
        color: #111;
        margin: 0;
        padding: 20mm 25mm;
        background-color: #fff;
    }

    p {
        text-align: justify;
        text-justify: inter-word;
        margin-top: 0;
        margin-bottom: 0.8rem;
        text-indent: 1.25cm;
    }

    p.no-indent { text-indent: 0; }

    .page-break {
        page-break-before: always;
        break-before: page;
        border: none;
        margin: 0;
        padding: 0;
        height: 0;
    }

    hr.page-break {
        page-break-before: always;
        break-before: page;
        border: none;
        margin: 2rem 0;
        padding: 0;
        height: 0;
    }

    .avoid-break {
        page-break-inside: avoid;
        break-inside: avoid;
    }

    h1.chapter-title {
        text-align: center;
        font-size: 14pt;
        font-weight: bold;
        text-transform: uppercase;
        margin-top: 0;
        margin-bottom: 2rem;
        line-height: 1.4;
    }

    h1.chapter-title.page-break {
        page-break-before: always;
        break-before: page;
    }

    h2.section-title {
        font-size: 12pt;
        font-weight: bold;
        margin-top: 1.6rem;
        margin-bottom: 0.6rem;
        line-height: 1.3;
    }

    h3.subsection-title {
        font-size: 12pt;
        font-weight: bold;
        margin-top: 1.2rem;
        margin-bottom: 0.4rem;
        line-height: 1.3;
    }

    h4.subsubsection-title {
        font-size: 12pt;
        font-weight: bold;
        margin-top: 1rem;
        margin-bottom: 0.3rem;
    }

    .table-container {
        margin: 1.2rem 0;
        page-break-inside: avoid;
        break-inside: avoid;
    }

    .table-caption {
        font-size: 11pt;
        font-weight: bold;
        margin-bottom: 6px;
        text-align: left;
    }

    table.academic-table {
        width: 100%;
        border-collapse: collapse;
        font-size: 10.5pt;
        line-height: 1.35;
        margin-bottom: 0.8rem;
    }

    table.academic-table th {
        background-color: #f1f5f9;
        color: #0f172a;
        font-weight: bold;
        text-align: center;
        padding: 8px 10px;
        border: 1px solid #334155;
    }

    table.academic-table td {
        padding: 6px 10px;
        border: 1px solid #cbd5e1;
        vertical-align: top;
    }

    table.academic-table tr:nth-child(even) {
        background-color: #f8fafc;
    }

    .code-container {
        background-color: #1e293b;
        color: #f8fafc;
        border-radius: 6px;
        padding: 14px 16px;
        font-family: 'Consolas', 'Courier New', monospace;
        font-size: 9.5pt;
        line-height: 1.4;
        margin: 1.2rem 0;
        overflow-x: auto;
        box-shadow: 0 3px 6px rgba(0,0,0,0.12);
        page-break-inside: avoid;
        break-inside: avoid;
    }

    .code-title {
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        font-size: 9pt;
        font-weight: bold;
        color: #94a3b8;
        border-bottom: 1px solid #334155;
        padding-bottom: 4px;
        margin-bottom: 8px;
        text-transform: uppercase;
        letter-spacing: 0.5px;
    }

    .code-container pre {
        margin: 0;
        white-space: pre-wrap;
        word-break: break-all;
    }

    .mermaid {
        margin: 1.5rem auto;
        text-align: center;
        page-break-inside: avoid;
        break-inside: avoid;
    }

    .mermaid svg {
        max-width: 100%;
        height: auto;
    }

    ol.academic-list, ul.academic-list {
        margin-top: 0;
        margin-bottom: 0.8rem;
        padding-left: 2rem;
        text-align: justify;
    }

    ol.academic-list li, ul.academic-list li {
        margin-bottom: 0.35rem;
        line-height: 1.45;
    }

    code {
        font-family: 'Consolas', 'Courier New', monospace;
        font-size: 10pt;
        background-color: #f1f5f9;
        padding: 1px 4px;
        border-radius: 3px;
        color: #334155;
    }

    a {
        color: #2563eb;
        text-decoration: none;
    }

    strong { font-weight: bold; }
    em { font-style: italic; }

    @media print {
        body { padding: 0; margin: 0; }
        .page-break { page-break-before: always; }
    }
</style>
</head>
<body>
${bodyHtml}
</body>
</html>`;

console.log(`Writing HTML (${fullHtml.length} chars) to ${HTML_PATH}...`);
fs.writeFileSync(HTML_PATH, fullHtml, 'utf-8');
console.log('HTML written successfully.');

// ---- HTML to PDF via Chrome headless ----
console.log('Generating PDF via Chrome headless...');
const htmlUrl = 'file:///' + HTML_PATH.replace(/\\/g, '/');

const result = spawnSync(CHROME, [
  '--headless=new',
  '--disable-gpu',
  '--no-sandbox',
  '--no-pdf-header-footer',
  '--run-all-compositor-stages-before-draw',
  '--virtual-time-budget=15000',
  `--print-to-pdf=${PDF_PATH}`,
  htmlUrl
], {
  stdio: 'inherit',
  timeout: 60000
});

if (result.error) {
  console.error('Chrome spawn error:', result.error.message);
  process.exit(1);
}

console.log('Chrome exit code:', result.status);

if (fs.existsSync(PDF_PATH)) {
  const stats = fs.statSync(PDF_PATH);
  console.log(`PDF generated successfully!`);
  console.log(`  File: ${PDF_PATH}`);
  console.log(`  Size: ${stats.size} bytes (${(stats.size / 1024).toFixed(1)} KB)`);
} else {
  console.error('PDF file was not created!');
  process.exit(1);
}
