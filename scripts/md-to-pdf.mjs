import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";

const src = process.argv[2] || "docs/aye-wa-hedith-plan.md";
const out = process.argv[3] || "docs/aye-wa-hedith-plan.html";
const md = fs.readFileSync(src, "utf8");
marked.setOptions({ gfm: true, breaks: false, headerIds: true });

const body = marked.parse(md);

const html = `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>خطة إطلاق أكاديمية آية وحديث</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Tajawal:wght@300;400;500;700&display=swap" rel="stylesheet">
<style>
  @page { size: A4; margin: 18mm 16mm 20mm; }
  * { box-sizing: border-box; }
  body {
    margin: 0; padding: 18mm 14mm;
    font-family: "Tajawal", system-ui, sans-serif;
    font-size: 11.5pt; line-height: 1.9; color: #2E1F18;
    background: #F7F1E6;
  }
  header.cover { border-bottom: 2px solid #493127; padding-bottom: 18px; margin-bottom: 8px; }
  header.cover .brand { display: flex; align-items: center; gap: 14px; }
  header.cover .mark { width: 74px; height: 54px; }
  header.cover h1 { font-family: "Amiri", serif; font-size: 30pt; margin: 0; color: #493127; }
  header.cover p { margin: 4px 0 0; color: #8A6A55; font-size: 10.5pt; }
  .meta { display: flex; gap: 20px; margin-top: 12px; font-size: 9.5pt; color: #8A6A55; flex-wrap: wrap; }
  h2 {
    font-family: "Amiri", serif; font-size: 19pt; color: #493127;
    border-right: 5px solid #C08950; padding-right: 10px; margin: 26px 0 10px;
    page-break-after: avoid;
  }
  h3 { font-size: 13.5pt; color: #493127; margin: 18px 0 6px; page-break-after: avoid; }
  h4 { font-size: 12pt; color: #493127; margin: 14px 0 4px; page-break-after: avoid; }
  p { margin: 6px 0; }
  strong { color: #2E1F18; }
  ul, ol { margin: 6px 0; padding-right: 22px; }
  li { margin: 3px 0; }
  table { width: 100%; border-collapse: collapse; margin: 10px 0 14px; font-size: 9.6pt; page-break-inside: avoid; }
  th { background: #493127; color: #F7F1E6; padding: 7px 8px; font-weight: 500; text-align: right; }
  td { padding: 6px 8px; border-bottom: 1px solid #EADFC9; }
  tr:nth-child(even) td { background: #F1E9DA; }
  blockquote { border-right: 4px solid #C08950; margin: 10px 0; padding: 6px 12px; background: #F1E9DA; }
  code { font-family: ui-monospace, monospace; background: #EADFC9; padding: 1px 5px; border-radius: 3px; font-size: 9.5pt; }
  pre { background: #EADFC9; padding: 10px; border-radius: 6px; overflow: auto; font-size: 9pt; }
  a { color: #8A6A55; word-break: break-word; }
  hr { border: 0; border-top: 1px solid #EADFC9; margin: 18px 0; }
  .pagebreak { page-break-before: always; }
</style>
</head>
<body>
<header class="cover">
  <div class="brand">
    <svg class="mark" viewBox="0 0 200 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M14 96c38-10 62-6 86 14 24-20 48-24 86-14-6-30-38-46-66-38l-20 14-20-14C52 50 20 66 14 96z" fill="#493127"/>
      <path d="M100 110 100 62" stroke="#F7F1E6" stroke-width="5" fill="none"/>
      <circle cx="186" cy="40" r="7" fill="#C08950"/>
    </svg>
    <div>
      <h1>خطة إطلاق أكاديمية آية وحديث</h1>
      <p>حفظ وتجويد القرآن الكريم أونلاين — خطة عمل تنفيذية</p>
    </div>
  </div>
  <div class="meta">
    <span>الإصدار 1.0</span>
    <span>ديسمبر 2026</span>
    <span>الانطلاق: 1 يناير 2027</span>
  </div>
</header>
${body}
</body>
</html>`;

fs.writeFileSync(out, html, "utf8");
console.log("Wrote", out);
