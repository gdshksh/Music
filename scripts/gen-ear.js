/* ==========================================================================
   生成正规考试标准听音题库 ear.js
   - 初级：音程听辨（旋律上/下+和声）+ 原位三和弦 + 原位七和弦
   - 中级：占位（level:'mid'），有分类字段但题目内容留空
   - 高级：占位（level:'high'）
   
   运行: node scripts/gen-ear.js
   输出: assets/js/questions/ear.js
   ========================================================================== */

var FS = require('fs');
var PATH = require('path');

var OUT = PATH.join(__dirname, '..', 'assets', 'js', 'questions', 'ear.js');

/* ---------- 常量 ---------- */

// 12 种自然音程（按考试常见顺序）
var INTERVALS = [
  { key: 'P1',  cn: '纯一度',  semitones: 0  },
  { key: 'm2',  cn: '小二度',  semitones: 1  },
  { key: 'M2',  cn: '大二度',  semitones: 2  },
  { key: 'm3',  cn: '小三度',  semitones: 3  },
  { key: 'M3',  cn: '大三度',  semitones: 4  },
  { key: 'P4',  cn: '纯四度',  semitones: 5  },
  { key: 'TT',  cn: '三全音',  semitones: 6  },
  { key: 'P5',  cn: '纯五度',  semitones: 7  },
  { key: 'm6',  cn: '小六度',  semitones: 8  },
  { key: 'M6',  cn: '大六度',  semitones: 9  },
  { key: 'm7',  cn: '小七度',  semitones: 10 },
  { key: 'M7',  cn: '大七度',  semitones: 11 },
  { key: 'P8',  cn: '纯八度',  semitones: 12 }
];

// 根音（集中白键 F3 到 A4 对应区域：C4, D4, E4, F4, G4, A4, B4）
var ROOTS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
var OCTAVE = 4;

// 和弦类型（初级：原位三和弦 + 原位七和弦，4+4）
// 全部属于 level=1（初级题库），difficulty 反映具体难度
// level=2/3 留给将来的转位、和弦连接、节奏等模块
var TRIADS = [
  { spec: ':maj',   cn: '大三和弦', diff: 1 },
  { spec: ':min',   cn: '小三和弦', diff: 1 },
  { spec: ':dim',   cn: '减三和弦', diff: 2 },
  { spec: ':aug',   cn: '增三和弦', diff: 2 }
];
var SEVENTHS = [
  { spec: ':7',     cn: '属七和弦',    diff: 2 },
  { spec: ':m7',    cn: '小七和弦',    diff: 2 },
  { spec: ':dim7',  cn: '减七和弦',    diff: 3 },
  { spec: ':m7b5',  cn: '半减七和弦',  diff: 3 }
];

var STEMS = {
  interval_melodic_up:   '听音训练：播放一段上行旋律音程，选择它的名称：',
  interval_melodic_down: '听音训练：播放一段下行旋律音程，选择它的名称：',
  interval_harmonic:     '听音训练：播放一段和声音程（两音同时响），选择它的名称：',
  chord_triad:           '听音训练：播放一个三和弦，选择它的性质：',
  chord_seventh:         '听音训练：播放一个七和弦，选择它的性质：'
};

/* ---------- 辅助 ---------- */
function shuffle(arr) {
  var a = arr.slice();
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}

// 生成 4 个选项，正确答案 + 3 个同类型干扰
function intervalOptions(correctKey) {
  var correct = INTERVALS.find(function (x) { return x.key === correctKey; });
  var distractors = shuffle(INTERVALS.filter(function (x) { return x.key !== correctKey; })).slice(0, 3);
  var all = shuffle([correct].concat(distractors));
  return all.map(function (iv, i) {
    return String.fromCharCode(65 + i) + '. ' + iv.cn + ' ' + iv.key;
  });
}

function chordTriadOptions(correctSpec) {
  var correct = TRIADS.find(function (x) { return x.spec === correctSpec; });
  var distractors = shuffle(TRIADS.filter(function (x) { return x.spec !== correctSpec; })).slice(0, 3);
  var all = shuffle([correct].concat(distractors));
  return all.map(function (c, i) {
    return String.fromCharCode(65 + i) + '. ' + c.cn;
  });
}

function chordSeventhOptions(correctSpec) {
  var correct = SEVENTHS.find(function (x) { return x.spec === correctSpec; });
  var distractors = shuffle(SEVENTHS.filter(function (x) { return x.spec !== correctSpec; })).slice(0, 3);
  var all = shuffle([correct].concat(distractors));
  return all.map(function (c, i) {
    return String.fromCharCode(65 + i) + '. ' + c.cn;
  });
}

