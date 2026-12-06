/* ==========================================================================
   第五章 · 调式与音阶 —— 交互脚本
   音阶条、调内和弦、同主音对比、调式听辨
   ========================================================================== */

(function () {
  'use strict';
  var HT = window.HT;
  if (!HT) return;

  function $(id) { return document.getElementById(id); }

  /* 调式的短名与显示顺序 */
  var MODE_SHORT = {
    major: '伊奥尼亚',
    naturalMinor: '自然小调',
    harmonicMinor: '和声小调',
    melodicMinor: '旋律小调',
    dorian: '多利亚',
    phrygian: '弗里几亚',
    lydian: '利底亚',
    mixolydian: '混合利底亚',
    aeolian: '爱奥利亚',
    locrian: '洛克里亚'
  };

  var MODE_ORDER = [
    'major', 'dorian', 'phrygian', 'lydian', 'mixolydian', 'aeolian',
    'locrian', 'naturalMinor', 'harmonicMinor', 'melodicMinor'
  ];

  var MODE_LONG = {
    major: '大调（伊奥尼亚）',
    naturalMinor: '自然小调（爱奥利亚）',
    harmonicMinor: '和声小调',
    melodicMinor: '旋律小调',
    dorian: '多利亚',
    phrygian: '弗里几亚',
    lydian: '利底亚',
    mixolydian: '混合利底亚',
    aeolian: '爱奥利亚',
    locrian: '洛克里亚'
  };

  function parsePair(value) {
    var parts = String(value).split(':');
    return { key: parts[0], mode: parts[1] || 'major' };
  }

  function flashButton(btn, text, ms) {
    if (!btn) return;
    var original = btn.textContent;
    btn.classList.add('is-playing');
    if (text) btn.textContent = text;
    window.setTimeout(function () {
      btn.classList.remove('is-playing');
      btn.textContent = original;
    }, ms || 1200);
  }

  /* ------------------------------------------------------------------
     播放一条音阶：上行含高八度主音，下行反向
     ------------------------------------------------------------------ */
  function playScale(key, mode, direction) {
    HT.unlock();
    var notes = HT.scaleNotes(key, mode, 4);
    var midis = notes.map(function (n) { return n.midi; });
    var line = midis.concat([midis[0] + 12]);
    if (direction === 'down') line.reverse();
    line.forEach(function (m, i) {
      window.setTimeout(function () {
        HT.playMidis([m], { duration: 0.95, velocity: 0.92 });
      }, i * 215);
    });
  }

  /* ------------------------------------------------------------------
     生成：音阶条
     ------------------------------------------------------------------ */
  function renderScaleStrip(container) {
    var pair = parsePair(container.getAttribute('data-mode-scale'));
    var notes = HT.scaleNotes(pair.key, pair.mode, 4);
    var tonic = HT.scaleNotes(pair.key, pair.mode, 3)[0];
    container.innerHTML = '';
    notes.forEach(function (n, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.innerHTML = '<b>' + n.name + '</b><small>第 ' + (i + 1) + ' 级</small>';
      b.setAttribute('aria-label', '试听 ' + n.name + '，' + pair.key + ' ' + MODE_SHORT[pair.mode] + '第 ' + (i + 1) + ' 级');
      b.addEventListener('click', function () {
        HT.unlock();
        HT.playMidis([tonic.midi], { duration: 1.8, velocity: 0.55 });
        HT.playMidis([n.midi], { duration: 1.8, velocity: 0.95 });
        container.querySelectorAll('button').forEach(function (x) {
          x.classList.remove('is-playing');
        });
        b.classList.add('is-playing');
        window.setTimeout(function () { b.classList.remove('is-playing'); }, 900);
      });
      container.appendChild(b);
    });
  }

  /* ------------------------------------------------------------------
     生成：调内和弦卡
     ------------------------------------------------------------------ */
  function renderChordGrid(container, key, mode, seventh) {
    container.innerHTML = '';
    var chords = HT.keyChords(key, mode, seventh);
    chords.forEach(function (chord) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chord-card';
      b.setAttribute('data-chord', chord.root + ':' + chord.quality);
      b.setAttribute('aria-label', '试听 ' + chord.roman + ' 级 ' + chord.symbol);
      b.innerHTML =
        '<span class="chord-card__sym">' + chord.symbol + '</span>' +
        '<span class="chord-card__name">' + chord.roman + ' · ' + chord.qualityLabel + '</span>' +
        '<span class="chord-card__notes">' + chord.notes.map(function (n) { return n.name; }).join(' · ') + '</span>' +
        '<span class="chord-card__play" aria-hidden="true">▶</span>';
      container.appendChild(b);
    });
  }

  /* ------------------------------------------------------------------
     页面内所有静态音阶条与和弦网格
     ------------------------------------------------------------------ */
  document.querySelectorAll('[data-mode-scale]').forEach(renderScaleStrip);

  document.querySelectorAll('[data-mode-chords]').forEach(function (el) {
    var pair = parsePair(el.getAttribute('data-mode-chords'));
    renderChordGrid(el, pair.key, pair.mode, el.getAttribute('data-seventh') === 'true');
  });

  /* ------------------------------------------------------------------
     播放音阶按钮
     ------------------------------------------------------------------ */
  document.querySelectorAll('[data-scale-play]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var raw = btn.getAttribute('data-scale-play');
      var dir = 'up';
      var at = raw.indexOf('@');
      if (at > -1) {
        dir = raw.slice(at + 1);
        raw = raw.slice(0, at);
      }
      var pair = parsePair(raw);
      playScale(pair.key, pair.mode, dir);
      flashButton(btn, '播放中…', 1900);
    });
  });

  /* ------------------------------------------------------------------
     依次播放七个调内和弦
     ------------------------------------------------------------------ */
  document.querySelectorAll('[data-mode-prog]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (btn._seq) {
        btn._seq.stop();
        btn._seq = null;
        btn.classList.remove('is-playing');
        if (btn._label) btn.textContent = btn._label;
        return;
      }
      var pair = parsePair(btn.getAttribute('data-mode-prog'));
      var chords = HT.keyChords(pair.key, pair.mode, false);
      HT.unlock();
      if (!btn._label) btn._label = btn.textContent;
      btn.classList.add('is-playing');
      btn.textContent = '停止播放';
      btn._seq = HT.playSequence(chords, {
        bpm: 92,
        beats: 2,
        mode: 'block',
        onend: function () {
          btn._seq = null;
          btn.classList.remove('is-playing');
          btn.textContent = btn._label;
        }
      });
    });
  });

  /* ------------------------------------------------------------------
     同一串白键 · 七个主音（第 05 节）
     ------------------------------------------------------------------ */
  document.querySelectorAll('[data-mode-list]').forEach(function (el) {
    var key = el.getAttribute('data-mode-list') || 'C';
    var modes = ['major', 'dorian', 'phrygian', 'lydian', 'mixolydian', 'aeolian', 'locrian'];
    var roots = HT.scaleNotes(key, 'major', 4);
    el.innerHTML = '';
    modes.forEach(function (mode, i) {
      var root = roots[i].name;
      var b = document.createElement('button');
      b.type = 'button';
      b.innerHTML = '<b>' + root + '</b><small>' + MODE_SHORT[mode] + '</small>';
      b.setAttribute('aria-label', '试听 ' + root + ' ' + MODE_LONG[mode] + '音阶');
      b.addEventListener('click', function () {
        playScale(root, mode, 'up');
        el.querySelectorAll('button').forEach(function (x) { x.classList.remove('is-playing'); });
        b.classList.add('is-playing');
        window.setTimeout(function () { b.classList.remove('is-playing'); }, 1900);
      });
      el.appendChild(b);
    });
  });

  /* ------------------------------------------------------------------
     实验 01 · 调式探索器
     ------------------------------------------------------------------ */
  var rootSelect = $('modeRoot');
  var modeSelect = $('modeSelect');
  var sevSeg = $('modeSeventh');
  var modePianoEl = $('modePiano');
  var modeReadout = $('modeReadout');
  var labChords = $('modeLabChords');
  var scalePlayBtn = $('modeScalePlay');
  var chordPlayBtn = $('modeChordPlay');

  var explorer = { key: 'D', mode: 'dorian', seventh: false, piano: null, seq: null };

  if (rootSelect) {
    ['C', 'Db', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'].forEach(function (k) {
      var o = document.createElement('option');
      o.value = k;
      o.textContent = k;
      rootSelect.appendChild(o);
    });
    rootSelect.value = explorer.key;
  }

  if (modeSelect) {
    MODE_ORDER.forEach(function (m) {
      var o = document.createElement('option');
      o.value = m;
      o.textContent = MODE_LONG[m];
      modeSelect.appendChild(o);
    });
    modeSelect.value = explorer.mode;
  }

  if (modePianoEl) {
    explorer.piano = HT.createPiano(modePianoEl, { start: 48, octaves: 2 });
  }

  function stopExplorerSeq() {
    if (explorer.seq) {
      var s = explorer.seq;
      explorer.seq = null;
      s.stop();
    }
    if (chordPlayBtn) {
      chordPlayBtn.textContent = '播放调内和弦';
      chordPlayBtn.classList.remove('is-playing');
    }
  }

  function renderExplorer() {
    stopExplorerSeq();
    var notes = HT.scaleNotes(explorer.key, explorer.mode, 4);
    if (explorer.piano) {
      explorer.piano.setHighlightPcs(notes.map(function (n) {
        return ((n.midi % 12) + 12) % 12;
      }));
    }
    if (modeReadout) {
      var steps = HT.SCALES[explorer.mode] || [];
      modeReadout.innerHTML = explorer.key + ' ' + MODE_LONG[explorer.mode] + '：' +
        notes.map(function (n) { return n.name; }).join(' · ') +
        '<small>音程（半音）：' + steps.join(' · ') + '</small>';
    }
    if (labChords) {
      renderChordGrid(labChords, explorer.key, explorer.mode, explorer.seventh);
    }
  }

  if (rootSelect) {
    rootSelect.addEventListener('change', function () {
      explorer.key = rootSelect.value;
      renderExplorer();
    });
  }
  if (modeSelect) {
    modeSelect.addEventListener('change', function () {
      explorer.mode = modeSelect.value;
      renderExplorer();
    });
  }
  if (sevSeg) {
    sevSeg.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-sev]');
      if (!b) return;
      explorer.seventh = b.getAttribute('data-sev') === '1';
      sevSeg.querySelectorAll('button').forEach(function (x) {
        x.classList.toggle('is-active', x === b);
      });
      renderExplorer();
    });
  }
  if (scalePlayBtn) {
    scalePlayBtn.addEventListener('click', function () {
      playScale(explorer.key, explorer.mode, 'up');
      flashButton(scalePlayBtn, '播放中…', 1900);
    });
  }
  if (chordPlayBtn) {
    chordPlayBtn.addEventListener('click', function () {
      if (explorer.seq) {
        stopExplorerSeq();
        return;
      }
      var chords = HT.keyChords(explorer.key, explorer.mode, explorer.seventh);
      HT.unlock();
      chordPlayBtn.textContent = '停止播放';
      chordPlayBtn.classList.add('is-playing');
      explorer.seq = HT.playSequence(chords, {
        bpm: 92,
        beats: 2,
        mode: 'block',
        onend: function () {
          explorer.seq = null;
          chordPlayBtn.textContent = '播放调内和弦';
          chordPlayBtn.classList.remove('is-playing');
        }
      });
    });
  }

  if (labChords) renderExplorer();

  /* ------------------------------------------------------------------
     实验 02 · 同主音对比
     ------------------------------------------------------------------ */
  var compareRow = $('compareRow');
  var compareReadout = $('compareReadout');
  var compareTimer = null;

  if (compareRow) {
    ['dorian', 'phrygian', 'lydian', 'mixolydian', 'aeolian', 'locrian'].forEach(function (mode) {
      var b = document.createElement('button');
      b.type = 'button';
      b.innerHTML = '<b>C</b><small>' + MODE_SHORT[mode] + '</small>';
      b.setAttribute('aria-label', '以 C 为主音试听' + MODE_LONG[mode]);
      b.addEventListener('click', function () {
        window.clearTimeout(compareTimer);
        var tonic = HT.degreeChord('C', mode, 1, false);
        if (compareReadout) {
          compareReadout.innerHTML = 'C ' + MODE_LONG[mode] + '：主和弦 ' + tonic.symbol +
            '<small>先听音阶，再听主和弦</small>';
        }
        playScale('C', mode, 'up');
        compareTimer = window.setTimeout(function () {
          HT.unlock();
          HT.playChord(tonic, { mode: 'block', duration: 2.2 });
        }, 1900);
        compareRow.querySelectorAll('button').forEach(function (x) { x.classList.remove('is-playing'); });
        b.classList.add('is-playing');
        window.setTimeout(function () { b.classList.remove('is-playing'); }, 2400);
      });
      compareRow.appendChild(b);
    });
  }

  /* ------------------------------------------------------------------
     实验 03 · 调式听辨
     ------------------------------------------------------------------ */
  var earPlay = $('earModePlay');
  var earOptions = $('earModeOptions');
  var earScore = $('earModeScore');
  var earFeedback = $('earModeFeedback');
  var earState = { answer: null, answered: false, score: 0, total: 0 };
  var EAR_MODES = ['major', 'dorian', 'phrygian', 'lydian', 'mixolydian', 'aeolian', 'locrian'];
  var EAR_ROOTS = ['C', 'D', 'E', 'F', 'G', 'A'];

  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  function updateEarScore() {
    if (earScore) earScore.textContent = '得分 ' + earState.score + ' / ' + earState.total;
  }

  if (earPlay) {
    earPlay.addEventListener('click', function () {
      var root = pick(EAR_ROOTS);
      var mode = pick(EAR_MODES);
      earState.answer = mode;
      earState.answered = false;
      if (earOptions) {
        earOptions.querySelectorAll('button').forEach(function (b) {
          b.classList.remove('is-correct', 'is-wrong');
        });
      }
      if (earFeedback) {
        earFeedback.classList.add('is-show');
        earFeedback.textContent = '音阶已播放（主音 ' + root + '），请选择你听到的调式。';
      }
      playScale(root, mode, 'up');
      flashButton(earPlay, '再听一次', 1900);
    });
  }

  if (earOptions) {
    earOptions.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-mode-ear]');
      if (!btn || !earState.answer || earState.answered) return;
      earState.answered = true;
      earState.total++;
      var isRight = btn.getAttribute('data-mode-ear') === earState.answer;
      if (isRight) {
        earState.score++;
        btn.classList.add('is-correct');
      } else {
        btn.classList.add('is-wrong');
        var correctBtn = earOptions.querySelector('[data-mode-ear="' + earState.answer + '"]');
        if (correctBtn) correctBtn.classList.add('is-correct');
      }
      if (earFeedback) {
        earFeedback.classList.add('is-show');
        earFeedback.innerHTML = (isRight ? '<b>答对了。</b>' : '<b>正确答案是 ' + MODE_LONG[earState.answer] + '。</b>') +
          ' 再点「播放音阶」抽下一题。';
      }
      updateEarScore();
    });
  }

  updateEarScore();

})();
