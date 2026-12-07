/* ==========================================================================
   和声笔记 · 乐理与音频引擎
   纯 Web Audio 合成，无外部音频文件；所有和弦都可就地点听
   ========================================================================== */

(function (global) {
  'use strict';

  /* ------------------------------------------------------------------
     音名 / 音高
     ------------------------------------------------------------------ */

  var PC = {
    C: 0, 'C#': 1, Db: 1, D: 2, 'D#': 3, Eb: 3, E: 4, F: 5,
    'F#': 6, Gb: 6, G: 7, 'G#': 8, Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11
  };
  var NAMES_SHARP = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];
  var NAMES_FLAT = ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'G♭', 'G', 'A♭', 'A', 'B♭', 'B'];
  var BLACK = { 1: 1, 3: 1, 6: 1, 8: 1, 10: 1 };

  function pc(name) {
    if (typeof name === 'number') return ((name % 12) + 12) % 12;
    var k = String(name).trim().replace('♯', '#').replace('♭', 'b');
    if (PC[k] !== undefined) return PC[k];
    var upper = k.charAt(0).toUpperCase() + k.slice(1);
    return PC[upper] !== undefined ? PC[upper] : 0;
  }

  function pcName(n, sharp) {
    n = ((n % 12) + 12) % 12;
    return (sharp ? NAMES_SHARP : NAMES_FLAT)[n];
  }

  function midiToFreq(m) {
    return 440 * Math.pow(2, (m - 69) / 12);
  }

  function noteName(midi, sharp) {
    return pcName(midi % 12, sharp) + (Math.floor(midi / 12) - 1);
  }

  function isBlack(midi) {
    return !!BLACK[((midi % 12) + 12) % 12];
  }

  /* 按字母拼写音名，保证 G♯ / A♭ 不会混用 */
  var LETTERS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
  var LETTER_PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

  function spellNote(letterIdx, targetPc) {
    var letter = LETTERS[((letterIdx % 7) + 7) % 7];
    var diff = ((targetPc - LETTER_PC[letter]) % 12 + 12) % 12;
    if (diff > 6) diff -= 12;
    var acc = '';
    if (diff > 0) acc = new Array(diff + 1).join('#');
    else if (diff < 0) acc = new Array(-diff + 1).join('b');
    return letter + acc;
  }

  function rootInfo(name) {
    var n = String(name).trim().replace('♯', '#').replace('♭', 'b');
    var letter = n.charAt(0).toUpperCase();
    var letterIdx = LETTERS.indexOf(letter);
    if (letterIdx < 0) letterIdx = 0;
    var p = pc(n);
    return { name: spellNote(letterIdx, p), letterIdx: letterIdx, pc: p };
  }

  /* ------------------------------------------------------------------
     和弦定义
     ------------------------------------------------------------------ */

  var QUALITIES = {
    maj: {
      suffix: '', label: '大三和弦', family: '三和弦', intervals: [0, 4, 7],
      formula: ['根音', '大三度', '纯五度'], color: '明亮 · 稳定', mood: '开阔、坚定'
    },
    min: {
      suffix: 'm', label: '小三和弦', family: '三和弦', intervals: [0, 3, 7],
      formula: ['根音', '小三度', '纯五度'], color: '柔和 · 内敛', mood: '温柔、忧郁'
    },
    dim: {
      suffix: 'dim', label: '减三和弦', family: '三和弦', intervals: [0, 3, 6],
      formula: ['根音', '小三度', '减五度'], color: '紧张 · 不稳定', mood: '不安、悬疑'
    },
    aug: {
      suffix: 'aug', label: '增三和弦', family: '三和弦', intervals: [0, 4, 8],
      formula: ['根音', '大三度', '增五度'], color: '膨胀 · 悬浮', mood: '飘忽、梦境'
    },
    sus2: {
      suffix: 'sus2', label: '挂二和弦', family: '挂留和弦', intervals: [0, 2, 7],
      formula: ['根音', '大二度', '纯五度'], color: '开放 · 空灵', mood: '清澈、无方向'
    },
    sus4: {
      suffix: 'sus4', label: '挂四和弦', family: '挂留和弦', intervals: [0, 5, 7],
      formula: ['根音', '纯四度', '纯五度'], color: '悬念 · 待解决', mood: '期待、悬置'
    },
    maj7: {
      suffix: 'maj7', label: '大七和弦', family: '七和弦', intervals: [0, 4, 7, 11],
      formula: ['根音', '大三度', '纯五度', '大七度'], color: '柔光 · 都市', mood: '温暖、慵懒'
    },
    min7: {
      suffix: 'm7', label: '小七和弦', family: '七和弦', intervals: [0, 3, 7, 10],
      formula: ['根音', '小三度', '纯五度', '小七度'], color: '柔和 · 圆润', mood: '沉静、抒情'
    },
    dom7: {
      suffix: '7', label: '属七和弦', family: '七和弦', intervals: [0, 4, 7, 10],
      formula: ['根音', '大三度', '纯五度', '小七度'], color: '推动 · 紧张', mood: '强劲、要回家'
    },
    m7b5: {
      suffix: 'm7♭5', label: '半减七和弦', family: '七和弦', intervals: [0, 3, 6, 10],
      formula: ['根音', '小三度', '减五度', '小七度'], color: '忧郁 · 摇摆', mood: '爵士式忧郁'
    },
    dim7: {
      suffix: 'dim7', label: '减七和弦', family: '七和弦', intervals: [0, 3, 6, 9],
      formula: ['根音', '小三度', '减五度', '减七度'], color: '极度紧张', mood: '戏剧、危险'
    },
    minMaj7: {
      suffix: 'mMaj7', label: '小大七和弦', family: '七和弦', intervals: [0, 3, 7, 11],
      formula: ['根音', '小三度', '纯五度', '大七度'], color: '幽暗 · 电影感', mood: '神秘、悬疑'
    },
    six: {
      suffix: '6', label: '大六和弦', family: '加音和弦', intervals: [0, 4, 7, 9],
      formula: ['根音', '大三度', '纯五度', '大六度'], color: '复古 · 甜', mood: '怀旧、轻快'
    },
    m6: {
      suffix: 'm6', label: '小六和弦', family: '加音和弦', intervals: [0, 3, 7, 9],
      formula: ['根音', '小三度', '纯五度', '大六度'], color: ' Noir · 微苦', mood: '暗色、优雅'
    },
    add9: {
      suffix: 'add9', label: '加九和弦', family: '加音和弦', intervals: [0, 4, 7, 14],
      formula: ['根音', '大三度', '纯五度', '大九度'], color: '明亮 · 辽阔', mood: '开阔、流行'
    },
    nine: {
      suffix: '9', label: '属九和弦', family: '扩展和弦', intervals: [0, 4, 7, 10, 14],
      formula: ['根音', '大三度', '纯五度', '小七度', '大九度'], color: '华丽 · 律动', mood: '放克、推进'
    },
    maj9: {
      suffix: 'maj9', label: '大九和弦', family: '扩展和弦', intervals: [0, 4, 7, 11, 14],
      formula: ['根音', '大三度', '纯五度', '大七度', '大九度'], color: '通透 · 高级', mood: '梦幻、明亮'
    },
    min9: {
      suffix: 'm9', label: '小九和弦', family: '扩展和弦', intervals: [0, 3, 7, 10, 14],
      formula: ['根音', '小三度', '纯五度', '小七度', '大九度'], color: '柔和 · 宽阔', mood: '夜色、流动'
    }
  };

  var SCALES = {
    major: [0, 2, 4, 5, 7, 9, 11],
    naturalMinor: [0, 2, 3, 5, 7, 8, 10],
    harmonicMinor: [0, 2, 3, 5, 7, 8, 11],
    melodicMinor: [0, 2, 3, 5, 7, 9, 11],
    /* 教会调式：与大调共用白键，但把不同的音当作主音 */
    dorian: [0, 2, 3, 5, 7, 9, 10],
    phrygian: [0, 1, 3, 5, 7, 8, 10],
    lydian: [0, 2, 4, 6, 7, 9, 11],
    mixolydian: [0, 2, 4, 5, 7, 9, 10],
    aeolian: [0, 2, 3, 5, 7, 8, 10],
    locrian: [0, 1, 3, 5, 6, 8, 10]
  };

  /* 每个和弦音在字母表上的步进，用于正确拼写升 / 降号 */
  var LETTER_STEPS = {
    sus2: [0, 1, 4],
    sus4: [0, 3, 4],
    six: [0, 2, 4, 5],
    m6: [0, 2, 4, 5],
    add9: [0, 2, 4, 8],
    nine: [0, 2, 4, 6, 8],
    maj9: [0, 2, 4, 6, 8],
    min9: [0, 2, 4, 6, 8]
  };
  Object.keys(QUALITIES).forEach(function (k) {
    QUALITIES[k].letters = LETTER_STEPS[k] ||
      (QUALITIES[k].intervals.length >= 4 ? [0, 2, 4, 6] : [0, 2, 4]);
  });

  var SCALE_LABEL = {
    major: '自然大调',
    naturalMinor: '自然小调',
    harmonicMinor: '和声小调',
    melodicMinor: '旋律小调',
    dorian: '多利亚调式',
    phrygian: '弗里几亚调式',
    lydian: '利底亚调式',
    mixolydian: '混合利底亚调式',
    aeolian: '爱奥利亚调式',
    locrian: '洛克里亚调式'
  };

  var ROMAN_MAJOR = ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'];

  /* ------------------------------------------------------------------
     音程：14 种（单八度内），从 root 出发的"低音 + 高音"对
     ------------------------------------------------------------------ */
  var INTERVALS = {
    P1:  { label: '纯一度', semitones: 0,  formula: '根音 → 根音',       color: '完全重合' },
    m2:  { label: '小二度', semitones: 1,  formula: '根音 → 小三度 - 全音', color: '极近，摩擦感' },
    M2:  { label: '大二度', semitones: 2,  formula: '根音 → 全音',       color: '相邻，级进' },
    m3:  { label: '小三度', semitones: 3,  formula: '根音 → 小三度',     color: '柔和幽暗' },
    M3:  { label: '大三度', semitones: 4,  formula: '根音 → 大三度',     color: '明亮开阔' },
    P4:  { label: '纯四度', semitones: 5,  formula: '根音 → 纯四度',     color: '纯净、空洞' },
    TT:  { label: '增四 / 减五', semitones: 6, formula: '三全音',          color: '紧张、不安' },
    P5:  { label: '纯五度', semitones: 7,  formula: '根音 → 纯五度',     color: '稳定、空洞' },
    m6:  { label: '小六度', semitones: 8,  formula: '根音 → 小六度',     color: '温暖、抒情' },
    M6:  { label: '大六度', semitones: 9,  formula: '根音 → 大六度',     color: '辉煌、明亮' },
    m7:  { label: '小七度', semitones: 10, formula: '根音 → 小七度',     color: '略带忧郁' },
    M7:  { label: '大七度', semitones: 11, formula: '根音 → 大七度',     color: '梦幻、漂浮' },
    P8:  { label: '纯八度', semitones: 12, formula: '根音 → 八度',       color: '完全融合' },
    A4:  { label: '增四度', semitones: 6,  formula: '根音 → 增四度',     color: '紧张、游移' },
    d5:  { label: '减五度', semitones: 6,  formula: '根音 → 减五度',     color: '与增四等音' }
  };

  /* 构造音程：返回 {root, top, interval, semitones} */
  function buildInterval(root, interval, octave) {
    var info = rootInfo(root);
    octave = octave == null ? 4 : octave;
    var desc = INTERVALS[interval];
    if (!desc) desc = INTERVALS.P5;
    var baseMidi = 12 * (octave + 1) + info.pc;
    var topMidi = baseMidi + desc.semitones;
    var topPc = ((info.pc + desc.semitones) % 12 + 12) % 12;
    return {
      root: { midi: baseMidi, pc: info.pc, name: info.name },
      top:  { midi: topMidi, pc: topPc,    name: pcName(topPc) },
      interval: interval,
      label: desc.label,
      semitones: desc.semitones,
      formula: desc.formula,
      color: desc.color,
      notes: [baseMidi, topMidi],
      symbol: info.name + '-' + pcName(topPc) + ' ' + desc.label
    };
  }

  /* 听辨用：随机返回一个音程 key（不含 A4/d5 与 TT 重复） */
  var INTERVAL_KEYS = ['P1','m2','M2','m3','M3','P4','TT','P5','m6','M6','m7','M7','P8'];
  function randomInterval() {
    var key = INTERVAL_KEYS[Math.floor(Math.random() * INTERVAL_KEYS.length)];
    return key;
  }

  /*
     playInterval("P5", { root:"C", octave:4, mode:"block"|"melodic" })
     返回 { duration, notes: [low, high] }
     mode="melodic"：低音先响 0.3s，再高音（模拟先后听）
     mode="block"：两音同时
  */
  function playInterval(interval, opts) {
    opts = opts || {};
    var iv = buildInterval(opts.root || 'C', interval, opts.octave || 4);
    var mode = opts.mode || 'block';
    var c = ensureContext();
    if (!c) return { duration: 0 };
    unlock();
    var t0 = c.currentTime + 0.02;
    var gap = opts.gap || 0.28;
    var dur = opts.duration || (mode === 'block' ? 2.0 : 2.0);
    var v1, v2;
    // 下行：音符顺序反转（冠音先，根音后）
    var n1 = opts.down ? iv.notes[1] : iv.notes[0];
    var n2 = opts.down ? iv.notes[0] : iv.notes[1];
    if (mode === 'melodic') {
      v1 = playMidi(n1, t0, dur, 0.95);
      v2 = playMidi(n2, t0 + gap, Math.max(0.9, dur - gap), 0.92);
      dur = dur + gap + 0.2;
    } else {
      v1 = playMidi(n1, t0, dur, 0.95);
      v2 = playMidi(n2, t0, dur, 0.95);
      dur = dur + 0.2;
    }
    return { duration: dur, notes: iv.notes, rootVoice: v1, topVoice: v2, interval: iv };
  }

  /* ------------------------------------------------------------------
     构建和弦
     ------------------------------------------------------------------ */

  function buildChord(root, quality, octave) {
    var q = QUALITIES[quality];
    if (!q) { quality = 'maj'; q = QUALITIES.maj; }
    octave = octave == null ? 4 : octave;
    var info = rootInfo(root);
    var base = 12 * (octave + 1) + info.pc;
    var notes = q.intervals.map(function (iv, i) {
      var midi = base + iv;
      var step = q.letters[i] == null ? 0 : q.letters[i];
      var name = spellNote(info.letterIdx + step, midi % 12);
      return {
        midi: midi,
        name: name,
        full: name + (Math.floor(midi / 12) - 1),
        interval: iv,
        degree: q.formula[i] || ''
      };
    });
    return {
      root: info.name,
      rootPc: info.pc,
      quality: quality,
      qualityLabel: q.label,
      family: q.family,
      formula: q.formula,
      color: q.color,
      mood: q.mood,
      intervals: q.intervals.slice(),
      notes: notes,
      symbol: info.name + q.suffix,
      octave: octave
    };
  }

  /* 解析 "C:maj" / "C:maj@4" / "A:min7" */
  function parseSpec(spec) {
    if (spec && typeof spec === 'object') return spec;
    var s = String(spec).trim();
    var octave = 4;
    var at = s.indexOf('@');
    if (at > -1) { octave = parseInt(s.slice(at + 1), 10); s = s.slice(0, at); }
    var parts = s.split(':');
    var root = parts[0];
    var quality = parts[1] || 'maj';
    return buildChord(root, quality, octave);
  }

  /* 转位：把前 n 个音各升高一个八度 */
  function invert(chord, n) {
    chord = parseSpec(chord);
    n = ((n % chord.notes.length) + chord.notes.length) % chord.notes.length;
    var notes = chord.notes.map(function (x) { return x.midi; });
    var moved = notes.splice(0, n);
    moved.forEach(function (m) { notes.push(m + 12); });
    notes.sort(function (a, b) { return a - b; });
    return {
      symbol: chord.symbol + (n ? ' / ' + pcName(notes[0]) : ''),
      chord: chord,
      notes: notes.map(function (m) {
        return { midi: m, name: pcName(m % 12), full: noteName(m) };
      })
    };
  }

  function notesText(chord) {
    chord = parseSpec(chord);
    return chord.notes.map(function (n) { return n.name; }).join(' · ');
  }

  function degreeChord(key, mode, degree, seventh) {
    var scale = SCALES[mode] || SCALES.major;
    var keyInfo = rootInfo(key);
    var i = ((degree - 1) % 7 + 7) % 7;
    var rootOffset = scale[i] + keyInfo.pc;
    var third = scale[(i + 2) % 7] + (i + 2 >= 7 ? 12 : 0) - scale[i];
    var fifth = scale[(i + 4) % 7] + (i + 4 >= 7 ? 12 : 0) - scale[i];
    var seventhIv = scale[(i + 6) % 7] + (i + 6 >= 7 ? 12 : 0) - scale[i];
    var quality = 'maj';
    if (third === 3 && fifth === 6) quality = 'dim';
    else if (third === 3) quality = 'min';
    else if (third === 4 && fifth === 8) quality = 'aug';
    if (seventh) {
      if (quality === 'maj' && seventhIv === 11) quality = 'maj7';
      else if (quality === 'maj' && seventhIv === 10) quality = 'dom7';
      else if (quality === 'min' && seventhIv === 10) quality = 'min7';
      else if (quality === 'dim' && seventhIv === 10) quality = 'm7b5';
      else if (quality === 'dim' && seventhIv === 9) quality = 'dim7';
      else if (quality === 'min' && seventhIv === 11) quality = 'minMaj7';
    }
    var rootName = spellNote(keyInfo.letterIdx + i, ((rootOffset % 12) + 12) % 12);
    var chord = buildChord(rootName, quality, 4);
    chord.degree = degree;
    chord.roman = romanFor(quality, degree);
    chord.key = keyInfo.name;
    chord.mode = mode;
    return chord;
  }

  function romanFor(quality, degree) {
    var base = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'][(degree - 1) % 7];
    if (quality === 'dim' || quality === 'm7b5' || quality === 'dim7') return base.toLowerCase() + '°';
    if (quality === 'min' || quality === 'min7' || quality === 'minMaj7' || quality === 'm6') return base.toLowerCase();
    return base;
  }

  function keyChords(key, mode, seventh) {
    var out = [];
    for (var d = 1; d <= 7; d++) out.push(degreeChord(key, mode, d, seventh));
    return out;
  }

  function scaleNotes(key, mode, octave) {
    var scale = SCALES[mode] || SCALES.major;
    var info = rootInfo(key);
    var base = 12 * ((octave == null ? 4 : octave) + 1) + info.pc;
    return scale.map(function (iv, i) {
      var midi = base + iv;
      var name = spellNote(info.letterIdx + i, midi % 12);
      return {
        midi: midi,
        name: name,
        full: name + (Math.floor(midi / 12) - 1),
        degree: i + 1
      };
    });
  }

  /* ------------------------------------------------------------------
     Web Audio 引擎
     ------------------------------------------------------------------ */

  var ctx = null;
  var master = null;
  var wet = null;
  var active = [];
  var MAX_VOICES = 120;
  var unlocked = false;
  var unlockQueue = null;   // Promise 队列：多个 play 同时等 unlock

  function ensureContext() {
    if (ctx) {
      // iOS 可能会再次挂起，每次拿到 ctx 都试一次 resume
      if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
        try { ctx.resume(); } catch(e) {}
      }
      return ctx;
    }
    var AC = global.AudioContext || global.webkitAudioContext;
    if (!AC) return null;

    // iOS 要求 new AudioContext 必须在用户手势里：
    // 故意先创建，再由 unlock() 在手势里 resume()
    try { ctx = new AC(); } catch(e) { return null; }

    master = ctx.createGain();
    master.gain.value = 0.82;

    var comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16;
    comp.knee.value = 20;
    comp.ratio.value = 5;
    comp.attack.value = 0.004;
    comp.release.value = 0.26;

    master.connect(comp);
    comp.connect(ctx.destination);

    // 混响 —— 一次性初始化
    initReverb();

    // 一些旧版 iOS 会在创建后立刻挂起，这里试一次立即 resume
    if (ctx.state === 'suspended') {
      try { ctx.resume(); } catch(e) {}
    }
    return ctx;
  }

  /**
   * 关键修复 — iOS Safari 兼容：
   * 1) 绑 touchstart + pointerdown + click 三保险（pointerdown 在部分 iOS 版本不触发）
   * 2) 在手势内 new AudioContext + resume()
   * 3) resume() 是 Promise，等它 resolve 再让上层 play
   */
  function installGestureUnlock() {
    function onFirstGesture() {
      // 强制创建 + resume，在用户触摸这个同步调用栈里执行
      ensureContext();
      unlock();
      // 全部移除
      try { document.removeEventListener('touchstart', onFirstGesture, true); } catch(e) {}
      try { document.removeEventListener('pointerdown', onFirstGesture, true); } catch(e) {}
      try { document.removeEventListener('click', onFirstGesture, true); } catch(e) {}
      try { window.removeEventListener('keydown', onFirstGesture, true); } catch(e) {}
    }
    // capture: true —— 在按钮 click 之前先跑到
    try { document.addEventListener('touchstart', onFirstGesture, { passive: true, capture: true }); } catch(e) {}
    try { document.addEventListener('pointerdown', onFirstGesture, { passive: true, capture: true }); } catch(e) {}
    try { document.addEventListener('click', onFirstGesture, { passive: true, capture: true }); } catch(e) {}
    try { window.addEventListener('keydown', onFirstGesture, { passive: true, capture: true }); } catch(e) {}
  }
  // 页面加载立刻绑（不必等 DOMContentLoaded，document 已经存在）
  installGestureUnlock();

  /**
   * iOS 后台回来补挂：
   * 用户切到别的 app 再切回来时，iOS Safari 会把 AudioContext 再次挂起。
   * visibilitychange + pageshow 双重保险。
   */
  function onPageVisible() {
    var c = ensureContext();
    if (c && c.state === 'suspended') {
      try { c.resume(); } catch(e) {}
    }
  }
  try { document.addEventListener('visibilitychange', onPageVisible); } catch(e) {}
  try { window.addEventListener('pageshow', onPageVisible); } catch(e) {}
  try { window.addEventListener('focus', onPageVisible); } catch(e) {}

  /**
   * ensureContext 创建 ctx 时顺带挂混响，一次性初始化
   */
  function initReverb() {
    if (!ctx || wet) return;   // 已初始化过
    var conv = ctx.createConvolver();
    conv.buffer = makeImpulse(2.1, 2.8);
    var wetGain = ctx.createGain();
    wetGain.gain.value = 0.20;
    wet = wetGain;
    wet.connect(conv);
    conv.connect(master);
  }

  function makeImpulse(seconds, decay) {
    var len = Math.floor(ctx.sampleRate * seconds);
    var buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (var ch = 0; ch < 2; ch++) {
      var data = buf.getChannelData(ch);
      for (var i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
      }
    }
    return buf;
  }

  /**
   * 修复版 unlock — iOS Safari 兼容
   * 
   * 问题：
   *   1) iOS Safari Web Audio Context 默认 suspended
   *   2) resume() 必须在用户手势（touchstart/click）里调用
   *   3) resume() 是异步的，返回 Promise
   *   4) pointerdown 在某些 iOS 版本不触发，已由 installGestureUnlock() 三保险覆盖
   * 
   * 解决：
   *   - 同步调用 resume 触发（iOS 允许在手势栈里同步 resume）
   *   - 同时用 Promise 队列确保异步也能等到
   */
  function unlock() {
    unlocked = true;
    var c = ensureContext();
    if (!c) return Promise.resolve(false);

    if (c.state === 'suspended') {
      try { c.resume(); } catch(e) {}
    }

    // 返回 Promise（给以后可能需要 await 的调用方）
    if (typeof c.resume === 'function') {
      try {
        var r = c.resume();
        if (r && typeof r.then === 'function') return r.then(function() { return true; });
      } catch(e) {}
    }
    return Promise.resolve(c.state !== 'suspended');
  }

  function prune(voice) {
    var i = active.indexOf(voice);
    if (i > -1) active.splice(i, 1);
  }

  function playMidi(midi, when, dur, velocity, opts) {
    var c = ensureContext();
    if (!c) return null;
    opts = opts || {};
    var t = when || c.currentTime;
    var freq = midiToFreq(midi);
    var peak = 0.15 * (velocity == null ? 1 : velocity);

    var out = c.createGain();
    out.gain.setValueAtTime(0.0001, t);
    out.gain.linearRampToValueAtTime(peak, t + 0.012);
    out.gain.exponentialRampToValueAtTime(Math.max(0.0001, peak * 0.42), t + 0.22);
    out.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    var filter = c.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(Math.min(5600, freq * 7 + 900), t);
    filter.Q.value = 0.55;
    filter.connect(out);
    out.connect(master);
    if (wet) out.connect(wet);

    var oscs = [];
    var layers = [
      { type: 'triangle', mul: 1, gain: 1, detune: 2 },
      { type: 'sine', mul: 2, gain: 0.32, detune: -2 },
      { type: 'sine', mul: 3, gain: 0.10, detune: 3 }
    ];

    layers.forEach(function (layer) {
      var osc = c.createOscillator();
      osc.type = layer.type;
      osc.frequency.setValueAtTime(freq * layer.mul, t);
      osc.detune.setValueAtTime(layer.detune, t);
      var g = c.createGain();
      g.gain.value = layer.gain;
      osc.connect(g);
      g.connect(filter);
      osc.start(t);
      osc.stop(t + dur + 0.08);
      oscs.push(osc);
    });

    var voice = { oscs: oscs, gain: out, end: t + dur + 0.1 };
    active.push(voice);
    if (active.length > MAX_VOICES) {
      var old = active.shift();
      if (old) stopVoice(old, true);
    }
    oscs[0].onended = function () { prune(voice); };
    return voice;
  }

  function stopVoice(voice, hard) {
    if (!voice) return;
    var now = ctx ? ctx.currentTime : 0;
    try {
      voice.gain.gain.cancelScheduledValues(now);
      voice.gain.gain.setTargetAtTime(0.0001, now, hard ? 0.01 : 0.04);
      voice.oscs.forEach(function (o) {
        try { o.stop(now + 0.12); } catch (e) {}
      });
    } catch (e) {}
  }

  function stopAll() {
    active.slice().forEach(function (v) { stopVoice(v, true); });
    active = [];
  }

  /*
     playChord("C:maj", { mode:'block'|'arp'|'down', duration, velocity, onend })
  */
  function playChord(spec, opts) {
    opts = opts || {};
    var chord = parseSpec(spec);
    var midis = (chord.notes || []).map(function (n) { return n.midi; });
    return playMidis(midis, opts);
  }

  function playMidis(midis, opts) {
    opts = opts || {};
    var c = ensureContext();
    if (!c) return { duration: 0 };
    unlock();
    var mode = opts.mode || 'block';
    var dur = opts.duration || (mode === 'block' ? 1.9 : 1.7);
    var t0 = c.currentTime + (opts.delay || 0.02);
    var velocity = opts.velocity == null ? 1 : opts.velocity;
    var notes = midis.slice().sort(function (a, b) { return a - b; });
    if (mode === 'down') notes.reverse();

    if (mode === 'block' || mode === 'roll') {
      var spread = mode === 'roll' ? 0.035 : 0;
      notes.forEach(function (m, i) {
        playMidi(m, t0 + i * spread, dur, velocity);
      });
    } else {
      var gap = opts.gap || 0.085;
      notes.forEach(function (m, i) {
        playMidi(m, t0 + i * gap, Math.max(0.9, dur - i * 0.04), velocity * 0.92);
      });
      dur = Math.max(dur, gap * notes.length + 0.9);
    }
    return { duration: dur + 0.25, notes: notes };
  }

  /*
     playSequence([chord|spec, ...], {
       bpm, beats, mode, gap, onstep(i), onend()
     })
  */
  function playSequence(chords, opts) {
    opts = opts || {};
    var c = ensureContext();
    if (!c) return { stop: function () {}, total: 0 };
    unlock();
    var bpm = opts.bpm || 84;
    var beats = opts.beats || 2;
    var mode = opts.mode || 'block';
    var slot = (60 / bpm) * beats;
    var t0 = c.currentTime + 0.08;
    var timers = [];
    var voices = [];
    var stopped = false;

    chords.forEach(function (item, i) {
      var chord = parseSpec(item);
      var midis = chord.notes.map(function (n) { return n.midi; });
      var start = t0 + i * slot;
      var delay = start - c.currentTime;
      if (mode === 'block' || mode === 'roll') {
        midis.forEach(function (m, k) {
          var v = playMidi(m, start + (mode === 'roll' ? k * 0.025 : 0), slot * (opts.hold || 0.92), 0.92);
          if (v) voices.push(v);
        });
      } else if (mode === 'arp-up' || mode === 'arp-down') {
        var seq = midis.slice().sort(function (a, b) { return a - b; });
        if (mode === 'arp-down') seq.reverse();
        var gap = slot / Math.max(seq.length, 1) * 0.72;
        seq.forEach(function (m, k) {
          var v = playMidi(m, start + k * gap, Math.max(0.85, slot * 0.8 - k * gap), 0.88);
          if (v) voices.push(v);
        });
      } else if (mode === 'block-arp') {
        midis.forEach(function (m, k) {
          var v = playMidi(m, start + k * 0.05, Math.max(1, slot * 0.94 - k * 0.05), 0.85);
          if (v) voices.push(v);
        });
      }
      if (typeof opts.onstep === 'function') {
        timers.push(global.setTimeout(function () {
          if (!stopped) opts.onstep(i);
        }, Math.max(0, delay * 1000)));
      }
    });

    var total = chords.length * slot;
    timers.push(global.setTimeout(function () {
      if (!stopped && typeof opts.onend === 'function') opts.onend();
    }, total * 1000 + 260));

    return {
      total: total,
      stop: function () {
        stopped = true;
        timers.forEach(function (t) { global.clearTimeout(t); });
        voices.forEach(function (v) { stopVoice(v, false); });
        if (typeof opts.onend === 'function') opts.onend();
      }
    };
  }

  /* ------------------------------------------------------------------
     钢琴键盘组件
     ------------------------------------------------------------------ */

  function createPiano(el, opts) {
    opts = opts || {};
    var start = opts.start == null ? 48 : opts.start;
    var octaves = opts.octaves || 2;
    var end = start + octaves * 12;
    var whites = [];
    for (var m = start; m < end; m++) if (!isBlack(m)) whites.push(m);
    var whiteW = 100 / whites.length;

    el.classList.add('piano');
    el.innerHTML = '<div class="piano__keys"></div>';
    var keysEl = el.querySelector('.piano__keys');
    var keyEls = {};

    whites.forEach(function (midi, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'piano__key piano__key--white';
      b.style.left = (i * whiteW) + '%';
      b.style.width = whiteW + '%';
      b.setAttribute('aria-label', noteName(midi));
      b.dataset.midi = midi;
      b.innerHTML = '<span class="piano__label">' + pcName(midi % 12) +
        (midi % 12 === 0 ? '<br>' + (Math.floor(midi / 12) - 1) : '') + '</span>';
      keysEl.appendChild(b);
      keyEls[midi] = b;
    });

    /* 黑键：左侧紧邻的白键数量决定位置 */
    for (var bm = start; bm < end; bm++) {
      if (!isBlack(bm)) continue;
      var before = whites.filter(function (w) { return w < bm; }).length;
      var key = document.createElement('button');
      key.type = 'button';
      key.className = 'piano__key piano__key--black';
      key.style.left = (before * whiteW - whiteW * 0.31) + '%';
      key.style.width = (whiteW * 0.62) + '%';
      key.setAttribute('aria-label', noteName(bm));
      key.dataset.midi = bm;
      keysEl.appendChild(key);
      keyEls[bm] = key;
    }

    function press(midi, velocity) {
      playMidi(midi, ctx ? ctx.currentTime + 0.01 : 0, 1.6, velocity || 0.95);
      flash(midi);
      if (typeof opts.onNote === 'function') opts.onNote(midi);
    }

    var flashTimers = {};
    function flash(midi) {
      var k = keyEls[midi];
      if (!k) return;
      // flash 用独立类 .flash-on，不会冲掉 setHighlight 设置的永久 .is-on
      k.classList.add('flash-on');
      global.clearTimeout(flashTimers[midi]);
      flashTimers[midi] = global.setTimeout(function () {
        k.classList.remove('flash-on');
      }, 420);
    }

    keysEl.addEventListener('click', function (e) {
      var k = e.target.closest('.piano__key');
      if (!k) return;
      unlock();
      press(parseInt(k.dataset.midi, 10));
    });

    var api = {
      el: el,
      setHighlight: function (midis) {
        Object.keys(keyEls).forEach(function (m) {
          keyEls[m].classList.toggle('is-on', midis.indexOf(parseInt(m, 10)) > -1);
        });
      },
      setHighlightPcs: function (pcs) {
        Object.keys(keyEls).forEach(function (m) {
          var midi = parseInt(m, 10);
          keyEls[m].classList.toggle('is-on', pcs.indexOf(((midi % 12) + 12) % 12) > -1);
        });
      },
      clear: function () {
        Object.keys(keyEls).forEach(function (m) {
          keyEls[m].classList.remove('is-on');
        });
      },
      flash: flash,
      play: press
    };
    return api;
  }

  /* ------------------------------------------------------------------
     导出
     ------------------------------------------------------------------ */

  global.HT = {
    PC: PC,
    QUALITIES: QUALITIES,
    SCALES: SCALES,
    SCALE_LABEL: SCALE_LABEL,
    ROMAN_MAJOR: ROMAN_MAJOR,
    pc: pc,
    pcName: pcName,
    noteName: noteName,
    midiToFreq: midiToFreq,
    isBlack: isBlack,
    buildChord: buildChord,
    parseSpec: parseSpec,
    invert: invert,
    notesText: notesText,
    degreeChord: degreeChord,
    keyChords: keyChords,
    scaleNotes: scaleNotes,
    romanFor: romanFor,
    unlock: unlock,
    stopAll: stopAll,
    INTERVALS: INTERVALS,
    INTERVAL_KEYS: INTERVAL_KEYS,
    buildInterval: buildInterval,
    randomInterval: randomInterval,
    playInterval: playInterval,
    playChord: playChord,
    playMidis: playMidis,
    playSequence: playSequence,
    createPiano: createPiano
  };

})(window);