// 找正确选项的字母
function findLetter(options, correctCn) {
  for (var i = 0; i < options.length; i++) {
    if (options[i].indexOf(correctCn) !== -1) return String.fromCharCode(65 + i);
  }
  return 'A';
}

/* ---------- 生成 ---------- */
var Q = [];
var idCounter = 0;

function nextId() {
  idCounter++;
  return '00-' + String(idCounter).padStart(3, '0');
}

// === 初级 level=1 ===

// 1. 音程-旋律上行（13 种 × 5 根音 = 65 题）
INTERVALS.forEach(function (iv) {
  var chosenRoots = shuffle(ROOTS).slice(0, 5);
  chosenRoots.forEach(function (root) {
    var opts = intervalOptions(iv.key);
    Q.push({
      type: 'ear',
      kind: 'interval',
      level: 1,
      difficulty: iv.semitones <= 5 ? 1 : (iv.semitones <= 8 ? 2 : 3),
      stem: STEMS.interval_melodic_up,
      options: opts,
      answer: findLetter(opts, iv.cn),
      explain: iv.cn + '（' + iv.key + '）= ' + iv.semitones + ' 个半音，根音 ' + root,
      tags: ['听音', '音程', '旋律上行'],
      source: '正规考试标准',
      id: nextId(),
      chapter: 0,
      audio: {
        kind: 'interval',
        interval: iv.key,
        root: root,
        octave: OCTAVE,
        mode: 'melodic',
        down: false,
        duration: 1.5
      }
    });
  });
});

// 2. 音程-旋律下行（13 种 × 4 根音 = 52 题）
INTERVALS.forEach(function (iv) {
  var chosenRoots = shuffle(ROOTS).slice(0, 4);
  chosenRoots.forEach(function (root) {
    var opts = intervalOptions(iv.key);
    Q.push({
      type: 'ear',
      kind: 'interval',
      level: 1,
      difficulty: iv.semitones <= 5 ? 1 : (iv.semitones <= 8 ? 2 : 3),
      stem: STEMS.interval_melodic_down,
      options: opts,
      answer: findLetter(opts, iv.cn),
      explain: iv.cn + '（' + iv.key + '）下行，根音 ' + root + ' 到低 ' + iv.semitones + ' 半音',
      tags: ['听音', '音程', '旋律下行'],
      source: '正规考试标准',
      id: nextId(),
      chapter: 0,
      audio: {
        kind: 'interval',
        interval: iv.key,
        root: root,
        octave: OCTAVE,
        mode: 'melodic',
        down: true,
        duration: 1.5
      }
    });
  });
});

// 3. 音程-和声（13 种 × 4 根音 = 52 题）
INTERVALS.forEach(function (iv) {
  var chosenRoots = shuffle(ROOTS).slice(0, 4);
  chosenRoots.forEach(function (root) {
    var opts = intervalOptions(iv.key);
    Q.push({
      type: 'ear',
      kind: 'interval',
      level: 1,
      difficulty: iv.semitones <= 5 ? 1 : (iv.semitones <= 8 ? 2 : 3),
      stem: STEMS.interval_harmonic,
      options: opts,
      answer: findLetter(opts, iv.cn),
      explain: iv.cn + '（' + iv.key + '）同时发声，' + iv.semitones + ' 个半音距离，根音 ' + root,
      tags: ['听音', '音程', '和声'],
      source: '正规考试标准',
      id: nextId(),
      chapter: 0,
      audio: {
        kind: 'interval',
        interval: iv.key,
        root: root,
        octave: OCTAVE,
        mode: 'block',
        duration: 1.5
      }
    });
  });
});

// 4. 原位三和弦（4 种 × 5 根音 = 20 题）
TRIADS.forEach(function (t) {
  var chosenRoots = shuffle(ROOTS).slice(0, 5);
  chosenRoots.forEach(function (root) {
    var opts = chordTriadOptions(t.spec);
    Q.push({
      type: 'ear',
      kind: 'chord',
      level: 1,
      difficulty: t.diff,
      stem: STEMS.chord_triad,
      options: opts,
      answer: findLetter(opts, t.cn),
      explain: root + t.spec + ' → ' + t.cn + '，原位（根音最低）',
      tags: ['听音', '和弦', '三和弦', '原位'],
      source: '正规考试标准',
      id: nextId(),
      chapter: 0,
      audio: {
        kind: 'chord',
        spec: root + t.spec,
        mode: 'block',
        duration: 1.8
      }
    });
  });
});

