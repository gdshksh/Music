/* 批量替换 emoji → SVG 图标脚本
   运行：node scripts/replace-emoji.js
   只替换用户可见的 .html / .css 文件，跳过工具脚本
*/

const fs = require('fs');
const path = require('path');

const BASE = path.join(__dirname, '..');

// emoji → inline SVG（全部 line-art 风格，viewBox="0 0 20 20"，stroke-width=1.2）
// 每个 SVG 有 class="ico" 用于统一样式控制
const MAP = {
  // —— 功能类 ——
  '🏠': `<svg class="ico" viewBox="0 0 22 20" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9.5 11 2l8 7.5"/><path d="M5 8.5V17a.8.8 0 0 0 .8.8h3.2V12h6v5.8h3.2A.8.8 0 0 0 19 17V8.5"/></svg>`,
  '📖': `<svg class="ico" viewBox="0 0 22 20" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 3.5h9a3 3 0 0 1 3 3V17l-4-3.5-5 3.5-3-2.5V3.5z"/><path d="M16 3.5h2v12"/></svg>`,
  '✍': `<svg class="ico" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 18l3.5-.8L17 7.7a1.5 1.5 0 0 0-2.1-2.1L5.7 15.2 4 18z"/><path d="M15 5l2 2"/></svg>`,
  '📝': `<svg class="ico" viewBox="0 0 22 20" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3" width="15" height="14" rx="1.5"/><path d="M7 8h8M7 11h6M7 14h4"/></svg>`,

  // —— 音乐类 ——
  '🎹': `<svg class="ico" viewBox="0 0 22 16" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="3" width="17" height="10" rx="1"/><rect x="5" y="3" width="1.8" height="5" fill="currentColor" stroke="none"/><rect x="9" y="3" width="1.8" height="5" fill="currentColor" stroke="none"/><rect x="13.2" y="3" width="1.8" height="5" fill="currentColor" stroke="none"/><rect x="17.2" y="3" width="1.3" height="5" fill="currentColor" stroke="none"/></svg>`,
  '🎧': `<svg class="ico" viewBox="0 0 22 20" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11v2a3 3 0 0 0 3 3h1V8H7a3 3 0 0 0-3 3z"/><path d="M18 11v2a3 3 0 0 1-3 3h-1V8h1a3 3 0 0 1 3 3z"/><path d="M4 11a7 7 0 0 1 14 0"/></svg>`,
  '🎶': `<svg class="ico" viewBox="0 0 22 16" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 13V4l10-2v9"/><circle cx="6.5" cy="13" r="1.5"/><circle cx="16.5" cy="11" r="1.5"/></svg>`,
  '🎵': `<svg class="ico" viewBox="0 0 22 16" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 13V3l11-2v10"/><circle cx="6.5" cy="13" r="1.5"/><circle cx="17.5" cy="11" r="1.5"/></svg>`,
  '🎼': `<svg class="ico" viewBox="0 0 22 20" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h14M4 8h14M4 12h14M4 16h14"/><path d="M7 3v14M15 3v14"/></svg>`,
  '🎯': `<svg class="ico" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10" cy="10" r="8"/><circle cx="10" cy="10" r="5"/><circle cx="10" cy="10" r="2"/><circle cx="10" cy="10" r="0.8" fill="currentColor" stroke="none"/></svg>`,

  // —— 提示类 ——
  '⚠': `<svg class="ico ico-warn" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 2L1 16h16L9 2z"/><path d="M9 7v4"/><circle cx="9" cy="13.5" r="0.7" fill="currentColor" stroke="none"/></svg>`,
  '✅': `<svg class="ico ico-check" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="9" r="7.5"/><path d="M5 9l3 3 5-6"/></svg>`,
  '✓': `<svg class="ico ico-check" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9l4.5 4.5L15 5"/></svg>`,
  '📌': `<svg class="ico" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h8l-2 4-1 3-3-1-2-3z"/><path d="M8 14l2-4 2 4"/><path d="M10 14v4"/></svg>`,
  '🔖': `<svg class="ico" viewBox="0 0 18 20" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 2.5h10v15l-5-3.5-5 3.5z"/></svg>`,
  '🔍': `<svg class="ico" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="9" r="6.5"/><path d="M14 14l4 4"/></svg>`,
  '💡': `<svg class="ico" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 3a5 5 0 0 0-3 9 2 2 0 0 1 1 1.7V15h4v-1.3A2 2 0 0 1 13 12a5 5 0 0 0-3-9z"/><path d="M8 17h4"/></svg>`,

  // —— 功能类 ——
  '🔁': `<svg class="ico" viewBox="0 0 22 18" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9a7 7 0 0 1 13-3l1 2"/><path d="M16 4l2 2-2 1"/><path d="M18 9a7 7 0 0 1-13 3l-1-2"/><path d="M6 14l-2-2 2-1"/></svg>`,
  '🔄': `<svg class="ico" viewBox="0 0 22 18" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9a7 7 0 0 1 13-3l1 2"/><path d="M16 4l2 2-2 1"/><path d="M18 9a7 7 0 0 1-13 3l-1-2"/><path d="M6 14l-2-2 2-1"/></svg>`,
  '🔓': `<svg class="ico" viewBox="0 0 18 20" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="9" width="12" height="8" rx="1.2"/><path d="M6 9V6a3 3 0 0 1 5.5-1.5"/></svg>`,
  '🔗': `<svg class="ico" viewBox="0 0 22 18" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 7a4 4 0 0 1 5.6 0l2 2a4 4 0 1 1-5.6 5.6"/><path d="M12 11a4 4 0 0 1-5.6 0l-2-2a4 4 0 1 1 5.6-5.6"/></svg>`,

  // —— 其他 ——
  '🎨': `<svg class="ico" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 3a7 7 0 0 0-2 13.5 2 2 0 0 1 2-1h3a2 2 0 0 0 2-2V10a7 7 0 0 0-5-7z"/><circle cx="7.5" cy="8" r="1" fill="currentColor" stroke="none"/><circle cx="12" cy="6" r="1" fill="currentColor" stroke="none"/><circle cx="14" cy="10" r="1" fill="currentColor" stroke="none"/></svg>`,
  '🎭': `<svg class="ico" viewBox="0 0 22 18" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 3c-2 0-2 2-2 5 0 3 1 7 5 7 1.5 0 2.5-2 2.5-4S6.5 3 5 3z"/><path d="M17 3c2 0 2 2 2 5 0 3-1 7-5 7-1.5 0-2.5-2-2.5-4S15.5 3 17 3z"/><path d="M6 8h2"/><path d="M15 8h2"/></svg>`,
  '🏗': `<svg class="ico" viewBox="0 0 20 18" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 16h14"/><path d="M5 16V7l2-3h6l2 3v9"/><path d="M9 11h3M6 13h2M12 13h2"/></svg>`,
  '🧩': `<svg class="ico" viewBox="0 0 22 18" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><path d="M10 6h3v3h-3"/><circle cx="12" cy="7.5" r="1" fill="currentColor" stroke="none"/><rect x="12" y="11" width="7" height="7" rx="1"/><circle cx="14" cy="14.5" r="1" fill="currentColor" stroke="none"/></svg>`,
  '🔥': `<svg class="ico" viewBox="0 0 18 20" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 2s3 4 3 8a3 3 0 0 1-6 0c0-2 1-3 1-3s-1 2 0 4 3 2 3-2-1-5-1-7z"/><path d="M9 14a2 2 0 0 1-2-2c0-1 1-1 1-2"/></svg>`,
  '📐': `<svg class="ico" viewBox="0 0 22 20" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3v14h16"/><path d="M3 3l14 14"/><path d="M8 11h3M12 7h2M6 15h2"/></svg>`
};

