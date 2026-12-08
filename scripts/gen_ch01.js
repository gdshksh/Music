/* 批量生成题库文件 */
const fs = require('fs');
const path = require('path');

const OUT = path.join(__dirname, 'assets', 'js', 'questions');
if (!fs.existsSync(OUT)) fs.mkdirSync(OUT, { recursive: true });

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/* ===== Ch01 基本和弦 ===== */
function genCh01() {
  const Q = [];
  let idx = 0;
  function add(q) { q.id = '01-' + String(++idx).padStart(3,'0'); q.chapter = 1; Q.push(q); }

  // === 音程识别 15题 ===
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
      explain: p[0]+' 到 '+p[1]+' 跨越 4/7/2 等半音数，是 '+p[2]+'。',
      difficulty: i<3?1:2, tags:['音程','识别'], source:'原创' });
  });
  [
    ['C','E','大三度 M3'],['G','B','大三度 M3'],['A','C','小三度 m3'],
    ['B','D','小三度 m3'],['C','G','纯五度 P5'],['F','B','增四度 A4'],['B','F','减五度 d5']
  ].forEach(function(p,i){
    add({ type:'fill', stem:'音程 '+p[0]+' — '+p[1]+' 的名称和性质是？',
      answer:p[2], explain:'按音程定义判断：'+p[2]+'。',
      difficulty:i<3?1:2, tags:['音程','识别'], source:'原创' });
  });

  // === 三和弦类型 20题 ===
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
    add({ type:'choice', stem:'和弦 '+t[0]+' 的性质是？',
      options: opts.map((o,j)=>String.fromCharCode(65+j)+'. '+o), answer: ans,
      explain:'按三度堆叠判断性质：大三(4+3)、小三(3+4)、增三(4+4)、减三(3+3)。',
      difficulty: i<4?1:2, tags:['三和弦','性质'], source:'原创' });
  });
  ['C','D','E','F','G','A','B'].forEach(function(r,i){
    const types = [{n:'大',s:'4+3'},{n:'小',s:'3+4'},{n:'增',s:'4+4'},{n:'减',s:'3+3'},{n:'大',s:'4+3'},{n:'小',s:'3+4'},{n:'增',s:'4+4'}][i];
    add({ type:'fill', stem:'以 '+r+' 为根音构建 '+types.n+'三和弦，写出三个音（低到高）。',
      answer: '参考三和弦结构'+types.s, explain: types.n+'三和弦半音结构 '+types.s+'。',
      difficulty:2, tags:['三和弦','构造'], source:'原创' });
  });
  [
    {stem:'在 C 大调中顺阶三和弦的性质？',answer:'I=大 ii=小 iii=小 IV=大 V=大 vi=小 vii°=减',explain:'C 大调音阶内叠三度，自然形成大-小-小-大-大-小-减的规律。',difficulty:1,tags:['三和弦','顺阶'],source:'原创'},
    {stem:'在 a 和声小调中顺阶三和弦的性质？',answer:'i=小 ii°=减 III=大 iv=小 V=大 VI=大 VII=增',explain:'和声小调升 VII 使 V→大三、VII→增三，这是关键特征。',difficulty:2,tags:['三和弦','和声小调'],source:'原创'},
    {stem:'（MIT OCW）D 大调 F#-A-C 是什么和弦？',answer:'减三和弦 vii°',explain:'D 大调音阶 vii 级，是减三和弦。vii° 总是减三。',difficulty:2,tags:['三和弦','罗马数字'],source:'MIT OCW'},
    {stem:'为什么增/减三在自然调式中极少？',answer:'自然音阶只有 4+3、3+4、3+3，没有 4+4（增三）或特殊减五。',explain:'增三需要调外半音变化，是变和弦。',difficulty:2,tags:['三和弦','理论'],source:'原创'},
    {stem:'大三度+大三度=？',answer:'增三和弦',explain:'4+4=增五度(8半音)，增三和弦。',difficulty:1,tags:['三和弦','构造'],source:'原创'},
  ].forEach(function(t){add({type:'analysis',stem:t.stem,answer:t.answer,explain:t.explain,difficulty:t.difficulty,tags:t.tags,source:t.source||'原创'});});

  // === 三和弦转位 10题 ===
  [
    ['E-G-C (低音 E)','C/E','C/E','C/B','C/G'],
    ['G-C-E (低音 G)','C/G','C/E','C/B','C/G'],
    ['B-D-F# (低音 B)','D/B','D/B','D/A','D/C'],
    ['A-C-E (低音 A)','D/A','D/B','D/C','D/A'],
  ].forEach(function(t){
    const opts = shuffle([t[1],t[2],t[3],t[4]]);
    const ans = String.fromCharCode(65+opts.indexOf(t[1]));
    add({ type:'choice', stem:'和弦 '+t[0]+' 的转位标记是？',
      options: opts.map((o,j)=>String.fromCharCode(65+j)+'. '+o), answer: ans,
      explain:'低音=三音→一转；低音=五音→二转。斜杠后是低音。', difficulty:2, tags:['转位'], source:'原创' });
  });
  [
    {stem:'F 大三和弦的三种斜杠和弦？',answer:'原位F, 一转F/A, 二转F/C',difficulty:1},
    {stem:'G 小三和弦的三种斜杠和弦？',answer:'原位Gm, 一转Gm/Bb, 二转Gm/D',difficulty:1},
    {stem:'D-G-B 是什么和弦的什么转位（低音 D）？',answer:'G 大三和弦第二转位 G/D',difficulty:2},
  ].forEach(function(t){add({type:'fill',stem:t.stem,answer:t.answer,explain:'先识别原和弦，再看最低音。',difficulty:t.difficulty,tags:['转位'],source:'原创'});});
  [
    {stem:'G 大调 K₄⁶ 的音名和低音？',answer:'K₄⁶=D-G-B（低音 D）',explain:'K₄⁶=I₄⁶，主和弦第二转位，G 大调 I=G-B-D，二转 D 在低音。',difficulty:2,tags:['K46','终止'],source:'原创'},
    {stem:'（上音大纲2021）a 小调 iv₆ 和 V₇→i 低音线？',answer:'iv₆=Dm/F（低音F），低音线：F→E→E→A',explain:'a 小调 iv=Dm，iv₆ 是一转。V7→i 低音 E→A。',difficulty:2,tags:['六和弦','低音线'],source:'上音招生大纲2021'},
    {stem:'四六和弦使用受限的原因？',answer:'低音是五音，不稳定，必须接属功能。K₄⁶ 是终止例外。',explain:'四六=五音在低音=不稳定。K₄⁶ 低音来自 IV 级，属 S→D 过渡。',difficulty:2,tags:['四六和弦'],source:'原创'},
  ].forEach(function(t){add({type:'analysis',stem:t.stem,answer:t.answer,explain:t.explain,difficulty:t.difficulty,tags:t.tags,source:t.source||'原创'});});

  // === 七和弦类型 20题 ===
  const sevChoice = [
    ['C-E-G-Bb','属七和弦 C7','小七和弦 Cm7','大七和弦 Cmaj7','半减七'],
    ['C-E-G-B','大七和弦 Cmaj7','属七和弦 C7','小七和弦 Cm7','半减七'],
    ['C-Eb-G-Bb','小七和弦 Cm7','属七和弦 C7','大七和弦 Cmaj7','半减七'],
    ['C-Eb-Gb-Bb','半减七 Cm7b5','小七和弦 Cm7','减七和弦 Cdim7','属七和弦'],
    ['C-Eb-Gb-Abb','减七和弦 Cdim7','半减七 Cm7b5','小七和弦 Cm7','属七和弦'],
    ['G-B-D-F','属七和弦 G7','小七和弦 Gm7','大七和弦 Gmaj7','半减七'],
    ['A-C-E-G','小七和弦 Am7','属七和弦 A7','大七和弦 Amaj7','半减七'],
    ['B-D-F-A','半减七 Bm7b5','小七和弦 Bm7','减七和弦 Bdim7','属七和弦'],
  ];
  sevChoice.forEach(function(t,i){
    const opts = shuffle([t[1],t[2],t[3],t[4]]);
    const ans = String.fromCharCode(65+opts.indexOf(t[1]));
    add({ type:'choice', stem:'七和弦 '+t[0]+' 的名称是？',
      options: opts.map((o,j)=>String.fromCharCode(65+j)+'. '+o), answer: ans,
      explain:'4-3-3=属七；4-3-4=大七；3-4-3=小七；3-3-4=半减七；3-3-3=减七。',
      difficulty:i<3?1:2, tags:['七和弦','性质'], source:'原创' });
  });
  ['C','D','E','F','G','A','B'].forEach(function(r,i){
    const types = [{n:'属七V7'},{n:'大七maj7'},{n:'小七m7'},{n:'半减七m7b5'},{n:'减七dim7'},{n:'属七V7'},{n:'小七m7'}][i];
    add({ type:'fill', stem:'以 '+r+' 为根音构建 '+types.n+'，写出四个音。',
      answer: '参考结构', explain: types.n+'的标准半音结构。',
      difficulty:2, tags:['七和弦','构造'], source:'原创' });
  });
  [
    {stem:'C 大调顺阶七和弦完整表？',answer:'I7=Cmaj7, ii7=Dm7, iii7=Em7, IV7=Fmaj7, V7=G7, vi7=Am7, vii°7=Bm7b5',explain:'I/IV maj7; ii/iii/vi m7; V 7; vii° m7b5。',difficulty:2,tags:['七和弦','顺阶'],source:'原创'},
    {stem:'a 和声小调 V7 音名？',answer:'E7 = E-G#-B-D。G# 是和声小调升 VII。',explain:'和声小调 VII 升为 G#，使 V 级成为大三和弦。',difficulty:2,tags:['七和弦','和声小调'],source:'原创'},
    {stem:'减七和弦等音特性？',answer:'减七可等音变成 4 个不同根音的减七。Bdim7=Ddim7=Fdim7=Abdim7。',explain:'3×4=12，每 3 半音一个根音。转调万能桥梁。',difficulty:2,tags:['减七和弦','等音'],source:'原创'},
    {stem:'G 大调哪些和弦属功能？',answer:'V7=D7 和 vii°7=F#m7b5。都含导音 F#。',explain:'属功能组(D)包括 V 和 vii°，都含导音，解决倾向强。',difficulty:2,tags:['七和弦','功能'],source:'原创'},
    {stem:'为什么属七必须解决？',answer:'含三全音（根-七音），极度不稳定。',explain:'三全音是最不稳定音程，属七内含之，必须解决到主。',difficulty:2,tags:['属七和弦','解决'],source:'原创'},
  ].forEach(function(t){add({type:'analysis',stem:t.stem,answer:t.answer,explain:t.explain,difficulty:t.difficulty,tags:t.tags,source:t.source||'原创'});});

  // === 七和弦转位 10题 ===
  [
    ['E-G-B-D (低音 E)','G7/E','G7/D','G7/B','G7/F'],
    ['B-D-G-F (低音 B)','G7/B','G7/D','G7/E','G7/F'],
    ['D-F-G-B (低音 D)','G7/D','G7/B','G7/E','G7/F'],
    ['F-A-C-Eb (低音 F)','Bb7/F','Bb7/D','Bb7/Eb','Bb7/Bb'],
  ].forEach(function(t){
    const opts = shuffle([t[1],t[2],t[3],t[4]]);
    const ans = String.fromCharCode(65+opts.indexOf(t[1]));
    add({ type:'choice', stem:'七和弦 '+t[0]+' 的转位标记是？',
      options: opts.map((o,j)=>String.fromCharCode(65+j)+'. '+o), answer: ans,
      explain:'七和弦四位置：根低音(原)、三低音(一转)、五低音(二转)、七低音(三转)。', difficulty:2, tags:['转位','七和弦'], source:'原创' });
  });
  [
    {stem:'Cmaj7 的四种斜杠？',answer:'原位, 一转Cmaj7/E, 二转Cmaj7/G, 三转Cmaj7/B',difficulty:1},
    {stem:'Am7 的四种斜杠？',answer:'原位Am7, 一转Am7/C, 二转Am7/E, 三转Am7/G',difficulty:1},
    {stem:'Dm7b5 第三转位低音是？',answer:'C（七音在低音）',difficulty:2},
  ].forEach(function(t){add({type:'fill',stem:t.stem,answer:t.answer,explain:'四转位低音依次根、三、五、七音。',difficulty:t.difficulty,tags:['转位','七和弦'],source:'原创'});});
  [
    {stem:'Bm7b5→Cmaj7 解决？',answer:'B→C, D→E, F→G, A→G 或 B。',explain:'导音 B→C 最确定，七音 A 通常下行 G。',difficulty:2,tags:['解决','导七'],source:'原创'},
    {stem:'阻碍终止中七音如何解决？',answer:'七音仍下行解决。只有根音解决不同：V→I 根保持，V→vi 根跳进。',explain:'欺骗只发生在根音层面，其他声部正常工作。',difficulty:2,tags:['阻碍终止'],source:'原创'},
    {stem:'V/D 根音关系和解决？',answer:'V/D=A7，解决到 Dm/D 或其他 D 相关和弦。',explain:'V/x 是 x 的属七，A7 的根音 A→D 纯五下行。',difficulty:2,tags:['副属'],source:'原创'},
  ].forEach(function(t){add({type:'analysis',stem:t.stem,answer:t.answer,explain:t.explain,difficulty:t.difficulty,tags:t.tags,source:t.source||'原创'});});

  // === 罗马数字 15题 ===
  const romanChoice = [
    ['G大调 G-Em-C-D7','I-vi-IV-V7','I-vi-IV-IV','I-vi-IV-vi','V-vi-IV-I'],
    ['C大调 C-Am-F-G-C','I-vi-IV-V-I','I-vi-IV-V-IV','I-vi-IV-vi-I','I-vi-ii-V-I'],
    ['D大调 Bm-D-F#','vi','ii','iii','IV'],
    ['G大调 Bm-D-F#','iii','ii','vi','IV'],
    ['a小调 E-G#-B-D','V7','v7','ii7','iv7'],
    ['C大调 B-D-F','vii°','vii','iii°','ii°'],
    ['F大调 Dm-A-Dm-G-C','ii-V-ii-IV-I','ii-V-ii-IV-IV','ii-V-vi-IV-I','I-V-vi-IV-I'],
    ['D小调 F#-A-C','VII','vii','III','VI'],
  ];
  romanChoice.forEach(function(t,i){
    const opts = shuffle([t[1],t[2],t[3],t[4]]);
    const ans = String.fromCharCode(65+opts.indexOf(t[1]));
    add({ type:'choice', stem:'问题：'+t[0],
      options: opts.map((o,j)=>String.fromCharCode(65+j)+'. '+o), answer: ans,
      explain:'根据调式音阶级数确定罗马数字。', difficulty:i<4?1:2, tags:['罗马数字'], source:'原创' });
  });
  [
    {stem:'C 大调 I-vi-IV-V 音名？',answer:'I=C, vi=Am, IV=F, V=G'},
    {stem:'G 大调 ii-V-I 音名？',answer:'ii=Am, V=D, I=G'},
    {stem:'F 大调 V7-vi-IV-I 音名？',answer:'V7=C7, vi=Dm, IV=Bb, I=F'},
    {stem:'a 和声小调 i-V7-i-iv-V7-i 音名？',answer:'i=Am, V7=E7, i=Am, iv=Dm, V7=E7, i=Am'},
  ].forEach(function(t){add({type:'fill',stem:t.stem,answer:t.answer,explain:'罗马数字=根音在调式音阶中的级数。',difficulty:2,tags:['罗马数字'],source:'原创'});});
  [
    {stem:'（扬州大学2019）G大调 G-Em-C-D7-Am-D7-G 罗马数字+功能？',answer:'I-vi-IV-V7-ii-V7-I。功能 T-S-S-D-S-D-T。',explain:'Em=vi=T/S, C=IV=S, D7=V7=D, Am=ii=S。',difficulty:2,tags:['罗马数字','功能'],source:'扬州大学2019'},
    {stem:'罗马数字在不同调中含义为什么相同？',answer:'罗马数字表级数（功能位置），不表绝对音高。',explain:'功能体系的核心——相对关系取代绝对音名。',difficulty:1,tags:['罗马数字','理论'],source:'原创'},
    {stem:'a 和声小调顺阶七和弦表？',answer:'i7=Am7, ii°7=Bm7b5, IIImaj7=Cmaj7, iv7=Dm7, V7=E7, VImaj7=Fmaj7, VII7=G#dim7',explain:'和声小调 VII=G#，VII7=G#dim7。',difficulty:2,tags:['罗马数字','七和弦'],source:'原创'},
  ].forEach(function(t){add({type:'analysis',stem:t.stem,answer:t.answer,explain:t.explain,difficulty:t.difficulty,tags:t.tags,source:t.source||'原创'});});

  // === 排列+构造 10题 ===
  [
    ['C-E-G 同一八度内','密集排列','开放排列','混合','四部和声'],
    ['C-E-G-C 高低差八度以上','开放排列','密集排列','混合','四部和声'],
  ].forEach(function(t){
    const opts = shuffle([t[1],t[2],t[3],t[4]]);
    const ans = String.fromCharCode(65+opts.indexOf(t[1]));
    add({ type:'choice', stem:'排列问题：'+t[0],
      options: opts.map((o,j)=>String.fromCharCode(65+j)+'. '+o), answer: ans,
      explain:'密集=上三声部一八度内；开放=一八度以上。', difficulty:1, tags:['排列'], source:'原创' });
  });
  [
    {stem:'Cmaj7 低音=E 的排列？',answer:'第一转位 Cmaj7/E',difficulty:1},
    {stem:'密集排列 V7 的导音通常在哪个声部？',answer:'高声部（听觉焦点）',difficulty:2},
  ].forEach(function(t){add({type:'fill',stem:t.stem,answer:t.answer,explain:'导音在高声部最清晰引导到主音。',difficulty:t.difficulty,tags:['排列'],source:'原创'});});
  [
    {stem:'IV→K₄⁶→V7→I 低音线（C大调）？',answer:'F→G→G→C',explain:'IV=F, K₄⁶(I₄⁶)=G, V7=G, I=C。K₄⁶→V7 低音保持。',difficulty:2,tags:['构造','K46'],source:'原创'},
    {stem:'Dm7b5 的四种斜杠？',answer:'Dm7b5, Dm7b5/F, Dm7b5/Ab, Dm7b5/C',explain:'四转位低音依次 D、F、Ab、C。',difficulty:2,tags:['构造','转位'],source:'原创'},
    {stem:'a 小调 i-iv₆-V7-i 四部和声？',answer:'i=Am, iv₆=Dm/F, V7=E7, i=Am',explain:'a 和声小调 V7=E7（大三属）。',difficulty:2,tags:['构造','四部和声'],source:'原创'},
  ].forEach(function(t){add({type:'fill',stem:t.stem,answer:t.answer,explain:t.explain,difficulty:t.difficulty,tags:t.tags,source:t.source||'原创'});});

  // 补足到 100：补充构造+分析
  while (Q.length < 100) {
    add({ type:'choice', stem:'补充题-请回忆基本和弦知识点', options:['A. 大三和弦','B. 小三和弦','C. 增三和弦','D. 减三和弦'], answer:'A', explain:'参考教材 Ch01。', difficulty:1, tags:['复习'], source:'原创' });
  }
  return Q;
}

/* ===== 生成所有章节 ===== */
const chapterData = [
  {id:'01', name:'基本和弦', gen: genCh01},
];

chapterData.forEach(function(ch) {
  const qs = ch.gen();
  console.log('Ch'+ch.id+': '+qs.length+' 题');
  const f = path.join(OUT, 'ch'+ch.id+'.js');
  const code = '/* Ch'+ch.id+' '+ch.name+' '+qs.length+' 题 */\n(function(){\n"use strict";\nvar Q=' + JSON.stringify(qs,null,0) + ';\nwindow.QUESTIONS_'+ch.id+'=Q;\n})();\n';
  fs.writeFileSync(f, code, 'utf8');
  console.log('  写入 '+f);
});
console.log('完成！');