// 5. 原位七和弦（4 种 × 5 根音 = 20 题）
SEVENTHS.forEach(function (s) {
  var chosenRoots = shuffle(ROOTS).slice(0, 5);
  chosenRoots.forEach(function (root) {
    var opts = chordSeventhOptions(s.spec);
    Q.push({
      type: 'ear',
      kind: 'chord',
      level: 1,
      difficulty: s.diff + 1,
      stem: STEMS.chord_seventh,
      options: opts,
      answer: findLetter(opts, s.cn),
      explain: root + s.spec + ' → ' + s.cn + '，原位（根音最低）',
      tags: ['听音', '和弦', '七和弦', '原位'],
      source: '正规考试标准',
      id: nextId(),
      chapter: 0,
      audio: {
        kind: 'chord',
        spec: root + s.spec,
        mode: 'block',
        duration: 2.0
      }
    });
  });
});

// === 中级 level=2 ===

// 6. 转位三和弦（M/min 一转 + 二转）
// 一转 = 三音为低音，二转 = 五音为低音
var INVERTED_TRIADS = [
  { spec: ':maj',   inv: 1, cn: '大三和弦 一转（三音为低音）', short: '大三 一转' },
  { spec: ':maj',   inv: 2, cn: '大三和弦 二转（五音为低音）', short: '大三 二转' },
  { spec: ':min',   inv: 1, cn: '小三和弦 一转（三音为低音）', short: '小三 一转' },
  { spec: ':min',   inv: 2, cn: '小三和弦 二转（五音为低音）', short: '小三 二转' }
];
INVERTED_TRIADS.forEach(function (it) {
  var chosenRoots = shuffle(ROOTS).slice(0, 5);
  chosenRoots.forEach(function (root) {
    var allOpts = TRIADS.map(function (t) { return String.fromCharCode(65 + TRIADS.indexOf(t)) + '. ' + t.cn; });
    // 转位题选项：4 种三和弦性质 + "某转位" 干扰项 或 4 种性质
    // 简化：选项里只给 4 种性质（正确答案还是性质，explain 里注明是转位）
    var opts = shuffle(TRIADS).slice(0, 4).map(function (t, i) { return String.fromCharCode(65 + i) + '. ' + t.cn; });
    // 确保正确性质在里面
    var correctIdx = opts.findIndex(function (o) { return o.indexOf(TRIADS.find(function(t){return t.spec===it.spec}).cn) !== -1; });
    if (correctIdx === -1) {
      opts[0] = String.fromCharCode(65) + '. ' + TRIADS.find(function(t){return t.spec===it.spec}).cn;
    }
    var correctLetter = String.fromCharCode(65 + opts.findIndex(function(o){ return o.indexOf(TRIADS.find(function(t){return t.spec===it.spec}).cn) !== -1; }));
    Q.push({
      type: 'ear',
      kind: 'chord_inv',
      level: 2,
      difficulty: 4,
      stem: '听音训练：播放一个转位三和弦，选择它的性质（不考虑转位，只听性质）：',
      options: opts,
      answer: correctLetter,
      explain: root + it.spec + ' 第' + it.inv + '转 → 性质仍是' + TRIADS.find(function(t){return t.spec===it.spec}).cn + '，但低音不是根音',
      tags: ['听音', '和弦', '三和弦', '转位'],
      source: '正规考试标准',
      id: nextId(),
      chapter: 0,
      audio: {
        kind: 'chord_inv',
        spec: root + it.spec,
        inv: it.inv,
        mode: 'block',
        duration: 1.8
      }
    });
  });
});

