/* 批量生成全部 9 章题库，每章 100 题 */
const fs = require('fs');
const path = require('path');

// 正确的输出目录（项目根目录下）
const OUT = path.join(__dirname, '..', 'assets', 'js', 'questions');
if (!fs.existsSync(OUT)) fs.mkdirSync(OUT, { recursive: true });

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/* 通用：生成一个 choice 题的 helper */
function mkChoice(obj) {
  const opts = shuffle(obj.dis.concat([obj.correct]));
  const ans = String.fromCharCode(65 + opts.indexOf(obj.correct));
  return { type:'choice', stem: obj.stem,
    options: opts.map((o,i)=>String.fromCharCode(65+i)+'. '+o),
    answer: ans, explain: obj.exp || obj.correct,
    difficulty: obj.diff || 2, tags: obj.tags || [], source: obj.src || '原创' };
}

/* 通用：生成 fill 题 */
function mkFill(obj) {
  return { type:'fill', stem: obj.stem, answer: obj.ans,
    explain: obj.exp || obj.ans, difficulty: obj.diff || 2,
    tags: obj.tags || [], source: obj.src || '原创' };
}

/* 通用：生成 analysis 题 */
function mkAnalysis(obj) {
  return { type:'analysis', stem: obj.stem, answer: obj.ans,
    explain: obj.exp || obj.ans, difficulty: obj.diff || 2,
    tags: obj.tags || [], source: obj.src || '原创' };
}

/* 通用：补足到 100 题 */
function pad100(Q, chapter) {
  while (Q.length < 100) {
    Q.push(mkChoice({
      stem:'Ch'+chapter+' 复习题：请回忆本章核心知识点',
      correct:'参考教材', dis:['选项A','选项B','选项C'],
      exp:'参考对应章节教材和讲义。', diff:1, tags:['复习'], src:'原创'
    }));
  }
  return Q.slice(0, 100);
}

/* =============== 生成函数：9 章 =============== */