const SKIP_PATTERNS = [
  /^translate_/, /^_i18n/, /^_translations/, /^_inject/, /^_verify/, /^cleanup/,
  /^enhance/, /^fix_/, /^final_report/, /ch03_translate/, /ch04_translate/, /ch05_translate/, /ch06_translate/, /ch07_translate/
];

const htmlFiles = fs.readdirSync(BASE).filter(f => {
  if (!f.endsWith('.html')) return false;
  return !SKIP_PATTERNS.some(re => re.test(f));
});
const cssFiles = fs.readdirSync(BASE).filter(f => {
  if (!f.endsWith('.css')) return false;
  return !SKIP_PATTERNS.some(re => re.test(f));
});

let totalReplacements = 0;
const usedSvgs = new Set();

function processFile(filePath, label) {
  let content = fs.readFileSync(filePath, 'utf8');
  let replaced = 0;
  for (const [emoji, svg] of Object.entries(MAP)) {
    if (content.includes(emoji)) {
      // 只替换 emoji 本身，不加前后空格（原 emoji 位置通常自带空格）
      const before = content.length;
      content = content.split(emoji).join(svg);
      const after = content.length;
      const count = (before - after + 1) / (emoji.length); // 粗略
      replaced++;
      usedSvgs.add(emoji);
    }
  }
  if (replaced > 0) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`  ${label} ${path.basename(filePath)} — 替换 ${replaced} 个 emoji`);
    totalReplacements += replaced;
  }
}

console.log('=== Emoji → SVG 替换开始 ===\n');
htmlFiles.forEach(f => processFile(path.join(BASE, f), 'HTML'));
cssFiles.forEach(f => processFile(path.join(BASE, f), 'CSS '));
console.log(`\n=== 完成！共替换 ${totalReplacements} 处，使用 ${usedSvgs.size} 种 SVG ===`);