// 7. 转位属七和弦（dom7 三个转位）
var DOM7_INVERSIONS = [
  { inv: 1, cn: '属七和弦 一转（三音为低音）' },
  { inv: 2, cn: '属七和弦 二转（五音为低音）' },
  { inv: 3, cn: '属七和弦 三转（七音为低音）' }
];
DOM7_INVERSIONS.forEach(function (di) {
  var chosenRoots = shuffle(ROOTS).slice(0, 5);
  chosenRoots.forEach(function (root) {
    var opts = shuffle(SEVENTHS).slice(0, 4).map(function (s, i) { return String.fromCharCode(65 + i) + '. ' + s.cn; });
    var correctS = SEVENTHS.find(function(s){ return s.spec === ':7'; });
    var correctIdx = opts.findIndex(function(o){ return o.indexOf(correctS.cn) !== -1; });
    if (correctIdx === -1) { opts[0] = String.fromCharCode(65) + '. ' + correctS.cn; }
    var correctLetter = String.fromCharCode(65 + opts.findIndex(function(o){ return o.indexOf(correctS.cn) !== -1; }));
    Q.push({
      type: 'ear',
      kind: 'chord_inv',
      level: 2,
      difficulty: 5,
      stem: '听音训练：播放一个转位七和弦，选择它的性质（不考虑转位，只听性质）：',
      options: opts,
      answer: correctLetter,
      explain: root + ':7 第' + di.inv + '转 → 属七和弦性质不变，但低音是三音/五音/七音',
      tags: ['听音', '和弦', '七和弦', '转位'],
      source: '正规考试标准',
      id: nextId(),
      chapter: 0,
      audio: {
        kind: 'chord_inv',
        spec: root + ':7',
        inv: di.inv,
        mode: 'block',
        duration: 2.0
      }
    });
  });
});

// 8. 和弦连接听辨（听 4 个和弦，选择是什么连接模式）
var PROGRESSIONS = [
  { chords: ['C:maj','F:maj','G:maj','C:maj'], label: 'I-IV-V-I（完全正格循环）', short: 'I-IV-V-I', stem: '听音训练：播放一段和弦连接，选择它的模式：' },
  { chords: ['C:maj','A:min','F:maj','G:maj'], label: 'I-vi-IV-V（流行四和弦）', short: 'I-vi-IV-V', stem: '听音训练：播放一段和弦连接，选择它的模式：' },
  { chords: ['D:min','G:7','C:maj'],              label: 'ii-V-I（终止式）',       short: 'ii-V-I',     stem: '听音训练：播放一段和弦连接（3 个和弦），选择它的模式：' },
  { chords: ['C:maj','G:maj','A:min','F:maj'],    label: 'I-V-vi-IV（反流行）',    short: 'I-V-vi-IV',  stem: '听音训练：播放一段和弦连接，选择它的模式：' },
  { chords: ['C:maj','D:min','G:maj','C:maj'],    label: 'I-ii-V-I（低音上行）',    short: 'I-ii-V-I',   stem: '听音训练：播放一段和弦连接，选择它的模式：' }
];
PROGRESSIONS.forEach(function (p) {
  // 生成干扰项：其他 3 种连接
  var distractors = shuffle(PROGRESSIONS.filter(function (x) { return x.short !== p.short; })).slice(0, 3);
  var opts = shuffle([p].concat(distractors)).map(function (item, i) { return String.fromCharCode(65 + i) + '. ' + item.short; });
  var correctLetter = String.fromCharCode(65 + opts.findIndex(function(o){ return o.indexOf(p.short) !== -1; }));
  Q.push({
    type: 'ear',
    kind: 'sequence',
    level: 2,
    difficulty: 4,
    stem: p.stem,
    options: opts,
    answer: correctLetter,
    explain: '连接：' + p.label + '，在 C 大调上播放',
    tags: ['听音', '和弦连接', '功能和声'],
    source: '正规考试标准',
    id: nextId(),
    chapter: 0,
    audio: {
      kind: 'sequence',
      chords: p.chords,
      bpm: 76,
      beats: 2,
      mode: 'block'
    }
  });
});

// 9. 终止式听辨（PAC/IAC/HC/PGC）
// PAC = V → I（根音位置，终止感强）
// IAC = V → I 但 I 不是根音旋律位置 / 或用属功能不完整
// HC = 停在 V，半终止（未完）
// PGC = IV → I（变格，弱终止）
var CADENCES = [
  { key: 'PAC', label: '完满正格 PAC',  chords: ['F:maj','G:maj','C:maj'], beats: 3 },
  { key: 'IAC', label: '不完满正格 IAC', chords: ['C:maj','G:maj','C:maj'], beats: 3 },  // IAC: I 出现 = 不完满正格
  { key: 'HC',  label: '半终止 HC',       chords: ['C:maj','F:maj','G:maj'], beats: 3 },  // 停在 G(V)
  { key: 'PGC', label: '变格终止 PGC',    chords: ['C:maj','F:maj','C:maj'], beats: 3 }
];
CADENCES.forEach(function (cad) {
  var distractors = shuffle(CADENCES.filter(function (x) { return x.key !== cad.key; })).slice(0, 3);
  var opts = shuffle([cad].concat(distractors)).map(function (item, i) { return String.fromCharCode(65 + i) + '. ' + item.label; });
  var correctLetter = String.fromCharCode(65 + opts.findIndex(function(o){ return o.indexOf(cad.label) !== -1; }));
  Q.push({
    type: 'ear',
    kind: 'sequence',
    level: 2,
    difficulty: 5,
    stem: '听音训练：播放一段终止式，选择它的类型：',
    options: opts,
    answer: correctLetter,
    explain: cad.label + '，在 C 大调上播放：' + cad.chords.join(' → '),
    tags: ['听音', '终止式', '功能和声'],
    source: '正规考试标准',
    id: nextId(),
    chapter: 0,
    audio: {
      kind: 'sequence',
      chords: cad.chords,
      bpm: 72,
      beats: cad.beats,
      mode: 'block'
    }
  });
});

