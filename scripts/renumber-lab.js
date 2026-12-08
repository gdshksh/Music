/**
 * 删 rn-analyzer（实验 05）+ 重编号剩余实验
 */
const fs = require('fs');
const path = require('path');
const LAB = path.join(__dirname, '..', 'lab.html');

let html = fs.readFileSync(LAB, 'utf8');
const lines = html.split('\n');

// Step 1: 删行 240-283（1-indexed）—— rn-analyzer 整段
// 找 "实验 05 罗马数字分析器" 注释行作为起点
const startIdx = lines.findIndex(l => l.includes('实验 05 罗马数字分析器'));
if (startIdx < 0) { console.error('找不到 rn-analyzer 起点'); process.exit(1); }
// 从起点往下找 </section>
let endIdx = startIdx;
for (let i = startIdx; i < lines.length; i++) {
  if (lines[i].includes('</section>')) { endIdx = i; break; }
}
console.log('删行范围: ' + (startIdx+1) + ' ~ ' + (endIdx+1));
console.log('首行: ' + lines[startIdx].trim().substring(0, 60));
console.log('末行: ' + lines[endIdx].trim().substring(0, 60));

const before = lines.slice(0, startIdx);
const after = lines.slice(endIdx + 1);
let newHtml = [...before, ...after].join('\n');

// Step 2: 重新编号（在删除后剩下的内容里）
// 当前剩余：triad(01) satb(03) secondary(04) function-circle(06) dim7(07) cadence(08)
// 目标：triad(01) satb(02) secondary(03) function-circle(04) dim7(05) cadence(06)
const sectionOrder = ['triad', 'satb-writer', 'secondary-dom-builder', 'function-circle', 'dim7-reinterpret', 'cadence-recog'];
sectionOrder.forEach((sid, idx) => {
  const newNum = String(idx + 1).padStart(2, '0');
  // 找该 section 起始位置
  const secRe = new RegExp('(<section[^>]+id="' + sid + '"[\\s\\S]*?<\\/section>)', 'g');
  newHtml = newHtml.replace(secRe, (seg) => {
    // 替换 chapter__num
    let out = seg.replace(/(<span class="chapter__num">)\d+(<\/span>)/, '$1' + newNum + '$2');
    // 替换 h3 里的 "实验 0X"
    out = out.replace(/(实验\s*)\d+(\s*·)/, '$1' + newNum + '$2');
    return out;
  });
});

fs.writeFileSync(LAB, newHtml, 'utf8');

// 验证：列出所有 chapter__num 和 h3
const finalNums = [...newHtml.matchAll(/<span class="chapter__num">(\d+)<\/span>/g)].map(m => m[1]);
const finalH3 = [...newHtml.matchAll(/<h3[^>]*>([^<]*实验[^<]*)<\/h3>/g)].map(m => m[1].trim());
console.log('\n新的 chapter__num:', finalNums.join(', '));
console.log('新的 h3:', finalH3.join(' | '));
console.log('\n✅ 完成！');
