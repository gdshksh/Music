/* ==========================================================================
   第一章 · 和弦的字母表 —— 交互脚本
   泛音列、音程、和弦构造器、音阶高亮、听辨
   ========================================================================== */

(function () {
  'use strict';
  var HT = window.HT;
  if (!HT) return;

  function $(id) { return document.getElementById(id); }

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

  function playMelody(midis, gap, dur) {
    HT.unlock();
    midis.forEach(function (m, i) {
      window.setTimeout(function () {
        HT.playMidis([m], { duration: dur || 1.1, velocity: 0.95 });
      }, i * gap * 1000);
    });
  }

  /* ------------------------------------------------------------------
     泛音列
     ------------------------------------------------------------------ */
  var overtoneBtn = $('overtonePlay');
  if (overtoneBtn) {
    overtoneBtn.addEventListener('click', function () {
      playMelody([36, 48, 55, 60, 64, 67], 0.38, 1.2);
      flashButton(overtoneBtn, '正在播放…', 2600);
    });
  }

  /* ------------------------------------------------------------------
     键盘：音高展示
     ------------------------------------------------------------------ */
  var pitchEl = $('pitchPiano');
  if (pitchEl) {
    HT.createPiano(pitchEl, { start: 48, octaves: 2 });
  }

  /* ------------------------------------------------------------------
     音程试听
     ------------------------------------------------------------------ */
  document.querySelectorAll('[data-interval]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var iv = parseInt(btn.getAttribute('data-interval'), 10);
      HT.unlock();
      HT.playMidis([60], { duration: 1.1, velocity: 0.95 });
      window.setTimeout(function () {
        HT.playMidis([60 + iv], { duration: 1.6, velocity: 0.95 });
      }, 420);
      btn.classList.add('is-playing');
      window.setTimeout(function () { btn.classList.remove('is-playing'); }, 1800);
    });
  });

  /* ------------------------------------------------------------------
     四种三和弦对比
     ------------------------------------------------------------------ */
  var triadBtn = $('triadCompare');
  if (triadBtn) {
    var triadPlaying = null;
    triadBtn.addEventListener('click', function () {
      if (triadPlaying) {
        triadPlaying.stop();
        triadPlaying = null;
        triadBtn.textContent = '依次听四种三和弦';
        triadBtn.classList.remove('is-playing');
        return;
      }
      var seq = [
        HT.buildChord('C', 'maj'),
        HT.buildChord('C', 'min'),
        HT.buildChord('C', 'dim'),
        HT.buildChord('C', 'aug')
      ];
      triadBtn.textContent = '停止播放';
      triadBtn.classList.add('is-playing');
      triadPlaying = HT.playSequence(seq, {
        bpm: 96, beats: 2, mode: 'block',
        onend: function () {
          triadPlaying = null;
          triadBtn.textContent = '依次听四种三和弦';
          triadBtn.classList.remove('is-playing');
        }
      });
    });
  }

  /* ------------------------------------------------------------------
     实验 01 · 和弦构造器
     ------------------------------------------------------------------ */
  var rootSelect = $('builderRoot');
  var qualityBox = $('builderQuality');
  var symbolEl = $('builderSymbol');
  var notesEl = $('builderNotes');
  var formulaEl = $('builderFormula');
  var builderPianoEl = $('builderPiano');
  var builderPiano = null;

  var ROOTS = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
  var BUILD_QUALITIES = [
    ['maj', '大三'], ['min', '小三'], ['dim', '减三'], ['aug', '增三'],
    ['sus2', 'sus2'], ['sus4', 'sus4'], ['maj7', 'maj7'], ['min7', 'm7'],
    ['dom7', '7'], ['m7b5', 'm7♭5'], ['dim7', 'dim7'], ['add9', 'add9'],
    ['six', '6'], ['nine', '9']
  ];
  var builderState = { root: 'C', quality: 'maj', octave: 4 };

  if (rootSelect) {
    ROOTS.forEach(function (r) {
      var opt = document.createElement('option');
      opt.value = r;
      opt.textContent = r;
      rootSelect.appendChild(opt);
    });
    rootSelect.value = 'C';
  }

  if (qualityBox) {
    BUILD_QUALITIES.forEach(function (pair) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('data-quality', pair[0]);
      b.textContent = pair[1];
      if (pair[0] === 'maj') b.classList.add('is-active');
      b.addEventListener('click', function () {
        builderState.quality = pair[0];
        qualityBox.querySelectorAll('button').forEach(function (x) {
          x.classList.toggle('is-active', x === b);
        });
        updateBuilder();
      });
      qualityBox.appendChild(b);
    });
  }

  function updateBuilder() {
    if (!symbolEl || !notesEl) return;
    var chord = HT.buildChord(builderState.root, builderState.quality, builderState.octave);
    symbolEl.innerHTML = chord.symbol + '<small>' + chord.qualityLabel + ' · ' + chord.family + '</small>';
    notesEl.innerHTML = chord.notes.map(function (n) {
      return '<span>' + n.name + '</span>';
    }).join('');
    if (formulaEl) formulaEl.textContent = chord.intervals.join(' · ');
    if (builderPiano) builderPiano.setHighlight(chord.notes.map(function (n) { return n.midi; }));
    return chord;
  }

  if (builderPianoEl) {
    builderPiano = HT.createPiano(builderPianoEl, { start: 48, octaves: 2 });
  }
  if (rootSelect) {
    rootSelect.addEventListener('change', function () {
      builderState.root = rootSelect.value;
      updateBuilder();
    });
  }
  updateBuilder();

  var builderBlock = $('builderBlock');
  if (builderBlock) {
    builderBlock.addEventListener('click', function () {
      HT.unlock();
      HT.playChord(builderState.root + ':' + builderState.quality, { mode: 'block', duration: 2.1 });
      flashButton(builderBlock, '播放中…', 1100);
    });
  }
  var builderArp = $('builderArp');
  if (builderArp) {
    builderArp.addEventListener('click', function () {
      HT.unlock();
      HT.playChord(builderState.root + ':' + builderState.quality, { mode: 'arp', duration: 1.8 });
      flashButton(builderArp, '播放中…', 1400);
    });
  }

  /* ------------------------------------------------------------------
     实验 02 · 音阶高亮
     ------------------------------------------------------------------ */
  var scalePianoEl = $('scalePiano');
  var scaleReadout = $('scaleReadout');
  var scaleCaption = $('scaleCaption');
  var scaleSwitch = $('scaleSwitch');
  var scalePiano = null;

  function parseScaleAttr(value) {
    var parts = value.split(':');
    return { root: parts[0], mode: parts[1] };
  }

  function applyScale(btn, play) {
    var cfg = parseScaleAttr(btn.getAttribute('data-scale'));
    var notes = HT.scaleNotes(cfg.root, cfg.mode, 4);
    if (scalePiano) {
      scalePiano.setHighlightPcs(notes.map(function (n) { return ((n.midi % 12) + 12) % 12; }));
    }
    if (scaleCaption) {
      scaleCaption.textContent = cfg.root + ' ' + HT.SCALE_LABEL[cfg.mode] + '：' +
        notes.map(function (n) { return n.name; }).join(' · ');
    }
    if (play) {
      HT.unlock();
      notes.forEach(function (n, i) {
        window.setTimeout(function () {
          HT.playMidis([n.midi], { duration: 1.0, velocity: 0.9 });
        }, i * 200);
      });
    }
  }

  if (scalePianoEl) {
    scalePiano = HT.createPiano(scalePianoEl, {
      start: 48,
      octaves: 2,
      onNote: function (midi) {
        if (!scaleReadout) return;
        scaleReadout.innerHTML = HT.noteName(midi) +
          '<small>' + HT.midiToFreq(midi).toFixed(1) + ' Hz · 点击琴键继续</small>';
      }
    });
  }
  if (scaleSwitch) {
    var initial = scaleSwitch.querySelector('button.is-active');
    if (initial) applyScale(initial, false);
    scaleSwitch.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-scale]');
      if (!btn) return;
      scaleSwitch.querySelectorAll('button').forEach(function (b) {
        b.classList.toggle('is-active', b === btn);
      });
      applyScale(btn, true);
    });
  }

  /* ------------------------------------------------------------------
     实验 03 · 三和弦听辨
     ------------------------------------------------------------------ */
  var earPlay = $('earPlay');
  var earOptions = $('earOptions');
  var earScoreEl = $('earScore');
  var earFeedback = $('earFeedback');
  var earState = { answer: null, chord: null, answered: false, score: 0, total: 0 };

  var EAR_ROOTS = ['C', 'D', 'Eb', 'F', 'G', 'A'];
  var EAR_QUALITIES = ['maj', 'min', 'dim', 'aug', 'dom7', 'maj7'];

  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  function updateEarScore() {
    if (earScoreEl) earScoreEl.textContent = earState.score + ' / ' + earState.total;
  }

  if (earPlay) {
    earPlay.addEventListener('click', function () {
      var root = pick(EAR_ROOTS);
      var quality = pick(EAR_QUALITIES);
      earState.answer = quality;
      earState.chord = HT.buildChord(root, quality, 3);
      earState.answered = false;
      if (earOptions) {
        earOptions.querySelectorAll('button').forEach(function (b) {
          b.classList.remove('is-correct', 'is-wrong');
        });
      }
      if (earFeedback) earFeedback.textContent = '和弦已播放，请选择你听到的性质。';
      HT.unlock();
      HT.playChord(root + ':' + quality + '@3', { mode: 'block', duration: 2.2 });
      flashButton(earPlay, '再听一次', 1600);
    });
  }

  if (earOptions) {
    earOptions.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-q]');
      if (!btn || !earState.answer || earState.answered) return;
      earState.answered = true;
      earState.total++;
      var isRight = btn.getAttribute('data-q') === earState.answer;
      if (isRight) {
        earState.score++;
        btn.classList.add('is-correct');
        if (earFeedback) earFeedback.textContent = '答对了：' + earState.chord.root + ' ' + earState.chord.qualityLabel + '（' + earState.chord.symbol + '）。';
      } else {
        btn.classList.add('is-wrong');
        var correctBtn = earOptions.querySelector('button[data-q="' + earState.answer + '"]');
        if (correctBtn) correctBtn.classList.add('is-correct');
        if (earFeedback) earFeedback.textContent = '这次是 ' + earState.chord.symbol + '，' + earState.chord.qualityLabel + '。再点「播放和弦」换一题。';
      }
      updateEarScore();
    });
  }

})();