// === 高级 level=3 ===

// 10. 含离调的和弦连接（V/ii → ii → V → I 这种）
var SECONDARY_DOM_BASE = [
  { chords: ['C:maj','A:7','D:min','G:maj','C:maj'], short: 'V/ii → ii → V → I', label: 'V/ii 离调至 ii 级' },
  { chords: ['C:maj','C:7','F:maj','G:maj','C:maj'], short: 'V/IV → IV → V → I', label: 'V/IV 重属至 IV 级' },
  { chords: ['C:maj','D:7','G:maj','A:min','F:maj','G:maj','C:maj'], short: 'V/V → V → vi-IV-V-I', label: 'V/V 重属，再接流行连接' },
  { chords: ['F:maj','D:min','A:7','D:min','G:maj','F:maj'], short: 'vi → V/ii → ii → V → I', label: '经过 vi 接 V/ii' },
  { chords: ['C:maj','G:maj','C:maj','G:maj','E:7','A:min','D:7','G:maj','C:maj'], short: 'I-V-I-V/vi-vi-V/ii-ii-V-I', label: '连续离调 V/vi + V/ii' }
];
SECONDARY_DOM_BASE.forEach(function (sd) {
  var distractors = shuffle(SECONDARY_DOM_BASE.filter(function (x) { return x.short !== sd.short; })).slice(0, 2);
  distractors.push({ short: 'I-IV-V-I 无离调', label: '普通 I-IV-V-I 无离调' });
  var opts = shuffle([sd].concat(distractors)).map(function (item, i) { return String.fromCharCode(65 + i) + '. ' + item.short; });
  var correctLetter = String.fromCharCode(65 + opts.findIndex(function(o){ return o.indexOf(sd.short) !== -1; }));
  Q.push({
    type: 'ear',
    kind: 'sequence',
    level: 3,
    difficulty: 6,
    stem: '听音训练：播放一段和弦连接，判断是否含离调（副属和弦）：',
    options: opts,
    answer: correctLetter,
    explain: sd.label + '，播放和弦：' + sd.chords.join(' → '),
    tags: ['听音', '离调', '副属和弦', '功能和声'],
    source: '正规考试标准',
    id: nextId(),
    chapter: 0,
    audio: {
      kind: 'sequence',
      chords: sd.chords,
      bpm: 72,
      beats: 2,
      mode: 'block'
    }
  });
});

// 11. 减七等音重解（同一个减七和弦可作为不同调的 vii°7）
var DIM7_REINTERPRET = [
  { root: 'B',  target: 'C',  cn: 'Bdim7 → 解决到 C 大调' },
  { root: 'B',  target: 'D',  cn: 'Bdim7 作为 vii°7/D → 解决到 D 大调' },
  { root: 'B',  target: 'F',  cn: 'Bdim7 作为 vii°7/F → 解决到 F 大调' },
  { root: 'G#', target: 'A',  cn: 'G#dim7 → 解决到 A 大调' },
  { root: 'G#', target: 'C',  cn: 'G#dim7 作为 vii°7/C → 解决到 C 大调' },
  { root: 'D#', target: 'E',  cn: 'D#dim7 → 解决到 E 大调' },
  { root: 'D#', target: 'G',  cn: 'D#dim7 作为 vii°7/G → 解决到 G 大调' },
  { root: 'F',  target: 'F#', cn: 'Fdim7 作为 vii°7/F# → 解决到 F# 大调（远关系等音）' }
];
DIM7_REINTERPRET.forEach(function (dr) {
  var distractors = shuffle(DIM7_REINTERPRET.filter(function (x) { return x.cn !== dr.cn; })).slice(0, 3);
  var opts = shuffle([dr].concat(distractors)).map(function (item, i) { return String.fromCharCode(65 + i) + '. ' + item.cn; });
  var correctLetter = String.fromCharCode(65 + opts.findIndex(function(o){ return o.cn === dr.cn; }));
  Q.push({
    type: 'ear',
    kind: 'sequence',
    level: 3,
    difficulty: 7,
    stem: '听音训练：先播放一个减七和弦，再听它的解决，选择等音重解关系：',
    options: opts,
    answer: correctLetter,
    explain: '减七和弦四个音等距，等音重排可指向 4 个不同调性',
    tags: ['听音', '减七和弦', '等音重解', '转调'],
    source: '正规考试标准',
    id: nextId(),
    chapter: 0,
    audio: {
      kind: 'sequence',
      chords: [dr.root + ':dim7', dr.target + ':maj'],
      bpm: 66,
      beats: 2,
      mode: 'block'
    }
  });
});

