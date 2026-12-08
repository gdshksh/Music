#!/usr/bin/env node
/**
 * 把题库 JS（IIFE 格式）转成纯 JSON
 * 支持：var Q=[...]; window.XXX=Q;  或  window.XXX=[...];
 */
const fs = require('fs');
const path = require('path');

const Q_DIR = path.join(__dirname, '..', 'assets', 'js', 'questions');

// JS 对象键引用解析：把 { a: b } 这种 eval 掉，纯字符串/数值保留
function tryEvalArray(str) {
  // 防止 eval 执行 IIFE 里的其他东西 —— 提取数组部分
  const arrMatch = str.match(/var\s+Q\s*=\s*(\[[\s\S]*\])/);
  if (arrMatch) {
    try { return eval(arrMatch[1]); } catch(e) {}
  }
  // 直接 window.XXX=[...]
  const wMatch = str.match(/window\.\w+\s*=\s*(\[[\s\S]*\])\s*;?\s*\}\s*\)\s*\(\s*\)\s*;?\s*$/);
  if (wMatch) {
    try { return eval(wMatch[1]); } catch(e) {}
  }
  return null;
}

const files = fs.readdirSync(Q_DIR).filter(f => f.endsWith('.js'));

let total = 0;
for (const f of files) {
  const jsPath = path.join(Q_DIR, f);
  const content = fs.readFileSync(jsPath, 'utf8');
  const data = tryEvalArray(content);

  if (!data || !Array.isArray(data)) {
    console.log(`❌ ${f} — 解析失败`);
    continue;
  }

  // 安全处理：去掉任何不可序列化的字段（虽然不该有）
  const safeData = JSON.parse(JSON.stringify(data));

  const json = JSON.stringify(safeData);  // 紧凑，无空格
  const outPath = path.join(Q_DIR, f.replace('.js', '.json'));
  fs.writeFileSync(outPath, json, 'utf8');

  const jsKB = (content.length / 1024).toFixed(1);
  const jKB  = (json.length  / 1024).toFixed(1);
  const saved = ((1 - json.length/content.length) * 100).toFixed(0);
  console.log(`✅ ${f.padEnd(12)} → ${f.replace('.js','.json').padEnd(12)}  ${data.length}题  ${jsKB}→${jKB}KB (-${saved}%)`);
  total++;
}

console.log(`\n共 ${total} 个文件转换完成 ✨`);
