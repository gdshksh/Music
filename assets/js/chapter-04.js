/* ==========================================================================
   第四章 · 进行、风格与转调 —— 交互脚本
   进行工坊：调、级数、三 / 七和弦、织体、速度
   ========================================================================== */

(function () {
  'use strict';
  var HT = window.HT;
  if (!HT) return;

  function $(id) { return document.getElementById(id); }

  var keySelect = $('wKey');
  var presetSelect = $('wPreset');
  var degreeRow = $('wDegrees');
  var slotsEl = $('wSlots');
  var seventhSeg = $('wSeventh');
  var voiceSeg = $('wVoice');
  var tempoInput = $('wTempo');
  var tempoVal = $('wTempoVal');
  var playBtn = $('wPlay');
  var clearBtn = $('wClear');
  var readout = $('wReadout');
  if (!degreeRow || !slotsEl) return;

  var KEYS = ['C', 'D', 'Eb', 'E', 'F', 'G', 'Ab', 'A', 'Bb', 'B'];
  var state = {
    key: 'C',
    degrees: [1, 5, 6, 4],
    seventh: false,
    voice: 'block',
    tempo: 92,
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

  function chordOf(d) {
    return HT.degreeChord(state.key, 'major', d, state.seventh);
  }

  function renderDegrees() {
    degreeRow.innerHTML = '';
    for (var d = 1; d <= 7; d++) {
      var chord = chordOf(d);
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'degree-btn';
      b.innerHTML = '<span>' + chord.roman + '</span><small>' + chord.symbol + '</small>';
      (function (degree) {
        b.addEventListener('click', function () {
          if (state.degrees.length >= 8) return;
          state.degrees.push(degree);
          if (presetSelect) presetSelect.value = '';
          renderSlots();
          HT.unlock();
          HT.playChord(chordOf(degree), { mode: 'block', duration: 1.4 });
        });
      })(d);
      degreeRow.appendChild(b);
    }
  }

  function highlight(i) {
    slotsEl.querySelectorAll('.prog-slot').forEach(function (el) {
      el.classList.toggle('is-playing', parseInt(el.dataset.index, 10) === i);
    });
  }

  function clearHighlight() {
    slotsEl.querySelectorAll('.prog-slot').forEach(function (el) {
      el.classList.remove('is-playing');
    });
  }

  function stop() {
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

  function renderSlots() {
    stop();
    slotsEl.innerHTML = '';
    if (!state.degrees.length) {
      if (readout) readout.innerHTML = '还没添加和弦<small>点击上方级数，或选择一个预设</small>';
      return;
    }
    state.degrees.forEach(function (d, i) {
      var chord = chordOf(d);
      var slot = document.createElement('button');
      slot.type = 'button';
      slot.className = 'prog-slot';
      slot.dataset.index = i;
      slot.innerHTML = '<b>' + chord.roman + '</b><small>' + chord.symbol + '</small><span class="prog-slot__x" aria-hidden="true">×</span>';
      slot.setAttribute('aria-label', '移除 ' + chord.symbol);
      slot.addEventListener('click', function () {
        state.degrees.splice(i, 1);
        renderSlots();
      });
      slotsEl.appendChild(slot);
    });
    if (readout) {
      readout.innerHTML = state.degrees.map(function (d) { return chordOf(d).symbol; }).join(' · ') +
        '<small>' + state.key + ' 大调 · ' + (state.seventh ? '七和弦' : '三和弦') + ' · ' + state.degrees.length + ' 个和弦</small>';
    }
  }

  function start() {
    if (!state.degrees.length) return;
    stop();
    var chords = state.degrees.map(chordOf);
    HT.unlock();
    if (playBtn) {
      playBtn.textContent = '停止播放';
      playBtn.classList.add('is-playing');
    }
    state.seq = HT.playSequence(chords, {
      bpm: state.tempo,
      beats: 2,
      mode: state.voice,
      onstep: highlight,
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
      renderDegrees();
      renderSlots();
    });
  }
  if (presetSelect) {
    presetSelect.addEventListener('change', function () {
      state.degrees = presetSelect.value.split(',').map(function (n) { return parseInt(n, 10); });
      renderSlots();
    });
  }
  if (seventhSeg) {
    seventhSeg.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-seventh]');
      if (!b) return;
      state.seventh = b.getAttribute('data-seventh') === '1';
      seventhSeg.querySelectorAll('button').forEach(function (x) {
        x.classList.toggle('is-active', x === b);
      });
      renderDegrees();
      renderSlots();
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
      if (state.seq) start();
    });
  }
  if (tempoInput) {
    tempoInput.addEventListener('input', function () {
      state.tempo = parseInt(tempoInput.value, 10);
      if (tempoVal) tempoVal.textContent = String(state.tempo);
      if (state.seq) start();
    });
  }
  if (playBtn) {
    playBtn.addEventListener('click', function () {
      if (state.seq) stop();
      else start();
    });
  }
  if (clearBtn) {
    clearBtn.addEventListener('click', function () {
      stop();
      state.degrees = [];
      renderSlots();
    });
  }

  renderDegrees();
  renderSlots();

})();