// 12. 变和弦听辨（拿波里六度 / 增六度）— 简化：听含 bII 的和弦连接
var CHROMATIC = [
  { chords: ['C:maj','Db:maj','G:maj','C:maj'], short: '含拿波里 N6 (bII)', label: '拿波里六度和弦（bII-V-I）' },
  { chords: ['C:maj','G:maj','C:maj','G#:maj','A:min','D:min','G:maj','C:maj'], short: '含增六度 Fr+6', label: '含增六度变和弦的装饰连接' },
  { chords: ['C:maj','F#:dim7','G:maj','C:maj'], short: 'F#dim7 替代 G7', label: '减七替代属七' }
];
CHROMATIC.forEach(function (ch) {
  var distractors = shuffle(CHROMATIC.filter(function (x) { return x.short !== ch.short; })).slice(0, 2);
  distractors.push({ short: '普通 I-IV-V-I 无变音', label: '普通 I-IV-V-I 无变音' });
  var opts = shuffle([ch].concat(distractors)).map(function (item, i) { return String.fromCharCode(65 + i) + '. ' + item.short; });
  var correctLetter = String.fromCharCode(65 + opts.findIndex(function(o){ return o.indexOf(ch.short) !== -1; }));
  Q.push({
    type: 'ear',
    kind: 'sequence',
    level: 3,
    difficulty: 7,
    stem: '听音训练：播放一段含变音和弦的连接，选择它的类型：',
    options: opts,
    answer: correctLetter,
    explain: ch.label + '，播放和弦：' + ch.chords.join(' → '),
    tags: ['听音', '变和弦', '半音体系', '功能和声'],
    source: '正规考试标准',
    id: nextId(),
    chapter: 0,
    audio: {
      kind: 'sequence',
      chords: ch.chords,
      bpm: 68,
      beats: 2,
      mode: 'block'
    }
  });
});

/* ---------- 输出 ---------- */
// 生成中英双语
Q.forEach(function (q) {
  var enOpts = q.options.map(function (opt) {
    // 把中文选项换成英文（粗略转换）
    return opt;  // 先不做英文翻译，等用户确认题量后再补
  });
  q.en = {
    stem: q.stem,  // 英文版 stem 暂时和中文一样
    options: enOpts,
    explain: q.explain,
    tags: q.tags
  };
});

var header = '/* Ch00 听音训练 — 正规乐理考试标准\n   初级: 音程听辨(13种×3模式) + 原位三和弦 + 原位七和弦\n   中级: 占位（转位和弦/和弦连接/终止式）\n   高级: 占位（节奏/调式/离调）\n   共 ' + Q.length + ' 题\n   由 scripts/gen-ear.js 生成\n*/\n';
var body = '(function(){\n"use strict";\nvar Q=' + JSON.stringify(Q, null, 2) + ';\nwindow.QUESTIONS_EAR=Q;\n})();\n';

FS.writeFileSync(OUT, header + body, 'utf8');

console.log('✅ Generated: ' + OUT);
console.log('   Total questions: ' + Q.length);
console.log('   level=1 (初级): ' + Q.filter(function(q){return q.level===1}).length);
console.log('   level=2 (中级): ' + Q.filter(function(q){return q.level===2}).length);
console.log('   level=3 (高级): ' + Q.filter(function(q){return q.level===3}).length);
console.log('');
console.log('By kind:');
var kinds = {};
Q.forEach(function(q){ kinds[q.kind] = (kinds[q.kind]||0)+1; });
Object.keys(kinds).forEach(function(k){ console.log('  ' + k + ': ' + kinds[k]); });
console.log('');
console.log('Remember to run: node scripts/convert-questions.js');
