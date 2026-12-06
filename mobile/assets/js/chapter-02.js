/* ==========================================================================
   第二章 · 调内和弦与功能 —— 交互脚本
   音级试听、功能标签、级数进行播放器
   ========================================================================== */

(function () {
  'use strict';
  var HT = window.HT;
  if (!HT) return;

  function $(id) { return document.getElementById(id); }

  /* ------------------------------------------------------------------
     音级试听条
     ------------------------------------------------------------------ */
  var strip = $('majorScaleStrip');
  if (strip) {
    var notes = HT.scaleNotes('C', 'major', 4);
    var names = ['主音', '上主音', '中音', '下属音', '属音', '下中音', '导音'];
    notes.forEach(function (n, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.innerHTML = '<b>' + n.name + '</b><small>' + (i + 1) + ' · ' + names[i] + '</small>';
      b.addEventListener('click', function () {
        HT.unlock();
        HT.playMidis([48], { duration: 1.8, velocity: 0.55 });
        HT.playMidis([n.midi], { duration: 1.8, velocity: 0.95 });
        strip.querySelectorAll('button').forEach(function (x) { x.classList.remove('is-playing'); });
        b.classList.add('is-playing');
        window.setTimeout(function () { b.classList.remove('is-playing'); }, 900);
      });
      strip.appendChild(b);
    });
  }

  /* ------------------------------------------------------------------
     功能标签
     ------------------------------------------------------------------ */
  var fnReadout = $('functionReadout');
  document.querySelectorAll('[data-fn]').forEach(function (el) {
    el.addEventListener('click', function () {
      if (!fnReadout) return;
      try {
        var chord = HT.parseSpec(el.getAttribute('data-chord'));
        fnReadout.textContent = el.getAttribute('data-fn') + '：' + chord.symbol + '（' + chord.notes.map(function (n) { return n.name; }).join(' · ') + '）';
      } catch (e) {}
    });
  });

  /* ------------------------------------------------------------------
     级数进行播放器
     ------------------------------------------------------------------ */
  var keySelect = $('progKey');
  var modeSelect = $('progMode');
  var presetSelect = $('progPreset');
  var degreeRow = $('degreeRow');
  var slotsEl = $('progSlots');
  var tempoInput = $('progTempo');
  var tempoVal = $('progTempoVal');
  var voiceSeg = $('progVoice');
  var playBtn = $('progPlay');
  var clearBtn = $('progClear');
  var readout = $('progReadout');
  if (!degreeRow || !slotsEl) return;

  var KEYS = ['C', 'D', 'Eb', 'E', 'F', 'G', 'Ab', 'A', 'Bb', 'B'];
  var state = {
    key: 'C',
    mode: 'major',
    degrees: [1, 5, 6, 4],
    tempo: 88,
    voice: 'block',
    seq: null
  };

  if (keySelect) {
    KEYS.forEach(function (k) {
      var o = document.createElement('option');
      o.value = k;
      o.textContent = k;
      keySelect.appendChild(o);
    });
    keySelect.value = 'C';
  }

  function chordOf(degree) {
    return HT.degreeChord(state.key, state.mode, degree, false);
  }

  function renderDegreeRow() {
    degreeRow.innerHTML = '';
    for (var d = 1; d <= 7; d++) {
      var chord = chordOf(d);
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'degree-btn';
      b.innerHTML = '<span>' + chord.roman + '</span><small>' + chord.symbol + '</small>';
      b.setAttribute('aria-label', '添加 ' + chord.roman + ' ' + chord.symbol);
      (function (degree) {
        b.addEventListener('click', function () {
          addDegree(degree);
          HT.unlock();
          HT.playChord(chordOf(degree), { mode: 'block', duration: 1.5 });
        });
      })(d);
      degreeRow.appendChild(b);
    }
  }

  function renderSlots() {
    if (state.seq) stopPlayback();
    slotsEl.innerHTML = '';
    if (!state.degrees.length) {
      if (readout) readout.innerHTML = '还没添加和弦<small>点击上方级数按钮加入</small>';
      return;
    }
    state.degrees.forEach(function (d, i) {
      var chord = chordOf(d);
      var slot = document.createElement('button');
      slot.type = 'button';
      slot.className = 'prog-slot';
      slot.dataset.index = i;
      slot.innerHTML = '<b>' + chord.roman + '</b><small>' + chord.symbol + '</small><span class="prog-slot__x" aria-hidden="true">×</span>';
      slot.setAttribute('aria-label', '移除第 ' + (i + 1) + ' 个和弦 ' + chord.symbol);
      slot.addEventListener('click', function () {
        state.degrees.splice(i, 1);
        renderSlots();
      });
      slotsEl.appendChild(slot);
    });
    var names = state.degrees.map(function (d) { return chordOf(d).symbol; }).join(' · ');
    if (readout) readout.innerHTML = names + '<small>' + state.key + ' ' + HT.SCALE_LABEL[state.mode] + ' · 共 ' + state.degrees.length + ' 个和弦</small>';
  }

  function addDegree(d) {
    if (state.degrees.length >= 8) return;
    state.degrees.push(d);
    if (presetSelect) presetSelect.value = '';
    renderSlots();
  }

  function highlightSlot(i) {
    slotsEl.querySelectorAll('.prog-slot').forEach(function (el) {
      el.classList.toggle('is-playing', parseInt(el.dataset.index, 10) === i);
    });
  }

  function clearHighlight() {
    slotsEl.querySelectorAll('.prog-slot').forEach(function (el) {
      el.classList.remove('is-playing');
    });
  }

  function stopPlayback() {
    if (state.seq) {
      var s = state.seq;
      state.seq = null;
      s.stop();
    }
    clearHighlight();
    if (playBtn) {
      playBtn.textContent = '播放进行';
      playBtn.classList.remove('is-playing');
    }
  }

  function startPlayback() {
    if (!state.degrees.length) return;
    stopPlayback();
    var chords = state.degrees.map(function (d) { return chordOf(d); });
    HT.unlock();
    if (playBtn) {
      playBtn.textContent = '停止播放';
      playBtn.classList.add('is-playing');
    }
    state.seq = HT.playSequence(chords, {
      bpm: state.tempo,
      beats: 2,
      mode: state.voice,
      hold: 0.9,
      onstep: function (i) { highlightSlot(i); },
      onend: function () {
        state.seq = null;
        clearHighlight();
        if (playBtn) {
          playBtn.textContent = '播放进行';
          playBtn.classList.remove('is-playing');
        }
      }
    });
  }

  if (keySelect) {
    keySelect.addEventListener('change', function () {
      state.key = keySelect.value;
      renderDegreeRow();
      renderSlots();
    });
  }
  if (modeSelect) {
    modeSelect.addEventListener('change', function () {
      state.mode = modeSelect.value;
      renderDegreeRow();
      renderSlots();
    });
  }
  if (presetSelect) {
    presetSelect.addEventListener('change', function () {
      if (!presetSelect.value) return;
      state.degrees = presetSelect.value.split(',').map(function (n) { return parseInt(n, 10); });
      renderSlots();
    });
  }
  if (tempoInput) {
    tempoInput.addEventListener('input', function () {
      state.tempo = parseInt(tempoInput.value, 10);
      if (tempoVal) tempoVal.textContent = String(state.tempo);
      if (state.seq) startPlayback();
    });
  }
  if (voiceSeg) {
    voiceSeg.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-mode]');
      if (!b) return;
      state.voice = b.getAttribute('data-mode');
      voiceSeg.querySelectorAll('button').forEach(function (x) {
        x.classList.toggle('is-active', x === b);
      });
      if (state.seq) startPlayback();
    });
  }
  if (playBtn) {
    playBtn.addEventListener('click', function () {
      if (state.seq) stopPlayback();
      else startPlayback();
    });
  }
  if (clearBtn) {
    clearBtn.addEventListener('click', function () {
      stopPlayback();
      state.degrees = [];
      if (presetSelect) presetSelect.value = '';
      renderSlots();
    });
  }

  renderDegreeRow();
  renderSlots();

})();
