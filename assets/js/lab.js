/* ==========================================================================
   交互实验中心 · lab.js
   把 lab.html 里 8 个 DOM 占位变成能听能点的和声实验
   所有音频统一走 theory.js 的全局 HT
   ========================================================================== */

(function () {
  'use strict';
  if (!window.HT) return;
  var HT = window.HT;

  /* ---------- 通用辅助 ---------- */
  function armRemove(el, ms) {
    if (el._t) clearTimeout(el._t);
    el._t = setTimeout(function () { el.classList.remove('is-playing'); }, Math.max(120, ms));
    el.classList.add('is-playing');
  }
  function stopBtn(el) {
    if (el._t) { clearTimeout(el._t); el._t = null; }
    el.classList.remove('is-playing');
  }
  function qs(root, sel) { return root.querySelector(sel); }
  function qsa(root, sel) { return root.querySelectorAll(sel); }
  function toast(root, msg, ms) {
    var old = root.querySelector('.lab-toast');
    if (old) old.parentNode.removeChild(old);
    var t = document.createElement('div');
    t.className = 'lab-toast';
    t.textContent = msg;
    t.style.cssText = 'position:absolute;top:0;left:0;right:0;background:rgba(0,0,0,.78);color:#fff;padding:6px 10px;font-size:13px;border-radius:4px;z-index:10;pointer-events:none;transition:opacity .3s;opacity:0';
    root.style.position = root.style.position || 'relative';
    root.appendChild(t);
    requestAnimationFrame(function () { t.style.opacity = '1'; });
    clearTimeout(root._toastT);
    root._toastT = setTimeout(function () {
      t.style.opacity = '0';
      setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 320);
    }, ms || 1600);
  }

  /* ================================================================
     实验 01 · 和弦构造器 + 音程听辨（共用一个钢琴）
     ================================================================ */
  (function () {
    var el = document.getElementById('lab-triad');
    if (!el) return;
    var QUALITY_MAP = { Maj: 'maj', min: 'min', dim: 'dim', aug: 'aug', '7': 'dom7', maj7: 'maj7' };
    var ROOTS = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];

    var state = { root: 'C', quality: 'maj' };
    var rootSelect = qs(el, 'select');
    var segBtns = qsa(el, '.seg > button');
    var pianoEl = qs(el, '.piano');
    var playBtns = qsa(el, '.control-row .play-btn');

    // —— 音程听辨状态 & DOM ——
    var lastInterval = null;
    var earScore = 0, earTotal = 0;
    var INTERVALS_IDX = ['m2', 'M2', 'm3', 'M3', 'P4', 'TT', 'P5', 'm6', 'M6', 'm7', 'M7', 'P8'];
    var SEMIS = { m2: 1, M2: 2, m3: 3, M3: 4, P4: 5, TT: 6, P5: 7, m6: 8, M6: 9, m7: 10, M7: 11, P8: 12 };
    var INTERVAL_NAMES_CN = ['小二度','大二度','小三度','大三度','纯四度','增四/减五','纯五度','小六度','大六度','小七度','大七度','纯八度'];
    var intervalPlay = qs(el, '.interval-play');
    var earOpts = qsa(el, '.ear-options > button');
    var badge = qs(el, '.value-badge');

    // 填充根音 select
    if (rootSelect && rootSelect.options.length === 0) {
      ROOTS.forEach(function (r) {
        var o = document.createElement('option');
        o.value = r; o.textContent = r;
        rootSelect.appendChild(o);
      });
    }

    // 高亮默认性质
    segBtns.forEach(function (b) {
      if (b.textContent.trim() === 'Maj') b.classList.add('is-active');
    });

    // 创建钢琴：覆盖 C3(48) → B4(71)，buildChord(x, y, 4) 根音在 C4(60)
    var pianoApi = null;
    if (pianoEl) {
      pianoApi = HT.createPiano(pianoEl, { start: 48, octaves: 2 });
    }

    // 动态 readout
    var readout = qs(el, '.readout');
    if (!readout && pianoEl) {
      readout = document.createElement('div');
      readout.className = 'readout';
      readout.style.cssText = 'font-family:Menlo,monospace;font-size:15px;color:#a17a24;margin:.4rem 0;text-align:center';
      pianoEl.parentNode.insertBefore(readout, pianoEl.nextSibling);
    }

    function renderChord() {
      var chord = HT.buildChord(state.root, state.quality, 4);
      if (pianoApi) pianoApi.setHighlight(chord.notes.map(function (n) { return n.midi; }));
      if (readout) readout.textContent = chord.symbol + '  →  ' + chord.notes.map(function (n) { return n.name; }).join(' · ');
    }

    // 和弦控件事件
    if (rootSelect) rootSelect.addEventListener('change', function () { state.root = rootSelect.value; renderChord(); });
    segBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        segBtns.forEach(function (x) { x.classList.remove('is-active'); });
        b.classList.add('is-active');
        state.quality = QUALITY_MAP[b.textContent.trim()] || 'maj';
        renderChord();
      });
    });

    // 整和弦 / 分解（play-btn 在 .control-row 里，但 interval-play 也用了 play-btn）
    // 精确选择和弦区域的两个 play-btn（排除音程按钮）
    var chordPlayRow = qsa(el, '.control-row');
    var chordPlayBtns = [];
    chordPlayRow.forEach(function (row) {
      var pbs = row.querySelectorAll('button.play-btn');
      pbs.forEach(function (pb) {
        if (pb !== intervalPlay) chordPlayBtns.push(pb);
      });
    });
    if (chordPlayBtns[0]) chordPlayBtns[0].addEventListener('click', function () {
      HT.stopAll(); HT.unlock();
      var info = HT.playChord(state.root + ':' + state.quality, { mode: 'block' });
      armRemove(chordPlayBtns[0], (info.duration || 1900) * 1000);
    });
    if (chordPlayBtns[1]) chordPlayBtns[1].addEventListener('click', function () {
      HT.stopAll(); HT.unlock();
      var info = HT.playChord(state.root + ':' + state.quality, { mode: 'arp' });
      armRemove(chordPlayBtns[1], (info.duration || 2000) * 1000);
    });

    /* —— 音程听辨 —— */
    function updateBadge() {
      if (badge) badge.textContent = '得分：' + earScore + ' / ' + earTotal;
    }
    function pickInterval() {
      lastInterval = HT.randomInterval();
      HT.stopAll(); HT.unlock();
      var info = HT.playInterval(lastInterval, { root: 'C', octave: 4, mode: 'melodic', gap: 0.28 });
      // 钢琴高亮根音 C4(60) + 冠音
      if (pianoApi) {
        var top = 60 + (SEMIS[lastInterval] || 7);
        pianoApi.setHighlight([60, top]);
      }
      armRemove(intervalPlay, info.duration * 1000);
    }
    if (intervalPlay) intervalPlay.addEventListener('click', pickInterval);
    earOpts.forEach(function (b, i) {
      b.addEventListener('click', function () {
        HT.unlock();
        var chosen = INTERVALS_IDX[i];
        earTotal++;
        if (chosen === lastInterval) {
          earScore++;
          b.classList.add('is-correct');
          setTimeout(function () { b.classList.remove('is-correct'); }, 600);
        } else {
          b.classList.add('is-wrong');
          setTimeout(function () { b.classList.remove('is-wrong'); }, 600);
          earOpts.forEach(function (o, j) {
            if (INTERVALS_IDX[j] === lastInterval) {
              o.classList.add('is-correct');
              setTimeout(function () { o.classList.remove('is-correct'); }, 900);
            }
          });
        }
        updateBadge();
        setTimeout(function () { pickInterval(); }, 900);
      });
    });

    // 初始：和弦高亮，同时随机播一个音程让用户听
    renderChord();
    // 延迟一下再 pick，避免 renderChord 的高亮被 pickInterval 覆盖
    setTimeout(pickInterval, 400);
  })();

  /* ================================================================
     实验 03 · 四部和声写作器（#lab-satb）
     改成示例模式：4 个预置示例按钮 → 播放 + 分析
     ================================================================ */
  (function () {
    var el = document.getElementById('lab-satb');
    if (!el) return;
    var panel = qs(el, '.lab-panel');
    var fb = qs(el, '.ear-feedback');
    var hint = qs(el, '.lab-panel__title');

    // 动态插入按钮行
    var row = document.createElement('div');
    row.className = 'control-row satb-rows';
    row.innerHTML = '' +
      '<button class="play-btn" data-satb="good" type="button">✅ 正确示例 I-IV-V-I</button>' +
      '<button class="play-btn" data-satb="parallel5" type="button">⚠ 平行五度示例</button>' +
      '<button class="play-btn" data-satb="cross" type="button">⚠ 声部交叉示例</button>' +
      '<button class="play-btn" data-satb="same-dir" type="button">⚠ 四部同向示例</button>';
    // 插入到 .lab-panel__title 后面（如果 hint 存在）
    if (hint) hint.parentNode.insertBefore(row, hint.nextSibling);
    else if (panel) panel.appendChild(row);

    // 四段 SATB：每段是 [[S,A,T,B], [S,A,T,B], ...]
    // good: C大调 I-IV-V-I 正确连接
    var SATB_DATA = {
      good: {
        title: '✅ 和声连接法，允许反向五度',
        seqs: [
          [72, 67, 64, 60],   // I   C: S C5 A G4 T E4 B C4
          [72, 67, 65, 53],   // IV  F: S C5 A F4 T C4 B F3
          [71, 66, 62, 55],   // V   G: S B4 A D4 T D3 B G3
          [72, 67, 64, 48]    // I   C: S C5 A G4 T E4 B C3
        ]
      },
      parallel5: {
        title: '❌ 第 1→2 小节 Soprano/Bass 出现平行五度（C5-G3 → F5-C4 即 C-G → F-C）',
        seqs: [
          [72, 67, 64, 60],   // I
          [77, 69, 65, 65]    // IV  但 S=77 F5, B=65 C4 → S从72→77 (C→F +5), B从60→65 (C→F +5) → 平行五度 简化
        ]
      },
      cross: {
        title: '❌ Alto 超过 Tenor，声部交叉（A > T）',
        seqs: [
          [72, 67, 64, 60],   // I
          [70, 70, 62, 55]    // 故意让 Alto=70, Tenor=62 → A > T
        ]
      },
      'same-dir': {
        title: '❌ 四个声部同向跳进（全部向上），违反四部和声规范',
        seqs: [
          [72, 67, 64, 60],
          [76, 72, 69, 65]    // 全部向上
        ]
      }
    };

    function showFeedback(text, good) {
      if (!fb) return;
      fb.textContent = text;
      fb.style.color = good ? 'var(--c-success,#4a9a6a)' : 'var(--c-error,#b85450)';
    }

    function playSatbList(list) {
      // list 是 [[S,A,T,B], ...]，每小节同时响
      HT.unlock();
      // 用 playSequence，每个 item 用 playMidis 手动拼：传数组的数组 → 需要自定义
      // 简化：逐次 playMidis + setTimeout，或者用 playSequence 的 onstep 拼 midi 组
      // playSequence 接受 chord 或 spec，我们手动用 setInterval 方式
      var idx = 0;
      var gap = 900; // ms per chord
      function playNext() {
        if (idx >= list.length) return;
        var midis = list[idx].slice().sort(function (a, b) { return a - b; });
        HT.playMidis(midis, { mode: 'block', duration: 1.2 });
        idx++;
        if (idx < list.length) setTimeout(playNext, gap);
      }
      playNext();
    }

    qsa(row, '[data-satb]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        HT.stopAll();
        var key = btn.dataset.satb;
        var data = SATB_DATA[key];
        if (!data) return;
        showFeedback(data.title, key === 'good');
        armRemove(btn, 3000);
        playSatbList(data.seqs);
      });
    });

    // 原 play-btn：直接示例 good
    var legacyBtn = qs(el, '.play-btn');
    if (legacyBtn && legacyBtn !== qsa(row, '[data-satb]')[0]) {
      legacyBtn.addEventListener('click', function () {
        HT.stopAll();
        showFeedback(SATB_DATA.good.title, true);
        playSatbList(SATB_DATA.good.seqs);
      });
    }
  })();

  /* ================================================================
     实验 04 · 副属构建器（#lab-secondary）
     ================================================================ */
  (function () {
    var el = document.getElementById('lab-secondary');
    if (!el) return;
    var sel = qs(el, 'select');
    var btn = qs(el, '.play-btn');
    var panel = qs(el, '.lab-panel');
    var fb;
    if (panel) {
      fb = document.createElement('p');
      fb.className = 'ear-feedback';
      panel.appendChild(fb);
    }

    var KEY = 'C';
    var TONIC_DEGREE = { ii: 2, iii: 3, IV: 4, V: 5, vi: 6 };
    // C 大调顺阶 7 和弦的根音（字母）
    var SCALE_ROOTS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
    var SCALE_QUALITY = ['maj', 'min', 'min', 'maj', 'maj', 'min', 'dim'];

    function qualityOfDegree(d) { return SCALE_QUALITY[d - 1] || 'maj'; }

    function buildVofX(tempRoot, tempQuality) {
      // V/xx 根音 = tempRoot 上方纯五度（+7 semitones）
      var tempChord = HT.buildChord(tempRoot, tempQuality, 4);
      var VrootMidi = tempChord.rootPc + 7;
      var VrootName = HT.pcName(VrootMidi);
      return {
        VrootName: VrootName,
        VrootPc: ((VrootMidi % 12) + 12) % 12,
        tempRoot: tempChord.root,
        tempQuality: tempQuality,
        vChord: HT.buildChord(VrootName, 'dom7', 4),
        tempChord: tempChord
      };
    }

    function explain(sym) {
      if (!fb) return;
      var ql = sym.tempQuality === 'maj' ? '大三和弦' :
               sym.tempQuality === 'min' ? '小三和弦' :
               sym.tempQuality + '和弦';
      fb.textContent = '在 ' + KEY + ' 大调中，V/' + sel.value + ' = ' + sym.vChord.symbol + '，解决到 ' + sym.tempRoot + ' ' + ql;
      fb.style.color = 'var(--c-text,#222)';
    }

    if (btn) btn.addEventListener('click', function () {
      HT.stopAll(); HT.unlock();
      var degree = TONIC_DEGREE[sel.value] || 2;
      var tempRoot = SCALE_ROOTS[degree - 1];
      var tempQuality = qualityOfDegree(degree);
      var sym = buildVofX(tempRoot, tempQuality);
      explain(sym);
      var info = HT.playSequence([sym.vChord.symbol, sym.tempRoot + ':' + tempQuality], { bpm: 88, beats: 2, mode: 'block' });
      armRemove(btn, 4500);
    });
  })();

  /* ================================================================
     实验 05 · 罗马数字分析器（#lab-rn）
     ================================================================ */
  (function () {
    var el = document.getElementById('lab-rn');
    if (!el) return;
    var keySelect = qs(el, 'select');
    var chordInput = qs(el, 'input');
    var btn = qs(el, '.play-btn');
    var fb = qs(el, '.ear-feedback');

    // 调性 select 填充
    var KEYS = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
    if (keySelect && keySelect.options.length === 0) {
      KEYS.forEach(function (k) {
        var o = document.createElement('option');
        o.value = k;
        o.textContent = k;
        keySelect.appendChild(o);
      });
      keySelect.value = 'C';
    }

    if (chordInput) chordInput.placeholder = '如 C:maj / G:dom7 / Am';
    if (chordInput && !chordInput.value) chordInput.value = 'G:maj';

    function analyze(key, chordSpec) {
      var chord;
      try { chord = HT.parseSpec(chordSpec); } catch (e) { return '和弦格式无法识别，请输入如 "C:maj"'; }
      if (!chord) return '和弦格式无法识别';
      var chords7 = HT.keyChords(key, 'major', true);
      var match = chords7.find(function (c) {
        return c.rootPc === chord.rootPc && JSON.stringify(c.intervals) === JSON.stringify(chord.intervals);
      });
      if (match) return '在 ' + key + ' 大调中，' + chord.symbol + ' = ' + match.roman + '（' + match.qualityLabel + '）';
      var chords3 = HT.keyChords(key, 'major', false);
      match = chords3.find(function (c) {
        return c.rootPc === chord.rootPc && JSON.stringify(c.intervals) === JSON.stringify(chord.intervals);
      });
      if (match) return '在 ' + key + ' 大调中，' + chord.symbol + ' = ' + match.roman + '（' + match.qualityLabel + '，三和弦匹配）';
      return '未匹配 ' + key + ' 大调顺阶和弦，可能是变化和弦（副属、借用、减七等）';
    }

    if (btn) btn.addEventListener('click', function () {
      HT.unlock();
      var key = keySelect ? keySelect.value : 'C';
      var input = chordInput ? chordInput.value.trim() : '';
      if (!input) { if (fb) fb.textContent = '请输入和弦'; return; }
      var result = analyze(key, input);
      if (fb) fb.textContent = result;
      fb.style.color = result.indexOf('未匹配') > -1 ? 'var(--c-error,#b85450)' : 'var(--c-accent,#d8b062)';
    });

    // 回车分析
    if (chordInput) chordInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); if (btn) btn.click(); }
    });
  })();

  /* ================================================================
     实验 06 · 和声功能圈（#lab-circle）
     ================================================================ */
  (function () {
    var el = document.getElementById('lab-circle');
    if (!el) return;
    var svg = qs(el, 'svg');
    var fb = qs(el, '.ear-feedback');
    var panel = qs(el, '.lab-panel');

    // 三个 circle 元素：按 cx 或 text 找
    var circles = svg ? qsa(svg, 'circle') : [];
    // 跳过大圆（cx=150 cy=150 r=120 带 stroke-dasharray）
    circles = Array.prototype.filter.call(circles, function (c) {
      return !c.getAttribute('stroke-dasharray') && !c.getAttribute('cx') === null;
    });

    var CHORD_MAP = { T: 'C:maj', S: 'F:maj', D: 'G:maj' };
    var COLOR_GOLD = '#d8b062';

    function highlight(c) {
      if (!c) return;
      c.setAttribute('stroke', COLOR_GOLD);
      c.setAttribute('stroke-width', '4');
      clearTimeout(c._hlT);
      c._hlT = setTimeout(function () {
        c.removeAttribute('stroke');
        c.removeAttribute('stroke-width');
      }, 900);
    }

    // 用 text 标签判断哪个是 T / S / D
    var texts = svg ? qsa(svg, 'text') : [];
    var nodeMap = {};
    texts.forEach(function (t) {
      var name = t.textContent.trim();
      if (CHORD_MAP[name]) nodeMap[name] = t.previousElementSibling; // circle 在 text 前
    });

    ['T', 'S', 'D'].forEach(function (name) {
      var c = nodeMap[name];
      if (!c) return;
      c.style.cursor = 'pointer';
      c.addEventListener('click', function () {
        HT.stopAll(); HT.unlock();
        highlight(c);
        var spec = CHORD_MAP[name];
        HT.playChord(spec, { mode: 'block' });
        if (fb) fb.textContent = name + ' 功能 → ' + spec;
      });
    });

    // 动态插入两个按钮
    var row = document.createElement('div');
    row.className = 'control-row';
    row.style.marginTop = '.5rem';
    row.innerHTML = '' +
      '<button class="play-btn" type="button" data-circle="loop">▶ 播放 T→S→D→T 循环</button>' +
      '<button class="play-btn" type="button" data-circle="break">⚠ 播放 V→V（打断循环）</button>';
    if (panel) panel.appendChild(row);

    qsa(row, '[data-circle]').forEach(function (b) {
      b.addEventListener('click', function () {
        HT.stopAll(); HT.unlock();
        if (b.dataset.circle === 'loop') {
          HT.playSequence(['C:maj', 'F:maj', 'G:maj', 'C:maj'], {
            bpm: 72, beats: 2, mode: 'block',
            onend: function () { if (fb) fb.textContent = 'T → S → D → T，和声回到"家"'; }
          });
          if (fb) fb.textContent = '播放 T → S → D → T 循环...';
          armRemove(b, 6500);
        } else {
          HT.playSequence(['G:maj', 'G:maj'], { bpm: 72, beats: 2, mode: 'block' });
          if (fb) fb.textContent = 'V→V 连续，和声逻辑断裂';
          armRemove(b, 3500);
        }
      });
    });
  })();

  /* ================================================================
     实验 07 · 减七等音重解（#lab-dim7）
     ================================================================ */
  (function () {
    var el = document.getElementById('lab-dim7');
    if (!el) return;
    var btns = qsa(el, '.play-btn');
    var panel = qs(el, '.lab-panel');
    var fb = qs(el, '.ear-feedback');

    // 四个等音根音 + 解决目标
    var ROOTS = [
      { root: 'B', enharmonic: 'B',  target: 'C',  label: 'Bdim7' },
      { root: 'D', enharmonic: 'D',  target: 'D',  label: 'Ddim7' },
      { root: 'F', enharmonic: 'F',  target: 'F',  label: 'Fdim7' },
      { root: 'G#', enharmonic: 'Ab', target: 'Ab', label: 'Abdim7' }
    ];

    // 第一个按钮：播放 Bdim7
    if (btns[0]) {
      btns[0].addEventListener('click', function () {
        HT.stopAll(); HT.unlock();
        var info = HT.playChord('B:dim7', { mode: 'block' });
        if (fb) fb.textContent = 'Bdim7（减七和弦，四个音等距小三度）';
        armRemove(btns[0], (info.duration || 2000) * 1000);
      });
    }

    // 第二个按钮：切换等音拼写（演示）
    var spellIdx = 0;
    if (btns[1]) {
      btns[1].addEventListener('click', function () {
        HT.stopAll(); HT.unlock();
        spellIdx = (spellIdx + 1) % ROOTS.length;
        var r = ROOTS[spellIdx];
        HT.playChord(r.root + ':dim7', { mode: 'block' });
        if (fb) fb.textContent = '等音重排：' + r.label + '（根音 = ' + r.root + '） → 指向 ' + r.target + ' 大调 vii°₇';
        armRemove(btns[1], 2500);
      });
    }

    // 动态插入四个"解决到"按钮（在 ROOTS.forEach 里直接绑定事件避免闭包问题）
    var row = document.createElement('div');
    row.className = 'control-row';
    row.style.marginTop = '.5rem';
    ROOTS.forEach(function (r) {
      var b = document.createElement('button');
      b.className = 'play-btn';
      b.type = 'button';
      b.textContent = '→ 解决到 ' + r.target + ' 大调 vii°₇→I';
      row.appendChild(b);
      b.addEventListener('click', function () {
        HT.stopAll(); HT.unlock();
        HT.playSequence([r.root + ':dim7', r.target + ':maj'], {
          bpm: 72, beats: 2, mode: 'block',
          onend: function () { if (fb) fb.textContent = r.label + ' → ' + r.target + ':maj 解决完成'; }
        });
        armRemove(b, 3500);
      });
    });
    if (panel) panel.appendChild(row);
  })();

  /* ================================================================
     实验 08 · 终止式识别器（#lab-cadence）
     ================================================================ */
  (function () {
    var el = document.getElementById('lab-cadence');
    if (!el) return;
    var btnPlay = qs(el, '.play-btn');
    var badge = qs(el, '.value-badge');
    var opts = qsa(el, '.ear-options > button');

    var state = { score: 0, total: 0, lastCadence: null };

    var CADENCES = [
      { key: 'PAC', label: '完满正格 PAC',  spec: ['F:maj', 'G:maj', 'C:maj'], beat: 2 },
      { key: 'IAC', label: '不完满正格 IAC', spec: ['C:maj', 'G:maj', 'C:maj'], beat: 2 },
      { key: 'HC',  label: '半终止 HC',       spec: ['C:maj', 'G:maj'],             beat: 2 },
      { key: 'PGC', label: '变格终止',        spec: ['C:maj', 'F:maj', 'C:maj'],     beat: 2 }
    ];

    function updateBadge() {
      if (badge && !badge.hasAttribute('data-i18n')) {
        badge.textContent = '得分：' + state.score + ' / ' + state.total;
      }
    }

    function pick() {
      HT.stopAll(); HT.unlock();
      var k = Math.floor(Math.random() * CADENCES.length);
      state.lastCadence = CADENCES[k].key;
      var panel = qs(el, '.lab-panel');
      if (panel) toast(panel, '请听 → 然后选终止式');
      HT.playSequence(CADENCES[k].spec, { bpm: 68, beats: CADENCES[k].beat, mode: 'block' });
      armRemove(btnPlay, 4500);
    }

    if (btnPlay) btnPlay.addEventListener('click', function () {
      pick();
    });

    opts.forEach(function (b, i) {
      // 按按钮文字匹配 key
      var labelMatch = CADENCES.findIndex(function (c) {
        return b.textContent.indexOf(c.key) > -1 || (c.key === 'PGC' && b.textContent.indexOf('变格') > -1);
      });
      var key = CADENCES[labelMatch >= 0 ? labelMatch : i].key;
      b.addEventListener('click', function () {
        HT.unlock();
        state.total++;
        if (key === state.lastCadence) {
          state.score++;
          b.classList.add('is-correct');
          setTimeout(function () { b.classList.remove('is-correct'); }, 600);
        } else {
          b.classList.add('is-wrong');
          setTimeout(function () { b.classList.remove('is-wrong'); }, 600);
          opts.forEach(function (o, j) {
            var lm = CADENCES.findIndex(function (c) {
              return o.textContent.indexOf(c.key) > -1 || (c.key === 'PGC' && o.textContent.indexOf('变格') > -1);
            });
            var okKey = CADENCES[lm >= 0 ? lm : j].key;
            if (okKey === state.lastCadence) {
              o.classList.add('is-correct');
              setTimeout(function () { o.classList.remove('is-correct'); }, 900);
            }
          });
        }
        updateBadge();
        setTimeout(pick, 900);
      });
    });
  })();

  /* ================================================================
     全局：键盘 ESC 停止所有音
     ================================================================ */
  /* ================================================================
     手机全屏横屏模式：所有 .lab-panel 自动加按钮
     ================================================================ */
  (function () {
    if (window.matchMedia && !window.matchMedia('(max-width: 900px)').matches) return;  // 只在移动设备加

    var panels = document.querySelectorAll('.lab-panel');
    panels.forEach(function (panel) {
      // 跳过没钢琴的面板（四部和声等）——这些全屏没意义
      if (!panel.querySelector('.piano')) return;

      var btn = document.createElement('button');
      btn.className = 'lab-fs-btn';
      btn.type = 'button';
      btn.innerHTML = '⛶';
      btn.setAttribute('aria-label', '全屏横屏');
      btn.title = '全屏横屏';

      btn.addEventListener('click', function () {
        var isFs = panel.classList.toggle('is-fullscreen');
        btn.textContent = isFs ? '✕' : '⛶';
        if (isFs) {
          // 尝试锁方向（iOS 需要用户手势内）
          if (screen.orientation && screen.orientation.lock) {
            screen.orientation.lock('landscape').catch(function () { /* 静默 */ });
          }
        } else {
          if (screen.orientation && screen.orientation.unlock) {
            try { screen.orientation.unlock(); } catch(e) {}
          }
        }
      });

      panel.appendChild(btn);
    });

    // ESC 退出全屏
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        document.querySelectorAll('.lab-panel.is-fullscreen').forEach(function (p) {
          p.classList.remove('is-fullscreen');
          var b = p.querySelector('.lab-fs-btn');
          if (b) b.textContent = '⛶';
        });
      }
    });
  })();

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') HT.stopAll();
  });

})();