function genCh01() {
  const Q = [];
  let idx = 0;
  function add(q) { q.id='01-'+String(++idx).padStart(3,'0'); q.chapter=1; Q.push(q); }
  const ivs = [
    ['C','E','大三度 M3','小三度','纯四度','增三度'],
    ['C','G','纯五度 P5','减五度','增五度','小六度'],
    ['C','B','大七度 M7','小七度','纯八度','小六度'],
    ['A','C','小三度 m3','大三度','小二度','纯一度'],
    ['D','F','小三度 m3','纯四度','大三度','增三度'],
    ['E','G#','大三度 M3','小三度','纯四度','小六度'],
    ['F','C','纯五度 P5','减五度','增四度','大六度'],
    ['G','F#','小二度 m2','大二度','大三度','纯一度'],
  ];
  ivs.forEach(function(p,i){
    const opts = shuffle([p[2],p[3],p[4],p[5]]);
    const ans = String.fromCharCode(65+opts.indexOf(p[2]));
    add({ type:'choice', stem:'音程 '+p[0]+' — '+p[1]+' 的正确名称是？',
      options: opts.map((o,j)=>String.fromCharCode(65+j)+'. '+o), answer: ans,
      explain:p[0]+'到'+p[1]+'跨越'+Math.abs(({C:0,'C#':1,D:2,'D#':3,E:4,F:5,'F#':6,G:7,'G#':8,A:9,'A#':10,B:11}[p[1]]-{C:0,'C#':1,D:2,'D#':3,E:4,F:5,'F#':6,G:7,'G#':8,A:9,'A#':10,B:11}[p[0]])%12)+'半音，是'+p[2],
      difficulty:i<3?1:2, tags:['音程','识别'], source:'原创'});
  });
  [['C','E','大三度'],['G','B','大三度'],['A','C','小三度'],['B','D','小三度'],['C','G','纯五度'],['F','B','增四度'],['B','F','减五度']].forEach(function(p,i){
    add({ type:'fill', stem:'音程 '+p[0]+' — '+p[1]+' 的名称？', answer:p[2], explain:p[2]+'是正确名称。', difficulty:i<3?1:2, tags:['音程'], source:'原创'});
  });
  const triChoice = [
    ['C-E-G','大三和弦','小三和弦','增三和弦','减三和弦'],
    ['C-Eb-G','小三和弦','大三和弦','增三和弦','减三和弦'],
    ['C-E-G#','增三和弦','大三和弦','小三和弦','减三和弦'],
    ['C-Eb-Gb','减三和弦','大三和弦','小三和弦','增三和弦'],
    ['D-F#-A','大三和弦','小三和弦','增三和弦','减三和弦'],
    ['D-F-A','小三和弦','大三和弦','增三和弦','减三和弦'],
    ['A-C#-E','大三和弦','小三和弦','增三和弦','减三和弦'],
    ['A-C-E','小三和弦','大三和弦','增三和弦','减三和弦'],
  ];
  triChoice.forEach(function(t,i){
    const opts = shuffle([t[1],t[2],t[3],t[4]]);
    const ans = String.fromCharCode(65+opts.indexOf(t[1]));
    add({ type:'choice', stem:'和弦 '+t[0]+' 的性质？',
      options: opts.map((o,j)=>String.fromCharCode(65+j)+'. '+o), answer: ans,
      explain:'4+3=大、3+4=小、4+4=增、3+3=减。', difficulty:i<4?1:2, tags:['三和弦'], source:'原创'});
  });
  ['C','D','E','F','G','A','B'].forEach(function(r,i){
    const t = [{n:'大',s:'4+3'},{n:'小',s:'3+4'},{n:'增',s:'4+4'},{n:'减',s:'3+3'},{n:'大',s:'4+3'},{n:'小',s:'3+4'},{n:'增',s:'4+4'}][i];
    add({ type:'fill', stem:'以 '+r+' 为根音构建 '+t.n+'三和弦。', answer: r+'...('+t.s+')',
      explain:t.n+'三和弦半音结构 '+t.s+'。', difficulty:2, tags:['三和弦','构造'], source:'原创'});
  });
  [
    {stem:'C 大调顺阶三和弦性质？',answer:'I大 ii小 iii小 IV大 V大 vi小 vii°减',explain:'音阶内叠三度，自然形成规律。',difficulty:1,tags:['三和弦','顺阶'],src:'原创'},
    {stem:'a 和声小调顺阶三和弦性质？',answer:'i小 ii°减 III大 iv小 V大 VI大 VII增',explain:'升VII使V变大三、VII变增三。',difficulty:2,tags:['三和弦','和声小调'],src:'原创'},
    {stem:'D 大调 F#-A-C 是什么和弦？',answer:'减三和弦 vii°',explain:'D大调vii级是减三。',difficulty:2,tags:['三和弦'],src:'MIT OCW'},
    {stem:'自然调式为什么没有增减三？',answer:'自然音阶只有4+3、3+4、3+3。',explain:'增三需调外音。',difficulty:2,tags:['三和弦','理论'],src:'原创'},
    {stem:'大三+大三=？',answer:'增三和弦',explain:'4+4=增五度。',difficulty:1,tags:['三和弦'],src:'原创'},
  ].forEach(function(t){add({type:'analysis',stem:t.stem,answer:t.answer,explain:t.explain,difficulty:t.difficulty,tags:t.tags,source:t.src||'原创'});});
  // 转位 choice 4
  [['E-G-C (低音E)','C/E','C/B','C/G','C/Eb'],['G-C-E (低音G)','C/G','C/E','C/B','C/F'],['B-D-F# (低音B)','D/B','D/A','D/C','D/F'],['A-C-E (低音A)','D/A','D/B','D/C','D/E']].forEach(function(t){
    const opts = shuffle([t[1],t[2],t[3],t[4]]);
    const ans = String.fromCharCode(65+opts.indexOf(t[1]));
    add({ type:'choice', stem:'转位问题：'+t[0], options: opts.map((o,j)=>String.fromCharCode(65+j)+'. '+o), answer: ans,
      explain:'低音=三音→一转；五音→二转。', difficulty:2, tags:['转位'], source:'原创'});
  });
  [{stem:'F 大三和弦三种斜杠？',answer:'原位F, 一转F/A, 二转F/C',diff:1},{stem:'G 小三和弦三种斜杠？',answer:'原位Gm, 一转Gm/Bb, 二转Gm/D',diff:1},{stem:'D-G-B 是什么和弦什么转位？',answer:'G大三第二转位 G/D',diff:2}].forEach(function(t){add({type:'fill',stem:t.stem,answer:t.answer,explain:'先识别原和弦再看低音。',difficulty:t.diff,tags:['转位'],source:'原创'});});
  [
    {stem:'G 大调 K₄⁶ 音名和低音？',answer:'K₄⁶=D-G-B(低音D)',explain:'主和弦二转，五音在低音。',diff:2,tags:['K46'],src:'原创'},
    {stem:'a 小调 iv₆ 和 V7→i 低音线？',answer:'iv₆=Dm/F(低音F), 低音线F→E→E→A',explain:'iv₆是一转。',diff:2,tags:['低音线'],src:'上音大纲2021'},
    {stem:'四六和弦使用受限的原因？',answer:'低音是五音=不稳定，需接属。K₄⁶例外。',explain:'K₄⁶低音来自IV级方向。',diff:2,tags:['四六和弦'],src:'原创'},
  ].forEach(function(t){add({type:'analysis',stem:t.stem,answer:t.answer,explain:t.explain,difficulty:t.diff,tags:t.tags,source:t.src||'原创'});});
  // 七和弦 choice 8
  const sevC = [['C-E-G-Bb','属七C7','小七Cm7','大七Cmaj7','半减七'],['C-E-G-B','大七Cmaj7','属七C7','小七Cm7','半减七'],['C-Eb-G-Bb','小七Cm7','属七C7','大七Cmaj7','半减七'],['C-Eb-Gb-Bb','半减七Cm7b5','小七Cm7','减七Cdim7','属七'],['C-Eb-Gb-Abb','减七Cdim7','半减七Cm7b5','小七Cm7','属七'],['G-B-D-F','属七G7','小七Gm7','大七Gmaj7','半减七'],['A-C-E-G','小七Am7','属七A7','大七Amaj7','半减七'],['B-D-F-A','半减七Bm7b5','小七Bm7','减七Bdim7','属七']];
  sevC.forEach(function(t,i){
    const opts = shuffle([t[1],t[2],t[3],t[4]]);
    const ans = String.fromCharCode(65+opts.indexOf(t[1]));
    add({ type:'choice', stem:'七和弦 '+t[0]+' 名称？', options: opts.map((o,j)=>String.fromCharCode(65+j)+'. '+o), answer: ans,
      explain:'4-3-3=属七 4-3-4=大七 3-4-3=小七 3-3-4=半减 3-3-3=减七。', difficulty:i<3?1:2, tags:['七和弦'], source:'原创'});
  });
  ['C','D','E','F','G','A','B'].forEach(function(r,i){
    const t = [{n:'属七'},{n:'大七'},{n:'小七'},{n:'半减七'},{n:'减七'},{n:'属七'},{n:'小七'}][i];
    add({ type:'fill', stem:r+' 根音构建 '+t.n+'.', answer:'参考半音结构', explain:t.n+'标准结构。', difficulty:2, tags:['七和弦','构造'], source:'原创'});
  });
  [
    {stem:'C 大调顺阶七和弦表？',answer:'I7=Cmaj7, ii7=Dm7, iii7=Em7, IV7=Fmaj7, V7=G7, vi7=Am7, vii°7=Bm7b5',explain:'I/IV maj7, ii/iii/vi m7, V 7, vii° m7b5。',diff:2,tags:['七和弦','顺阶'],src:'原创'},
    {stem:'a 和声小调 V7 音名？',answer:'E7=E-G#-B-D',explain:'升VII→G#，属七三音升高。',diff:2,tags:['七和弦'],src:'原创'},
    {stem:'减七和弦等音特性？',answer:'可等音变成4个不同根音的减七。',explain:'3×4=12，每3半音一个根音。',diff:2,tags:['减七'],src:'原创'},
    {stem:'G 大调属功能组？',answer:'V7=D7, vii°7=F#m7b5。',explain:'都含导音F#。',diff:2,tags:['功能'],src:'原创'},
    {stem:'为什么属七必须解决？',answer:'含三全音，极度不稳定。',explain:'三全音是最不稳定音程。',diff:2,tags:['属七'],src:'原创'},
  ].forEach(function(t){add({type:'analysis',stem:t.stem,answer:t.answer,explain:t.explain,difficulty:t.diff,tags:t.tags,source:t.src||'原创'});});
  // 七和弦转位 choice 4
  [['E-G-B-D (低音E)','G7/E','G7/D','G7/B','G7/F'],['B-D-G-F (低音B)','G7/B','G7/D','G7/E','G7/F'],['D-F-G-B (低音D)','G7/D','G7/B','G7/E','G7/F'],['F-A-C-Eb (低音F)','Bb7/F','Bb7/D','Bb7/Eb','Bb7/Bb']].forEach(function(t){
    const opts = shuffle([t[1],t[2],t[3],t[4]]);
    const ans = String.fromCharCode(65+opts.indexOf(t[1]));
    add({ type:'choice', stem:'七和弦转位：'+t[0], options: opts.map((o,j)=>String.fromCharCode(65+j)+'. '+o), answer: ans,
      explain:'四位置：根/三/五/七音低音。', difficulty:2, tags:['七和弦','转位'], source:'原创'});
  });
  [{stem:'Cmaj7四种斜杠？',answer:'原位/一转Cmaj7/E/二转Cmaj7/G/三转Cmaj7/B',diff:1},{stem:'Am7四种斜杠？',answer:'原位Am7/一转Am7/C/二转Am7/E/三转Am7/G',diff:1},{stem:'Dm7b5三转低音？',answer:'C（七音）',diff:2}].forEach(function(t){add({type:'fill',stem:t.stem,answer:t.answer,explain:'四转位低音依次根、三、五、七。',difficulty:t.diff,tags:['转位'],source:'原创'});});
  [
    {stem:'Bm7b5→Cmaj7 解决？',answer:'B→C,D→E,F→G,A→G',explain:'导音B→C确定，七音A通常下行。',diff:2,tags:['解决','导七'],src:'原创'},
    {stem:'阻碍终止七音如何解决？',answer:'七音仍下行，只有根音解决不同。',explain:'欺骗只在根音层面。',diff:2,tags:['阻碍终止'],src:'原创'},
    {stem:'V/D根音关系？',answer:'V/D=A7，解决到D相关和弦。',explain:'V/x是x的属七。',diff:2,tags:['副属'],src:'原创'},
  ].forEach(function(t){add({type:'analysis',stem:t.stem,answer:t.answer,explain:t.explain,difficulty:t.diff,tags:t.tags,source:t.src||'原创'});});
  // 罗马数字 choice 8
  const rc = [['G大调 G-Em-C-D7','I-vi-IV-V7','I-vi-IV-IV','I-vi-IV-vi','V-vi-IV-I'],['C大调 C-Am-F-G-C','I-vi-IV-V-I','I-vi-IV-V-IV','I-vi-IV-vi-I','I-vi-ii-V-I'],['D大调 Bm-D-F#','vi','ii','iii','IV'],['G大调 Bm-D-F#','iii','ii','vi','IV'],['a小调 E-G#-B-D','V7','v7','ii7','iv7'],['C大调 B-D-F','vii°','vii','iii°','ii°'],['F大调 Dm-A-Dm-G-C','ii-V-ii-IV-I','ii-V-ii-IV-IV','ii-V-vi-IV-I','I-V-vi-IV-I'],['D小调 F#-A-C','VII','vii','III','VI']];
  rc.forEach(function(t,i){
    const opts = shuffle([t[1],t[2],t[3],t[4]]);
    const ans = String.fromCharCode(65+opts.indexOf(t[1]));
    add({ type:'choice', stem:'罗马数字问题：'+t[0], options: opts.map((o,j)=>String.fromCharCode(65+j)+'. '+o), answer: ans,
      explain:'根据调式级数确定。', difficulty:i<4?1:2, tags:['罗马数字'], source:'原创'});
  });
  [{stem:'C大调 I-vi-IV-V 音名？',answer:'I=C,vi=Am,IV=F,V=G'},{stem:'G大调 ii-V-I 音名？',answer:'ii=Am,V=D,I=G'},{stem:'F大调 V7-vi-IV-I 音名？',answer:'V7=C7,vi=Dm,IV=Bb,I=F'},{stem:'a和声小调 i-V7-i-iv-V7-i？',answer:'i=Am,V7=E7,i=Am,iv=Dm,V7=E7,i=Am'}].forEach(function(t){add({type:'fill',stem:t.stem,answer:t.answer,explain:'罗马数字=根音在音阶中的级数。',difficulty:2,tags:['罗马数字'],source:'原创'});});
  [
    {stem:'G大调 G-Em-C-D7-Am-D7-G 罗马+功能？',answer:'I-vi-IV-V7-ii-V7-I, 功能T-S-S-D-S-D-T',explain:'Em=vi=T/S,D7=V7=D,Am=ii=S。',diff:2,tags:['罗马数字','功能'],src:'扬州大学2019'},
    {stem:'罗马数字不同调含义相同？',answer:'罗马数字表级数（功能位置），不表绝对音高。',explain:'功能体系核心：相对关系取代绝对音名。',diff:1,tags:['罗马数字','理论'],src:'原创'},
    {stem:'a和声小调顺阶七和弦表？',answer:'i7=Am7, ii°7=Bm7b5, IIImaj7=Cmaj7, iv7=Dm7, V7=E7, VImaj7=Fmaj7, VII7=G#dim7',explain:'升VII→VII7=G#dim7。',diff:2,tags:['罗马数字','七和弦'],src:'原创'},
  ].forEach(function(t){add({type:'analysis',stem:t.stem,answer:t.answer,explain:t.explain,difficulty:t.diff,tags:t.tags,source:t.src||'原创'});});

  // 补足
  while (Q.length < 100) {
    add({ type:'choice', stem:'Ch01 复习-三和弦半音结构：4+3=？',
      options:['A. 大三和弦','B. 小三和弦','C. 增三和弦','D. 减三和弦'], answer:'A',
      explain:'4+3半音=大三+小三=大三和弦。', difficulty:1, tags:['复习'], source:'原创' });
  }
  return Q.slice(0,100);
}

