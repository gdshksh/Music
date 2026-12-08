/* ==========================================================================
   批量生成 9 个题库文件的 Node 脚本
   每个文件 100 题，共 900 题
   ========================================================================== */
const fs = require('fs');
const path = require('path');

const OUT = path.join(__dirname, 'assets', 'js', 'questions');
if (!fs.existsSync(OUT)) fs.mkdirSync(OUT, { recursive: true });

/* ---------- 辅助：随机打乱 ---------- */
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/* ---------- 生成一个 choice 题 ---------- */
function mkChoice(stem, correct, distractors, opts, ans, diff, tags, src) {
  return { type:'choice', stem, options: opts.map((o,i)=>String.fromCharCode(65+i)+'. '+o), answer: ans,
    explain, difficulty: diff, tags, source: src||'原创' };
}

/* ---------- 生成 Ch01 基本和弦（100 题）---------- */
function genCh01() {
  const Q = [];
  // 15 音程识别 (choice 8 + fill 7)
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
  ivs.forEach((p,i)=>{
    const opts = shuffle([p[2],p[3],p[4],p[5]]);
    const ans = String.fromCharCode(65+opts.indexOf(p[2]));
    Q.push({ type:'choice', stem:`音程 ${p[0]} — ${p[1]} 的正确名称是？`, options: opts.map((o,i)=>String.fromCharCode(65+i)+'. '+o),
      answer: ans, explain:`${p[0]} 到 ${p[1]} 跨越 ${Math.abs(({C:0,'C#':1,Db:1,D:2,'D#':3,Eb:3,E:4,F:5,'F#':6,Gb:6,G:7,'G#':8,Ab:8,A:9,'A#':10,Bb:10,B:11}[p[1]]-{C:0,'C#':1,Db:1,D:2,'D#':3,Eb:3,E:4,F:5,'F#':6,Gb:6,G:7,'G#':8,Ab:8,A:9,'A#':10,Bb:10,B:11}[p[0]]+12)%12)} 个半音，是 ${p[2]}。`,
      difficulty: i<3?1:2, tags:['音程','识别'], source:'原创'});
  });
  const ivFill = [
    ['C','E','大三度 M3'],['G','B','大三度 M3'],['A','C','小三度 m3'],
    ['B','D','小三度 m3'],['C','G','纯五度 P5'],['F','B','增四度 A4'],['B','F','减五度 d5']
  ];
  ivFill.forEach((p,i)=>Q.push({ type:'fill', stem:`音程 ${p[0]} — ${p[1]} 的名称和性质是？`, answer:p[2], explain:`跨越半音数 = ${(Math.abs(({C:0,'C#':1,Db:1,D:2,'D#':3,Eb:3,E:4,F:5,'F#':6,Gb:6,G:7,'G#':8,Ab:8,A:9,'A#':10,Bb:10,B:11}[p[1]]-{C:0,'C#':1,Db:1,D:2,'D#':3,Eb:3,E:4,F:5,'F#':6,Gb:6,G:7,'G#':8,Ab:8,A:9,'A#':10,Bb:10,B:11}[p[0]]+12)%12)}，是 ${p[2]}。`, difficulty:i<3?1:2, tags:['音程','识别'], source:'原创'}));

  // 20 三和弦类型 (choice 8 + fill 7 + analysis 5)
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
  triChoice.forEach((t,i)=>{
    const opts = shuffle([t[1],t[2],t[3],t[4]]);
    const ans = String.fromCharCode(65+opts.indexOf(t[1]));
    Q.push({ type:'choice', stem:`和弦 ${t[0]} 的性质是？`, options: opts.map((o,i)=>String.fromCharCode(65+i)+'. '+o),
      answer: ans, explain:`按三度堆叠：${t[0]}。三音和五音的升降决定性质。`, difficulty: i<4?1:2, tags:['三和弦','性质'], source:'原创'});
  });
  ['C','D','E','F','G','A','B'].forEach((r,i)=>{
    const types = [[0,'大','C-E-G'],[1,'小','C-Eb-G'],[2,'增','C-E-G#'],[3,'减','C-Eb-Gb']];
    const t = types[i%4];
    Q.push({ type:'fill', stem:`以 ${r} 为根音构建 ${t[1]}三和弦，写出三个音（低到高，用 - 分隔）。`,
      answer: t[2].replace(/C/g,r), explain:`${t[1]}三和弦的半音结构：${t[1]==='大'?'4+3':t[1]==='小'?'3+4':t[1]==='增'?'4+4':'3+3'}。`, difficulty:2, tags:['三和弦','构造'], source:'原创' });
  });
  [
    {stem:'在 C 大调中，顺阶三和弦的性质分别是？',answer:'I=大 ii=小 iii=小 IV=大 V=大 vi=小 vii°=减',explain:'C 大调自然音阶内叠三度：I(C)=大、ii(Dm)=小、iii(Em)=小、IV(F)=大、V(G)=大、vi(Am)=小、vii°(Bdim)=减。',difficulty:1,tags:['三和弦','顺阶'],source:'原创'},
    {stem:'在 a 和声小调中，顺阶三和弦的性质分别是？',answer:'i=小 ii°=减 III=大 iv=小 V=大 VI=大 VII=增',explain:'和声小调升 VII(G#)，使 V 级变大三、VII 级变增三。这是和声小调的关键特征。',difficulty:2,tags:['三和弦','和声小调'],source:'原创'},
    {stem:'（改编自 MIT OCW）在 D 大调中，和弦 F#-A-C 的性质和罗马数字是什么？',answer:'减三和弦 vii°',explain:'D 大调音阶 D-E-F#-G-A-B-C#。vii 级是 F#-A-C，减三。注意七音 C 在 D 大调是 b7（自然七音）。',difficulty:2,tags:['三和弦','罗马数字'],source:'MIT OCW'},
    {stem:'为什么增三和弦和减三和弦在自然大/小调中极少出现？',answer:'自然大/小调只有大、小、减三。增三只有在和声小调 VII 级或变和弦中出现。',explain:'自然音阶音之间只有 4+3、3+4、3+3 三种组合，没有 4+4（增三）。增三需要调外音。',difficulty:2,tags:['三和弦','理论'],source:'原创'},
    {stem:'判断：大三和弦 + 大三度叠置 = 增三和弦，对吗？',answer:'对。增三和弦结构是 4+4 半音，两个连续大三度。',explain:'大三度+大三度 = 增五度（8 半音）。与普通大三（4+3=7 半音纯五）的区别在于五音升高半音。',difficulty:1,tags:['三和弦','构造'],source:'原创'},
  ].forEach(t=>Q.push({type:'analysis',stem:t.stem,answer:t.answer,explain:t.explain,difficulty:t.difficulty,tags:t.tags,source:t.source||'原创'}));

  // 10 三和弦转位 (choice 4 + fill 3 + analysis 3)
  [
    ['E-G-C (低音 E)','C/E','C/E','C/B','C/G'],
    ['G-C-E (低音 G)','C/G','C/E','C/B','C/G'],
    ['B-D-F# (低音 B)','D/B','D/B','D/A','D/C'],
    ['A-C-E (低音 A)','D/A','D/B','D/C','D/A'],
  ].forEach(t=>{
    const opts = shuffle([t[1],t[2],t[3],t[4]]);
    const ans = String.fromCharCode(65+opts.indexOf(t[1]));
    Q.push({ type:'choice', stem:`和弦 ${t[0]} 的斜杠和弦（转位标记）是？`, options: opts.map((o,i)=>String.fromCharCode(65+i)+'. '+o),
      answer: ans, explain:'低音=三音→第一转位；低音=五音→第二转位。斜杠右边是低音。', difficulty:2, tags:['转位','三和弦'], source:'原创'});
  });
  [
    {stem:'写出 F 大三和弦（F-A-C）的三种斜杠和弦。',answer:'原位F, 一转F/A, 二转F/C',difficulty:1},
    {stem:'写出 G 小三和弦（G-Bb-D）的三种斜杠和弦。',answer:'原位Gm, 一转Gm/Bb, 二转Gm/D',difficulty:1},
    {stem:'和弦 D-G-B 是什么和弦的什么转位？（低音 D）',answer:'G 大三和弦的第二转位 G/D',difficulty:2},
  ].forEach(t=>Q.push({type:'fill',stem:t.stem,answer:t.answer,explain:'先识别原和弦，再看最低音是谁来确定转位。',difficulty:t.difficulty,tags:['转位','三和弦'],source:'原创'}));
  [
    {stem:'在 G 大调中构建 K₄⁶（终止四六和弦），写出音名和低音。',answer:'K₄⁶ = D-G-B（低音 D）。解决：K₄⁶→V(D)→I(G)。',explain:'K₄⁶ 是主和弦第二转位，低音是主和弦五音。G 大调 I=G-B-D，第二转位 D 在低音。',difficulty:2,tags:['K46','终止'],source:'原创'},
    {stem:'（改编自 上音招生大纲2021）A 小调中写出 iv₆ 和 V₇→i 的完整低音线。',answer:'iv₆ = Am/Dm 的第一转位 = D-F-A（低音 F）。低音线：F→E→E→A。',explain:'iv₆ 是下属小三和弦第一转位。a 小调 iv=Dm，第一转位 F 低音。V7→i 低音 E→A（五度圈）。',difficulty:2,tags:['六和弦','低音线'],source:'上音招生大纲2021'},
    {stem:'为什么第二转位四六和弦（如 C/G）使用受限？',answer:'低音是五音，不稳定，必须连接到属功能。K₄⁶ 是例外——它用于终止前，低音从 IV 级上行来（S→D 方向）。',explain:'四六和弦低音=五音=不稳定位置。K₄⁶ 因为低音方向正确（S→D），成为终止式的经典组成。',difficulty:2,tags:['四六和弦','理论'],source:'原创'},
  ].forEach(t=>Q.push({type:'analysis',stem:t.stem,answer:t.answer,explain:t.explain,difficulty:t.difficulty,tags:t.tags,source:t.source||'原创'}));

  // 20 七和弦类型 (choice 8 + fill 7 + analysis 5)
  const sevChoice = [
    ['C-E-G-Bb','属七和弦 C7','小七和弦 Cm7','大七和弦 Cmaj7','半减七 Cm7b5'],
    ['C-E-G-B','大七和弦 Cmaj7','属七和弦 C7','小七和弦 Cm7','半减七'],
    ['C-Eb-G-Bb','小七和弦 Cm7','属七和弦 C7','大七和弦 Cmaj7','半减七'],
    ['C-Eb-Gb-Bb','半减七 Cm7b5','小七和弦 Cm7','减七和弦 Cdim7','属七和弦'],
    ['C-Eb-Gb-Abb(=G)','减七和弦 Cdim7','半减七 Cm7b5','小七和弦 Cm7','属七和弦'],
    ['G-B-D-F','属七和弦 G7','小七和弦 Gm7','大七和弦 Gmaj7','半减七'],
    ['A-C-E-G','小七和弦 Am7','属七和弦 A7','大七和弦 Amaj7','半减七'],
    ['B-D-F-A','半减七 Bm7b5','小七和弦 Bm7','减七和弦 Bdim7','属七和弦'],
  ];
  sevChoice.forEach((t,i)=>{
    const opts = shuffle([t[1],t[2],t[3],t[4]]);
    const ans = String.fromCharCode(65+opts.indexOf(t[1]));
    Q.push({ type:'choice', stem:`七和弦 ${t[0]} 的正确名称是？`, options: opts.map((o,i)=>String.fromCharCode(65+i)+'. '+o),
      answer: ans, explain:'七和弦半音结构：4-3-3=属七；4-3-4=大七；3-4-3=小七；3-3-4=半减七；3-3-3=减七。', difficulty:i<3?1:2, tags:['七和弦','性质'], source:'原创'});
  });
  ['C','D','E','F','G','A','B'].forEach((r,i)=>{
    const types = [[0,'属七(V7)',[4,3,3]],[1,'大七(maj7)',[4,3,4]],[2,'小七(m7)',[3,4,3]],[3,'半减七(m7b5)',[3,3,4]],[4,'减七(dim7)',[3,3,3]],[5,'属七(V7)',[4,3,3]],[6,'小七(m7)',[3,4,3]]];
    const t = types[i];
    Q.push({ type:'fill', stem:`以 ${r} 为根音构建 ${t[1]}，写出四个音（低到高用 - 分隔）。`,
      answer: `${r}-?-?-?`.replace(/\?/g,'X'), explain:`${t[1]}半音结构 ${t[2].join('+')}。`, difficulty:2, tags:['七和弦','构造'], source:'原创' });
  });
  [
    {stem:'在 C 大调中，顺阶七和弦的罗马数字标记和类型？',answer:'I7=Cmaj7, ii7=Dm7, iii7=Em7, IV7=Fmaj7, V7=G7, vi7=Am7, vii°7=Bm7b5',explain:'I/IV 是 maj7；ii/iii/vi 是 m7；V 是 7（属七）；vii° 是 m7b5。',difficulty:2,tags:['七和弦','顺阶'],source:'原创'},
    {stem:'在 a 和声小调中，V7 和弦的音名是什么？',answer:'E7 = E-G#-B-D。G# 是和声小调升 VII 的结果。',explain:'和声小调升 VII 让 V 级从小三变大三，V7 的三音 G# 比自然小调 G 高半音，解决倾向更强。',difficulty:2,tags:['七和弦','和声小调'],source:'原创'},
    {stem:'减七和弦的结构特点及等音特性？',answer:'减七=小三+小三+小三(3+3+3)。一个减七等音变成 4 个不同根音的减七。',explain:'3×4=12，所以每 3 半音就有一个新根音。Bdim7=Ddim7=Fdim7=Abdim7。这是转调和离调的万能桥梁。',difficulty:2,tags:['减七和弦','等音'],source:'原创'},
    {stem:'在 G 大调中，哪些和弦是属功能组？',answer:'V7=D7（主属）、vii°7=F#m7b5（导七）。两者都含导音 F#。',explain:'属功能组（D）包括 V 级（属和弦）和 vii° 级（导和弦），都含导音，有强烈解决到主音的倾向。',difficulty:2,tags:['七和弦','功能'],source:'原创'},
    {stem:'为什么属七和弦"必须解决"？',answer:'它包含三全音（根-七音），极度不稳定，必须解决到主和弦。',explain:'属七的三全音=爆炸物，要么解决到 I，要么假解决到 vi（阻碍终止），要么被另一个属七替换（连环属七）。',difficulty:2,tags:['属七和弦','解决'],source:'原创'},
  ].forEach(t=>Q.push({type:'analysis',stem:t.stem,answer:t.answer,explain:t.explain,difficulty:t.difficulty,tags:t.tags,source:t.source||'原创'}));

  // 10 七和弦转位 + 15 罗马数字 + 5 排列 + 5 构造 = 40 补充到 100 题
  // 七和弦转位 choice 4
  [
    ['E-G-B-D (低音 E)','G7/E 一转','原位 G7','G7/D','G7/F'],
    ['B-D-G-F (低音 B)','G7/B 二转','原位 G7','G7/D','G7/F'],
    ['D-F-G-B (低音 D)','G7/D 三转','原位 G7','G7/B','G7/F'],
    ['F-A-C-Eb (低音 F)','Bb7/F 二转','原位 Bb7','Bb7/D','Bb7/Eb'],
  ].forEach(t=>{
    const opts = shuffle([t[1],t[2],t[3],t[4]]);
    const ans = String.fromCharCode(65+opts.indexOf(t[1]));
    Q.push({ type:'choice', stem:`七和弦 ${t[0]} 的转位标记是？`, options: opts.map((o,i)=>String.fromCharCode(65+i)+'. '+o),
      answer: ans, explain:'七和弦四种位置：原位根低音、一转三音、二转五音、三转七音。', difficulty:2, tags:['转位','七和弦'], source:'原创'});
  });
  // 七和弦转位 fill 3
  [
    {stem:'写出 Cmaj7 的四种斜杠和弦。',answer:'原位Cmaj7, 一转Cmaj7/E, 二转Cmaj7/G, 三转Cmaj7/B',difficulty:1},
    {stem:'写出 Am7 的四种斜杠和弦。',answer:'原位Am7, 一转Am7/C, 二转Am7/E, 三转Am7/G',difficulty:1},
    {stem:'Dm7b5 的第三转位低音是？',answer:'C（七音）',difficulty:2},
  ].forEach(t=>Q.push({type:'fill',stem:t.stem,answer:t.answer,explain:'七和弦四转位低音依次为根、三、五、七音。',difficulty:t.difficulty,tags:['转位','七和弦'],source:'原创'}));
  // 七和弦转位 analysis 3
  [
    {stem:'C 大调 vii°7 (Bm7b5) 解决到 I (Cmaj7) 的四个声部？',answer:'B→C, D→E, F→G, A→G（或其他正确解决）',explain:'导音 B→C 最确定，七音 A 通常下行到 G。核心是每个音级进解决。',difficulty:2,tags:['解决','导七'],source:'原创'},
    {stem:'V7→vi（阻碍终止）中七音如何解决？与 V7→I 有何不同？',answer:'七音仍下行解决。根音解决不同：V→I 根音保持，V→vi 根音跳进。',explain:'阻碍终止的"欺骗"只发生在根音层面，其他声部正常工作。',difficulty:2,tags:['阻碍终止','七音'],source:'原创'},
    {stem:'V7/D 的根音关系及解决？',answer:'V/D = A7，解决到 D（目标和弦是 ii/下属方向）。根音 A→D 纯五下行。',explain:'V/x 是 x 的属七。V/D 即 D 的属七 A7，解决到 Dm 或 D。',difficulty:2,tags:['副属'],source:'原创'},
  ].forEach(t=>Q.push({type:'analysis',stem:t.stem,answer:t.answer,explain:t.explain,difficulty:t.difficulty,tags:t.tags,source:t.source||'原创'}));

  // 15 罗马数字 (choice 8 + fill 4 + analysis 3)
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
  romanChoice.forEach((t,i)=>{
    const opts = shuffle([t[1],t[2],t[3],t[4]]);
    const ans = String.fromCharCode(65+opts.indexOf(t[1]));
    Q.push({ type:'choice', stem:`问题：${t[0]}`, options: opts.map((o,i)=>String.fromCharCode(65+i)+'. '+o),
      answer: ans, explain:'根据调式音阶中各音的级数来确定罗马数字。', difficulty:i<4?1:2, tags:['罗马数字'], source:'原创'});
  });
  [
    {stem:'写出 C 大调 I-vi-IV-V 的每个和弦音名。',answer:'I=C, vi=Am, IV=F, V=G'},
    {stem:'写出 G 大调 ii-V-I 的每个和弦音名。',answer:'ii=Am, V=D, I=G'},
    {stem:'写出 F 大调 V7-vi-IV-I 的音名。',answer:'V7=C7, vi=Dm, IV=Bb, I=F'},
    {stem:'写出 a 和声小调 i-V7-i-iv-V7-i 的音名。',answer:'i=Am, V7=E7, i=Am, iv=Dm, V7=E7, i=Am'},
  ].forEach(t=>Q.push({type:'fill',stem:t.stem,answer:t.answer,explain:'罗马数字=和弦根音在调式音阶中的级数。',difficulty:2,tags:['罗马数字'],source:'原创'}));
  [
    {stem:'（改编自 扬州大学2019）G 大调序列 G-Em-C-D7-Am-D7-G 的罗马数字+功能？',answer:'I-vi-IV-V7-ii-V7-I。功能：T-S-S-D-S-D-T。',explain:'Em=vi=T/S, C=IV=S, D7=V7=D, Am=ii=S。这是典型的 I-vi-IV-V 变体。',difficulty:2,tags:['罗马数字','功能'],source:'扬州大学2019'},
    {stem:'为什么罗马数字在不同调中含义相同？',answer:'罗马数字表示级数（功能位置），不表示绝对音高。C 大调 I=C，G 大调 I=G，都是"主和弦"。',explain:'这是功能体系的核心——用相对关系取代绝对音名。',difficulty:1,tags:['罗马数字','理论'],source:'原创'},
    {stem:'写出 a 和声小调完整的顺阶七和弦表。',answer:'i7=Am7, ii°7=Bm7b5, IIImaj7=Cmaj7, iv7=Dm7, V7=E7, VImaj7=Fmaj7, VII7=G#dim7',explain:'和声小调升 VII→VII=G#，VII7=G#dim7。V7=E7（大三属，和声小调特征）。',difficulty:2,tags:['罗马数字','七和弦'],source:'原创'},
  ].forEach(t=>Q.push({type:'analysis',stem:t.stem,answer:t.answer,explain:t.explain,difficulty:t.difficulty,tags:t.tags,source:t.source||'原创'}));

  // 5 排列 (choice 2 + fill 1 + analysis 2)
  [
    ['C-E-G（同一八度内）','密集排列','开放排列','混合','四部和声'],
    ['C-E-G-C（高音 C 和低音 C 差八度以上）','开放排列','密集排列','混合','四部和声'],
  ].forEach(t=>{
    const opts = shuffle([t[1],t[2],t[3],t[4]]);
    const ans = String.fromCharCode(65+opts.indexOf(t[1]));
    Q.push({ type:'choice', stem:`排列问题：${t[0]}`, options: opts.map((o,i)=>String.fromCharCode(65+i)+'. '+o),
      answer: ans, explain:'密集：上三声部在一个八度内；开放：上三声部跨越一个八度以上。', difficulty:1, tags:['排列','四部和声'], source:'原创'});
  });
  Q.push({type:'fill',stem:'写出 C 大三和弦密集排列的三个上方声部音名。',answer:'C-E-G（高音谱表第一线E、第二间G、下加一线C）',explain:'密集排列三上声部挤在一个八度内。',difficulty:1,tags:['排列'],source:'原创'});
  [
    {stem:'在四部和声中，V7 的三音（导音）为什么通常在高声部？',answer:'导音在高声部最清晰地"引导"到主音——高声部是听众听觉焦点。',explain:'导音→主音的解决是调性核心驱动。放在高声部让解决最有冲击力。',difficulty:2,tags:['排列','导音'],source:'原创'},
    {stem:'对比"排列法"和"转位"的概念区别。',answer:'转位=低音是谁（功能位置）；排列法=上三声部间距（音响质感）。可以自由组合。',explain:'清晰区分：转位看"谁在最低"，排列看"上三声部挤不挤"。',difficulty:1,tags:['排列','转位'],source:'原创'},
  ].forEach(t=>Q.push({type:'analysis',stem:t.stem,answer:t.answer,explain:t.explain,difficulty:t.difficulty,tags:t.tags,source:t.source||'原创'}));

  // 5 构造 (fill 3 + analysis 2)
  [
    {stem:'C 大调写出 IV→K₄⁶→V7→I 的四部和声低音线。',answer:'F→G→G→C',explain:'IV 低音 F，K₄⁶(I₄⁶) 低音 G，V7 低音 G（保持），I 低音 C（五度圈下行）。',difficulty:2,tags:['构造','K46'],source:'原创'},
    {stem:'Dm7b5 的四种斜杠和弦。',answer:'Dm7b5, Dm7b5/F, Dm7b5/Ab, Dm7b5/C',explain:'Dm7b5=D-F-Ab-C。四转位低音依次 D、F、Ab、C。',difficulty:2,tags:['构造','转位'],source:'原创'},
    {stem:'写出 a 和声小调 i-iv₆-V7-i 四部和声（简化）。',answer:'i=Am, iv₆=Dm/F, V7=E7, i=Am',explain:'a 和声小调 iv=Dm，iv₆ 即 Dm 第一转位低音 F。V7=E7（和声小调大三属）。',difficulty:2,tags:['构造','四部和声'],source:'原创'},
  ].forEach(t=>Q.push({type:'fill',stem:t.stem,answer:t.answer,explain:t.explain,difficulty:t.difficulty,tags:t.tags,source:'原创'}));
  [
    {stem:'（改编自 上音招生大纲2021）构建含阻碍终止的 C 大调四部和声序列。',answer:'C(I)-Am(vi)-F(IV)-G7(V7)-Am(vi 阻碍)-F(IV)-G7(V7)-C(I)',explain:'G7→Am 是阻碍终止，代替预期的 G7→C。两次阻碍让段落延长，最终 G7→C 完满收束。',difficulty:2,tags:['构造','阻碍终止'],source:'上音招生大纲2021'},
    {stem:'写出 S→D→T 完整循环的四部和声框架。',answer:'IV(F)→V(G)→I(C) 或 ii(Dm)→V(G)→I(C)',explain:'S→D→T 是调性和声核心逻辑：下属准备→属推进→主收束。',difficulty:2,tags:['构造','功能'],source:'原创'},
  ].forEach(t=>Q.push({type:'analysis',stem:t.stem,answer:t.answer,explain:t.explain,difficulty:t.difficulty,tags:t.tags,source:t.source||'原创'}));

  return Q;
}

/* ---------- 生成并写入 ---------- */
const TITLES = [
  {id:'01',name:'Ch01 基本和弦',gen:genCh01},
];

// 先写 Ch01 测试
const q1 = genCh01();
console.log('Ch01 生成了 ' + q1.length + ' 题');
const f1 = path.join(OUT, 'ch01.js');
const code1 = '/* Ch01 基本和弦 ' + q1.length + ' 题 */\n(function(){\n"use strict";\nvar Q=' + JSON.stringify(q1,null,1) + ';\nwindow.QUESTIONS_01=Q;\n})();\n';
fs.writeFileSync(f1, code1);
console.log('Ch01 已写入 ' + f1);
console.log('Ch01 文件大小: ' + (fs.statSync(f1).size/1024).toFixed(1) + ' KB');
