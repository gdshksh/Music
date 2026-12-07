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
     实验 01 · 和弦构造器 + 音程构造器（共用一个钢琴）
     ================================================================ */
  (function () {
    var el = document.getElementById('lab-triad');
    if (!el) return;

    var QUALITY_MAP = { Maj: 'maj', min: 'min', dim: 'dim', aug: 'aug', '7': 'dom7', maj7: 'maj7' };
    var ROOTS = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];

    var INTERVAL_SEMI = { m2:1, M2:2, m3:3, M3:4, P4:5, TT:6, P5:7, m6:8, M6:9, m7:10, M7:11, P8:12 };
    var INTERVAL_CN2KEY = { '小二':'m2','大二':'M2','小三':'m3','大三':'M3','纯四':'P4','三全音':'TT','纯五':'P5','小六':'m6','大六':'M6','小七':'m7','大七':'M7','纯八':'P8' };
    // 反查表给 seg 按钮高亮
    var KEY2BTN = {};

    // —— 和弦构造 ——
    var chordState = { root: 'C', quality: 'maj' };
    var rootSelect = qs(el, 'select');      // 上半和弦根音
    var segBtns = qsa(el, '.seg:not(.iv-seg) > button');  // 上半性质按钮
    var pianoEl = qs(el, '.piano');
    var chordRow = qsa(el, '.control-row')[1]; // 和弦 play-btn 那行
    var chordPlayBtns = chordRow ? chordRow.querySelectorAll('button.play-btn') : [];

    // —— 音程构造 ——
    var ivState = { root: 'C', interval: 'P5' };
    var ivSelect = qs(el, '.iv-root');
    var ivSegBtns = qsa(el, '.iv-seg > button');
    var ivPlayBtns = qsa(el, '.iv-play');
    var ivReadout = qs(el, '.iv-readout');

    // 填充 select（如果空）
    if (rootSelect && rootSelect.options.length === 0) {
      ROOTS.forEach(function (r) { var o = document.createElement('option'); o.value = r; o.textContent = r; rootSelect.appendChild(o); });
    }
    if (ivSelect && ivSelect.options.length === 0) {
      ROOTS.forEach(function (r) { var o = document.createElement('option'); o.value = r; o.textContent = r; ivSelect.appendChild(o); });
    }

    // 高亮默认按钮
    segBtns.forEach(function (b) { if (b.textContent.trim() === 'Maj') b.classList.add('is-active'); });
    ivSegBtns.forEach(function (b) { if (b.textContent.trim() === '纯五') b.classList.add('is-active'); });

    // 反查 KEY → 按钮
    ivSegBtns.forEach(function (b) {
      var k = INTERVAL_CN2KEY[b.textContent.trim()];
      if (k) KEY2BTN[k] = b;
    });

    // 钢琴
    var pianoApi = null;
    if (pianoEl) pianoApi = HT.createPiano(pianoEl, { start: 48, octaves: 3 });

    // readout（钢琴下方，和弦用/音程用）
    var chordReadout = qs(el, '.readout:not(.iv-readout)');
    if (!chordReadout && pianoEl) {
      chordReadout = document.createElement('div');
      chordReadout.className = 'readout';
      chordReadout.style.cssText = 'font-family:Menlo,monospace;font-size:15px;color:#a17a24;margin:.4rem 0;text-align:center';
      pianoEl.parentNode.insertBefore(chordReadout, pianoEl.nextSibling);
    }

    function renderChord() {
      var chord = HT.buildChord(chordState.root, chordState.quality, 4);
      if (pianoApi) pianoApi.setHighlight(chord.notes.map(function (n) { return n.midi; }));
      if (chordReadout) chordReadout.textContent = chord.symbol + '  →  ' + chord.notes.map(function (n) { return n.name; }).join(' · ');
      // 同步音程 readout
      if (ivReadout) ivReadout.textContent = '';
    }
    function renderInterval() {
      var iv = HT.buildInterval(ivState.root, ivState.interval, 4);
      if (!iv) return;
      if (pianoApi) pianoApi.setHighlight([iv.root.midi, iv.top.midi]);
      if (ivReadout) ivReadout.textContent =
        iv.label + '  →  ' + iv.root.name + '4 · ' + iv.top.name + (iv.top.midi >= 60 ? '4' : '3') +
        '  (' + iv.color + ')';
      if (chordReadout) chordReadout.textContent = '';
    }

    // —— 和弦事件 ——
    if (rootSelect) rootSelect.addEventListener('change', function () { chordState.root = rootSelect.value; renderChord(); });
    segBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        segBtns.forEach(function (x) { x.classList.remove('is-active'); });
        b.classList.add('is-active');
        chordState.quality = QUALITY_MAP[b.textContent.trim()] || 'maj';
        renderChord();
      });
    });
    if (chordPlayBtns[0]) chordPlayBtns[0].addEventListener('click', function () {
      HT.stopAll(); HT.unlock();
      var info = HT.playChord(chordState.root + ':' + chordState.quality, { mode: 'block' });
      armRemove(chordPlayBtns[0], (info.duration || 1900) * 1000);
    });
    if (chordPlayBtns[1]) chordPlayBtns[1].addEventListener('click', function () {
      HT.stopAll(); HT.unlock();
      var info = HT.playChord(chordState.root + ':' + chordState.quality, { mode: 'arp' });
      armRemove(chordPlayBtns[1], (info.duration || 2000) * 1000);
    });

    // —— 音程事件 ——
    if (ivSelect) ivSelect.addEventListener('change', function () { ivState.root = ivSelect.value; renderInterval(); });
    ivSegBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        ivSegBtns.forEach(function (x) { x.classList.remove('is-active'); });
        b.classList.add('is-active');
        ivState.interval = INTERVAL_CN2KEY[b.textContent.trim()] || 'P5';
        renderInterval();
      });
    });
    // 三个试听按钮
    if (ivPlayBtns[0]) ivPlayBtns[0].addEventListener('click', function () {  // 整音程
      HT.stopAll(); HT.unlock();
      var info = HT.playInterval(ivState.interval, { root: ivState.root, octave: 4, mode: 'block', gap: 0.25 });
      armRemove(ivPlayBtns[0], (info.duration || 1800) * 1000);
    });
    if (ivPlayBtns[1]) ivPlayBtns[1].addEventListener('click', function () {  // 上行旋律
      HT.stopAll(); HT.unlock();
      var info = HT.playInterval(ivState.interval, { root: ivState.root, octave: 4, mode: 'melodic', gap: 0.28 });
      armRemove(ivPlayBtns[1], (info.duration || 1700) * 1000);
    });
    if (ivPlayBtns[2]) ivPlayBtns[2].addEventListener('click', function () {  // 下行旋律
      HT.stopAll(); HT.unlock();
      var info = HT.playInterval(ivState.interval, { root: ivState.root, octave: 4, mode: 'melodic', gap: 0.28, down: true });
      armRemove(ivPlayBtns[2], (info.duration || 1700) * 1000);
    });

    // 初始：和弦高亮（用户打开先看到这个）
    renderChord();
    // 切换一次音程，让钢琴高亮也演示一下音程
    setTimeout(renderInterval, 600);
  })();

  /* ================================================================
     实验 02 · 四部和声写作器（#lab-satb）—— 示例模式 + 钢琴可视化
     ================================================================ */
  (function () {
    var el = document.getElementById('lab-satb');
    if (!el) return;
    var panel = qs(el, '.lab-panel');
    var fb = qs(el, '.ear-feedback');
    var hint = qs(el, '.lab-panel__title');

    // 加钢琴
    var pianoEl = document.createElement('div');
    pianoEl.className = 'piano';
    var pianoApi = HT.createPiano(pianoEl, { start: 48, octaves: 3 });
    if (hint) hint.parentNode.insertBefore(pianoEl, hint.nextSibling);
    else if (panel) panel.insertBefore(pianoEl, panel.firstChild);

    // 动态插入按钮行
    var row = document.createElement('div');
    row.className = 'control-row satb-rows';
    row.innerHTML = '' +
      '<button class="play-btn" data-satb="good" type="button">正确示例 I-IV-V-I</button>' +
      '<button class="play-btn" data-satb="parallel5" type="button">平行五度示例</button>' +
      '<button class="play-btn" data-satb="cross" type="button">声部交叉示例</button>' +
      '<button class="play-btn" data-satb="same-dir" type="button">四部同向示例</button>';
    if (pianoEl.nextSibling) pianoEl.parentNode.insertBefore(row, pianoEl.nextSibling);
    else if (panel) panel.appendChild(row);

    var SATB_DATA = {
      good: {
        title: '正确：和声连接法，允许反向五度',
        seqs: [
          [72, 67, 64, 60],   // I   C: S C5 A G4 T E4 B C4
          [72, 67, 65, 53],   // IV  F: S C5 A F4 T C4 B F3
          [71, 66, 62, 55],   // V   G: S B4 A D4 T D3 B G3
          [72, 67, 64, 48]    // I   C: S C5 A G4 T E4 B C3
        ]
      },
      parallel5: {
        title: '错误：第 1→2 小节 Soprano/Bass 出现平行五度',
        seqs: [
          [72, 67, 64, 60],
          [77, 69, 65, 65]
        ]
      },
      cross: {
        title: '错误：Alto 超过 Tenor，声部交叉（A > T）',
        seqs: [
          [72, 67, 64, 60],
          [70, 70, 62, 55]
        ]
      },
      'same-dir': {
        title: '错误：四个声部同向跳进（全部向上）',
        seqs: [
          [72, 67, 64, 60],
          [76, 72, 69, 65]
        ]
      }
    };

    function showFeedback(text, good) {
      if (!fb) return;
      fb.textContent = text;
      fb.style.color = good ? 'var(--c-success,#4a9a6a)' : 'var(--c-error,#b85450)';
    }

    function playSatbList(list) {
      HT.unlock();
      var idx = 0;
      var gap = 900;
      function playNext() {
        if (idx >= list.length) {
          if (pianoApi) pianoApi.clear();
          return;
        }
        var midis = list[idx].slice().sort(function (a, b) { return a - b; });
        if (pianoApi) pianoApi.setHighlight(midis);
        HT.playMidis(midis, { mode: 'block', duration: 1.2 });
        idx++;
        if (idx < list.length) setTimeout(playNext, gap);
        else setTimeout(function () { if (pianoApi) pianoApi.clear(); }, 900);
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

    // 加钢琴
    var pianoEl = document.createElement('div');
    pianoEl.className = 'piano';
    var pianoApi = HT.createPiano(pianoEl, { start: 48, octaves: 3 });
    var firstRow = qs(el, '.control-row');
    if (firstRow) firstRow.parentNode.insertBefore(pianoEl, firstRow.nextSibling);
    else if (panel) panel.insertBefore(pianoEl, panel.firstChild);

    var KEY = 'C';
    var TONIC_DEGREE = { ii: 2, iii: 3, IV: 4, V: 5, vi: 6 };
    var SCALE_ROOTS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
    var SCALE_QUALITY = ['maj', 'min', 'min', 'maj', 'maj', 'min', 'dim'];

    function qualityOfDegree(d) { return SCALE_QUALITY[d - 1] || 'maj'; }

    function buildVofX(tempRoot, tempQuality) {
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
      // 钢琴高亮 V/X 和弦
      if (pianoApi) {
        var midis = sym.vChord.notes.map(function (n) { return n.midi; });
        pianoApi.setHighlight(midis);
      }
      HT.playSequence([sym.vChord.symbol, sym.tempRoot + ':' + tempQuality], {
        bpm: 88, beats: 2, mode: 'block',
        onstep: function (i) {
          if (pianoApi) {
            if (i === 0) pianoApi.setHighlight(sym.vChord.notes.map(function (n) { return n.midi; }));
            else pianoApi.setHighlight(sym.tempChord.notes.map(function (n) { return n.midi; }));
          }
        },
        onend: function () { if (pianoApi) pianoApi.clear(); }
      });
      armRemove(btn, 4500);
    });
  })();

  /* ================================================================
     实验 04 · 和声功能圈（#lab-circle）—— 加钢琴可视化
     ================================================================ */
  (function () {
    var el = document.getElementById('lab-circle');
    if (!el) return;
    var svg = qs(el, 'svg');
    var fb = qs(el, '.ear-feedback');
    var panel = qs(el, '.lab-panel');

    // 加钢琴
    var pianoEl = document.createElement('div');
    pianoEl.className = 'piano';
    var pianoApi = HT.createPiano(pianoEl, { start: 48, octaves: 3 });
    if (panel) {
      var svgWrap = panel.querySelector('svg');
      if (svgWrap && svgWrap.parentNode) svgWrap.parentNode.insertBefore(pianoEl, svgWrap.nextSibling);
      else panel.appendChild(pianoEl);
    }

    var circles = svg ? qsa(svg, 'circle') : [];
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

    var texts = svg ? qsa(svg, 'text') : [];
    var nodeMap = {};
    texts.forEach(function (t) {
      var name = t.textContent.trim();
      if (CHORD_MAP[name]) nodeMap[name] = t.previousElementSibling;
    });

    ['T', 'S', 'D'].forEach(function (name) {
      var c = nodeMap[name];
      if (!c) return;
      c.style.cursor = 'pointer';
      c.addEventListener('click', function () {
        HT.stopAll(); HT.unlock();
        highlight(c);
        var spec = CHORD_MAP[name];
        var chord = HT.buildChord(spec.split(':')[0], spec.split(':')[1], 4);
        if (pianoApi) pianoApi.setHighlight(chord.notes.map(function (n) { return n.midi; }));
        HT.playChord(spec, { mode: 'block' });
        if (fb) fb.textContent = name + ' 功能 → ' + spec;
      });
    });

    var row = document.createElement('div');
    row.className = 'control-row';
    row.style.marginTop = '.5rem';
    row.innerHTML = '' +
      '<button class="play-btn" type="button" data-circle="loop">播放 T→S→D→T 循环</button>' +
      '<button class="play-btn" type="button" data-circle="break">播放 V→V（打断循环）</button>';
    if (panel) panel.appendChild(row);

    qsa(row, '[data-circle]').forEach(function (b) {
      b.addEventListener('click', function () {
        HT.stopAll(); HT.unlock();
        if (b.dataset.circle === 'loop') {
          HT.playSequence(['C:maj', 'F:maj', 'G:maj', 'C:maj'], {
            bpm: 72, beats: 2, mode: 'block',
            onstep: function (i) {
              var specs = ['C:maj', 'F:maj', 'G:maj', 'C:maj'];
              var parts = specs[i].split(':');
              var ch = HT.buildChord(parts[0], parts[1], 4);
              if (pianoApi) pianoApi.setHighlight(ch.notes.map(function (n) { return n.midi; }));
              // 同时高亮 svg 圆圈
              var names = ['T', 'S', 'D', 'T'];
              var c = nodeMap[names[i]];
              if (c) highlight(c);
            },
            onend: function () {
              if (fb) fb.textContent = 'T → S → D → T，和声回到家';
              if (pianoApi) pianoApi.clear();
            }
          });
          if (fb) fb.textContent = '播放 T → S → D → T 循环...';
          armRemove(b, 6500);
        } else {
          HT.playSequence(['G:maj', 'G:maj'], {
            bpm: 72, beats: 2, mode: 'block',
            onstep: function () {
              var ch = HT.buildChord('G', 'maj', 4);
              if (pianoApi) pianoApi.setHighlight(ch.notes.map(function (n) { return n.midi; }));
              if (nodeMap.D) highlight(nodeMap.D);
            },
            onend: function () { if (pianoApi) pianoApi.clear(); }
          });
          if (fb) fb.textContent = 'V→V 连续，和声逻辑断裂';
          armRemove(b, 3500);
        }
      });
    });
  })();

  /* ================================================================
     实验 05 · 减七等音重解（#lab-dim7）—— 加钢琴可视化
     ================================================================ */
  (function () {
    var el = document.getElementById('lab-dim7');
    if (!el) return;
    var btns = qsa(el, '.play-btn');
    var panel = qs(el, '.lab-panel');
    var fb = qs(el, '.ear-feedback');

    // 加钢琴
    var pianoEl = document.createElement('div');
    pianoEl.className = 'piano';
    var pianoApi = HT.createPiano(pianoEl, { start: 48, octaves: 3 });
    if (panel) panel.insertBefore(pianoEl, panel.firstChild);

    var ROOTS = [
      { root: 'B', enharmonic: 'B',  target: 'C',  label: 'Bdim7' },
      { root: 'D', enharmonic: 'D',  target: 'D',  label: 'Ddim7' },
      { root: 'F', enharmonic: 'F',  target: 'F',  label: 'Fdim7' },
      { root: 'G#', enharmonic: 'Ab', target: 'Ab', label: 'Abdim7' }
    ];

    function showChord(spec) {
      var parts = spec.split(':');
      var ch = HT.buildChord(parts[0], parts[1], 4);
      if (pianoApi) pianoApi.setHighlight(ch.notes.map(function (n) { return n.midi; }));
    }

    if (btns[0]) {
      btns[0].addEventListener('click', function () {
        HT.stopAll(); HT.unlock();
        var info = HT.playChord('B:dim7', { mode: 'block' });
        showChord('B:dim7');
        if (fb) fb.textContent = 'Bdim7（减七和弦，四个音等距小三度）';
        armRemove(btns[0], (info.duration || 2000) * 1000);
      });
    }

    var spellIdx = 0;
    if (btns[1]) {
      btns[1].addEventListener('click', function () {
        HT.stopAll(); HT.unlock();
        spellIdx = (spellIdx + 1) % ROOTS.length;
        var r = ROOTS[spellIdx];
        HT.playChord(r.root + ':dim7', { mode: 'block' });
        showChord(r.root + ':dim7');
        if (fb) fb.textContent = '等音重排：' + r.label + '（根音 = ' + r.root + '） → 指向 ' + r.target + ' 大调 vii°₇';
        armRemove(btns[1], 2500);
      });
    }

    var row = document.createElement('div');
    row.className = 'control-row';
    row.style.marginTop = '.5rem';
    ROOTS.forEach(function (r) {
      var b = document.createElement('button');
      b.className = 'play-btn';
      b.type = 'button';
      b.textContent = '解决到 ' + r.target + ' 大调 vii°₇→I';
      row.appendChild(b);
      b.addEventListener('click', function () {
        HT.stopAll(); HT.unlock();
        HT.playSequence([r.root + ':dim7', r.target + ':maj'], {
          bpm: 72, beats: 2, mode: 'block',
          onstep: function (i) {
            showChord(i === 0 ? r.root + ':dim7' : r.target + ':maj');
          },
          onend: function () {
            if (fb) fb.textContent = r.label + ' → ' + r.target + ':maj 解决完成';
            if (pianoApi) pianoApi.clear();
          }
        });
        armRemove(b, 3500);
      });
    });
    if (panel) panel.appendChild(row);
  })();

  /* ================================================================
     实验 06 · 终止式识别器（#lab-cadence）—— 加钢琴可视化
     ================================================================ */
  (function () {
    var el = document.getElementById('lab-cadence');
    if (!el) return;
    var btnPlay = qs(el, '.play-btn');
    var badge = qs(el, '.value-badge');
    var opts = qsa(el, '.ear-options > button');
    var panel = qs(el, '.lab-panel');

    // 加钢琴
    var pianoEl = document.createElement('div');
    pianoEl.className = 'piano';
    var pianoApi = HT.createPiano(pianoEl, { start: 48, octaves: 3 });
    if (panel) {
      var title = qs(panel, '.lab-panel__title');
      if (title) title.parentNode.insertBefore(pianoEl, title.nextSibling);
      else panel.insertBefore(pianoEl, panel.firstChild);
    }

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

    function showSpec(spec) {
      var parts = spec.split(':');
      var ch = HT.buildChord(parts[0], parts[1], 4);
      if (pianoApi) pianoApi.setHighlight(ch.notes.map(function (n) { return n.midi; }));
    }

    function pick() {
      HT.stopAll(); HT.unlock();
      var k = Math.floor(Math.random() * CADENCES.length);
      state.lastCadence = CADENCES[k].key;
      if (panel) toast(panel, '请听 → 然后选终止式');
      HT.playSequence(CADENCES[k].spec, {
        bpm: 68, beats: CADENCES[k].beat, mode: 'block',
        onstep: function (i) { showSpec(CADENCES[k].spec[i]); },
        onend: function () { if (pianoApi) pianoApi.clear(); }
      });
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
     全屏放大模式 v3：URL 跳转 + body.fullscreen-mode
     - 按钮点击 → 跳转 lab.html?panel=XXX&fullscreen=1
     - 页面加载时读 URL → 进入全屏模式（隐藏其他章节/导航，手机锁横屏）
     - 退出按钮/ESC → 跳转回 lab.html
     ================================================================ */
  (function () {
    // panel id 映射（lab-triad → .chapter#triad, lab-satb → .chapter#satb-writer, ...）
    var PANEL_TO_CHAPTER = {
      'lab-triad': '#triad',
      'lab-satb': '#satb-writer',
      'lab-secondary': '#secondary-dom-builder',
      'lab-circle': '#function-circle',
      'lab-dim7': '#dim7-reinterpret',
      'lab-cadence': '#cadence-recog'
    };

    // —— 初始化：读 URL query → 进入全屏模式 ——
    var params = new URLSearchParams(window.location.search);
    var wantFs = params.get('fullscreen') === '1';
    var panelId = params.get('panel');

    if (wantFs && panelId && PANEL_TO_CHAPTER[panelId]) {
      var chapterSel = PANEL_TO_CHAPTER[panelId];
      var targetCh = document.querySelector(chapterSel);
      if (targetCh) {
        targetCh.classList.add('fs-target');
        document.body.classList.add('fullscreen-mode');
        // 手机锁横屏
        if (screen.orientation && screen.orientation.lock) {
          screen.orientation.lock('landscape').catch(function () {});
        }
        // 加退出按钮
        var exitBtn = document.createElement('button');
        exitBtn.className = 'fs-exit-btn';
        exitBtn.type = 'button';
        exitBtn.innerHTML = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="width:14px;height:14px"><path d="M14 10H3M7 6L3 10l4 4"/></svg> 退出全屏';
        exitBtn.addEventListener('click', function () {
          window.location.href = 'lab.html';
        });
        document.body.appendChild(exitBtn);
        // ESC 也退出
        document.addEventListener('keydown', function fsEsc(e) {
          if (e.key === 'Escape') {
            window.location.href = 'lab.html';
          }
        });
      }
    }

    // —— 给所有含钢琴的 .lab-panel 加放大按钮（非全屏模式下才显示） ——
    if (!wantFs) {
      var SVG_EXPAND = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" style="width:16px;height:16px"><path d="M3 7V3h4M17 7V3h-4M3 13v4h4M17 13v4h-4"/></svg>';

      document.querySelectorAll('.lab-panel').forEach(function (panel) {
        if (!panel.querySelector('.piano')) return;
        // 找到这个 panel 所在的 .lab 的 id（即 lab-triad 等）
        var labEl = panel.closest('.lab');
        if (!labEl || !labEl.id) return;

        var btn = document.createElement('button');
        btn.className = 'lab-fs-btn';
        btn.type = 'button';
        btn.innerHTML = SVG_EXPAND;
        btn.setAttribute('aria-label', '全屏放大');
        btn.title = '全屏放大';
        btn.addEventListener('click', function (e) {
          e.stopPropagation();
          window.location.href = 'lab.html?panel=' + labEl.id + '&fullscreen=1';
        });
        panel.appendChild(btn);
      });
    }
  })();

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') HT.stopAll();
  });

})();