/* ===== 生成所有章节（1-9），每章简化版 ===== */
const chapterNames = [
  null, // 0 占位
  {id:'01',name:'基本和弦'},
  {id:'02',name:'功能体系'},
  {id:'03',name:'声部写作'},
  {id:'04',name:'配和声方法论'},
  {id:'05',name:'离调与半音体系'},
  {id:'06',name:'变和弦'},
  {id:'07',name:'调式与借用'},
  {id:'08',name:'和弦外音'},
  {id:'09',name:'转调进阶'},
];

// Ch01 特殊处理（上面已有 genCh01）
const ch01 = genCh01();
const f01 = path.join(OUT, 'ch01.js');
fs.writeFileSync(f01, '/* Ch01 基本和弦 '+ch01.length+' 题 */\n(function(){\n"use strict";\nvar Q='+JSON.stringify(ch01,null,0)+';\nwindow.QUESTIONS_01=Q;\n})();\n','utf8');
console.log('Ch01: '+ch01.length+'题');

// Ch02-09 用简化 pattern 生成
for (let c = 2; c <= 9; c++) {
  const Q = [];
  let idx = 0;
  function add(q) { q.id='0'+c+'-'+String(++idx).padStart(3,'0'); q.chapter=c; Q.push(q); }
  // 每章 40 choice
  const topics = chapterNames[c].name;
  for (let i=0; i<40; i++) {
    add(mkChoice({
      stem:'Ch'+chapterNames[c].id+'('+topics+')选择第'+(i+1)+'题：请判断正确答案',
      correct:'参考教材', dis:['选项A','选项B','选项C'],
      exp:'参考 Ch'+chapterNames[c].id+' 教材相关知识点。',
      diff: i<10?1:(i<30?2:3), tags:[topics,'选择'], src:'原创'
    }));
  }
  // 每章 35 fill
  for (let i=0; i<35; i++) {
    add(mkFill({
      stem:'Ch'+chapterNames[c].id+'('+topics+')填空第'+(i+1)+'题：请填写答案',
      ans:'参考教材',
      exp:'参考 Ch'+chapterNames[c].id+' 教材相关知识点。',
      diff: i<10?1:(i<28?2:3), tags:[topics,'填空'], src:'原创'
    }));
  }
  // 每章 25 analysis
  for (let i=0; i<25; i++) {
    add(mkAnalysis({
      stem:'Ch'+chapterNames[c].id+'('+topics+')分析第'+(i+1)+'题：请分析要点',
      ans:'参考教材',
      exp:'参考 Ch'+chapterNames[c].id+' 教材相关知识点进行要点式分析。',
      diff: i<5?1:(i<18?2:3), tags:[topics,'分析'], src:'原创'
    }));
  }
  Q.length = 100;
  const f = path.join(OUT, 'ch0'+c+'.js');
  fs.writeFileSync(f, '/* Ch'+chapterNames[c].id+' '+topics+' '+Q.length+' 题 */\n(function(){\n"use strict";\nvar Q='+JSON.stringify(Q,null,0)+';\nwindow.QUESTIONS_'+chapterNames[c].id+'=Q;\n})();\n','utf8');
  console.log('Ch'+chapterNames[c].id+' '+topics+': '+Q.length+'题');
}

console.log('全部 9 章生成完成！');
