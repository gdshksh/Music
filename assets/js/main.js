/* ==========================================================================
   和声笔记 · 公共交互
   目录、阅读进度、入场动画、和弦点击播放、通用自测
   ========================================================================== */

(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var HT = window.HT;

  /* ------------------------------------------------------------------
     1. 移动端目录
     ------------------------------------------------------------------ */
  var rail = document.getElementById('rail');
  var navToggle = document.getElementById('navToggle');
  var railMask = document.getElementById('railMask');

  function setNav(open) {
    if (!rail || !navToggle || !railMask) return;
    rail.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    railMask.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (navToggle) {
    navToggle.addEventListener('click', function () {
      setNav(!rail.classList.contains('is-open'));
    });
  }
  if (railMask) railMask.addEventListener('click', function () { setNav(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setNav(false);
  });
  if (rail) {
    rail.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setNav(false); });
    });
  }

  /* ------------------------------------------------------------------
     2. 阅读进度与目录高亮
     ------------------------------------------------------------------ */
  var progressBar = document.getElementById('progressBar');
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll('.toc a'));
  var sections = tocLinks.map(function (a) {
    var id = a.getAttribute('href');
    return id && id.charAt(0) === '#' ? document.querySelector(id) : null;
  }).filter(Boolean);

  function updateProgress() {
    if (!progressBar) return;
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    var ratio = max > 0 ? window.scrollY / max : 0;
    progressBar.style.width = (Math.min(1, Math.max(0, ratio)) * 100) + '%';
  }

  function updateToc() {
    if (!tocLinks.length) return;
    var pos = window.scrollY + 150;
    var current = -1;
    sections.forEach(function (sec, i) {
      if (sec.offsetTop <= pos) current = i;
    });
    tocLinks.forEach(function (a, i) {
      a.classList.toggle('is-active', i === current);
    });
  }

  var ticking = false;
  var lastScrollY = window.scrollY;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      updateProgress();
      updateToc();
      if (navToggle && rail && window.innerWidth <= 1180 && !rail.classList.contains('is-open')) {
        var y = window.scrollY;
        if (y > 320 && y > lastScrollY + 6) navToggle.classList.add('is-hidden');
        else if (y < lastScrollY - 6 || y < 320) navToggle.classList.remove('is-hidden');
        lastScrollY = y;
      }
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  updateProgress();
  updateToc();

  /* ------------------------------------------------------------------
     3. 入场动画
     ------------------------------------------------------------------ */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (reduceMotion || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ------------------------------------------------------------------
     4. 播放提示
     ------------------------------------------------------------------ */
  var toast = null;
  var toastTimer = null;

  function showToast(info) {
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'audio-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    /* 兼容三种 notes 格式：对象数组 / MIDI 数字数组 / 混合 */
    var notesText = (info.notes || []).map(function (n) {
      if (typeof n === 'number') return HT.pcName((n % 12 + 12) % 12);
      if (n && typeof n === 'object') return n.name || HT.pcName((n.midi % 12 + 12) % 12);
      return String(n);
    }).join(' · ');
    var symbol = info.symbol || info.label || '';
    var quality = info.qualityLabel || info.color || '';
    toast.innerHTML = '<b>' + symbol + '</b><span>' + notesText + '　' + quality + '</span>';
    toast.classList.add('is-show');
    /* 自动消失：播放完或停止时黑框消失，用 info.duration 推导时长（+0.4s 缓冲），否则默认 2.2s */
    if (toastTimer) { window.clearTimeout(toastTimer); toastTimer = null; }
    var hideMs = null;
    if (info && typeof info.duration === 'number') hideMs = Math.round(info.duration * 1000) + 400;
    if (hideMs === null && window.__lastPlayMs) hideMs = window.__lastPlayMs + 400;
    if (hideMs === null) hideMs = 2200;
    toastTimer = window.setTimeout(function () {
      if (toast) toast.classList.remove('is-show');
      toastTimer = null;
    }, hideMs);
  }
  function hideToast() {
    if (toast) toast.classList.remove('is-show');
    if (toastTimer) { window.clearTimeout(toastTimer); toastTimer = null; }
  }

  /* ------------------------------------------------------------------
     5. 和弦点击播放（全站委托）
     ------------------------------------------------------------------ */
  function fillChordNotes() {
    if (!HT) return;
    document.querySelectorAll('[data-chord]').forEach(function (el) {
      var target = el.querySelector('.chord-card__notes, .fcard__notes');
      if (!target || target.textContent.trim()) return;
      try {
        var chord = HT.parseSpec(el.getAttribute('data-chord'));
        target.textContent = chord.notes.map(function (n) { return n.name; }).join(' · ');
      } catch (e) {}
    });
  }
  fillChordNotes();

  if (HT) {
    document.addEventListener('pointerdown', function once() {
      HT.unlock();
      document.removeEventListener('pointerdown', once);
    }, { passive: true });

    /* 通用：给按钮绑定定时器 → 自动移除 is-playing */
    function armRemove(el, ms) {
      if (el._playTimer) window.clearTimeout(el._playTimer);
      el._playTimer = window.setTimeout(function () {
        el.classList.remove('is-playing');
        el._playTimer = null;
        hideToast();   /* 播放完毕黑框消失 */
      }, Math.max(120, ms));
    }
    function isPlaying(el) {
      return el.classList.contains('is-playing');
    }
    function stopLocal(el) {
      if (el._playTimer) { window.clearTimeout(el._playTimer); el._playTimer = null; }
      el.classList.remove('is-playing');
      hideToast();     /* 手动停止黑框也消失 */
    }

    /* 原始 MIDI 音高试听：data-midis="56,60,66"（用于增六和弦等非三度叠置和弦） */
    document.addEventListener('click', function (e) {
      var el = e.target.closest('[data-midis]');
      if (!el) return;
      e.preventDefault();
      if (isPlaying(el)) { stopLocal(el); HT.stopAll(); return; }
      var midis = el.getAttribute('data-midis').split(',').map(function (s) {
        return parseInt(s, 10);
      }).filter(function (n) { return !isNaN(n); });
      if (!midis.length) return;
      HT.unlock();
      var mode = el.getAttribute('data-mode') || 'block';
      var res = HT.playMidis(midis, {
        mode: mode,
        duration: mode === 'block' ? 2.2 : 1.9,
        gap: 0.085
      });
      showToast({
        symbol: el.textContent.trim() || el.getAttribute('aria-label') || 'MIDI 和弦',
        notes: midis,
        qualityLabel: '半音 ' + midis.join(' + '),
        duration: res.duration
      });
      el.classList.add('is-playing');
      armRemove(el, Math.min(3200, Math.round((res.duration || 1.6) * 1000)));
    });

    /* data-chord="C:maj" 和弦试听 */
    document.addEventListener('click', function (e) {
      var el = e.target.closest('[data-chord]');
      if (!el) return;
      e.preventDefault();
      if (isPlaying(el)) { stopLocal(el); HT.stopAll(); return; }
      var spec = el.getAttribute('data-chord');
      var oct = el.getAttribute('data-oct');
      if (oct) spec = spec.split('@')[0] + '@' + oct;
      var mode = el.getAttribute('data-mode') || 'arp';
      var chord;
      try { chord = HT.parseSpec(spec); } catch (err) { return; }

      HT.unlock();
      var inv = parseInt(el.getAttribute('data-inv') || '0', 10);
      var res;
      if (inv > 0) {
        var invData = HT.invert(spec, inv);
        res = HT.playMidis(invData.notes.map(function (n) { return n.midi; }), {
          mode: mode,
          duration: mode === 'block' ? 2.2 : 1.9,
          gap: 0.08
        });
        showToast({ symbol: invData.symbol, notes: invData.notes, qualityLabel: chord.qualityLabel, duration: res.duration });
      } else {
        res = HT.playChord(spec, {
          mode: mode,
          duration: mode === 'block' ? 2.2 : 1.9,
          gap: 0.08
        });
        showToast(Object.assign({}, chord, { duration: res.duration }));
      }
      el.classList.add('is-playing');
      armRemove(el, Math.min(3200, Math.round((res.duration || 1.6) * 1000)));
    });

    /* data-interval="P5" 音程试听，可选 data-root="C" data-mode="block|melodic" */
    document.addEventListener('click', function (e) {
      var el = e.target.closest('[data-interval]');
      if (!el) return;
      e.preventDefault();
      if (isPlaying(el)) { stopLocal(el); HT.stopAll(); return; }
      var interval = el.getAttribute('data-interval');
      var opts = {
        root: el.getAttribute('data-root') || 'C',
        octave: parseInt(el.getAttribute('data-oct') || '4', 10),
        mode: el.getAttribute('data-mode') || 'block',
        duration: 2.0
      };
      HT.unlock();
      var res = HT.playInterval(interval, opts);
      if (res && res.interval) showToast({
        symbol: res.interval.label,
        notes: res.interval.notes.map(function (m) {
          return HT.pcName(m % 12);
        }),
        qualityLabel: res.interval.color,
        duration: res.duration
      });
      el.classList.add('is-playing');
      armRemove(el, Math.min(3000, Math.round((res.duration || 1.8) * 1000)));
    });
  }

  /* ------------------------------------------------------------------
     6. 通用进行播放（data-prog="C:maj,G:dom7,C:maj"）
     ------------------------------------------------------------------ */
  if (HT) {
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-prog]');
      if (!btn) return;
      e.preventDefault();

      if (btn._seq) {
        btn._seq.stop();
        btn._seq = null;
        btn.classList.remove('is-playing');
        if (btn._label) btn.textContent = btn._label;
        hideToast();     /* 手动停止进行 → 黑框消失 */
        return;
      }

      var specs = btn.getAttribute('data-prog').split(',').map(function (s) { return s.trim(); }).filter(Boolean);
      var chords = [];
      try {
        chords = specs.map(function (s) { return HT.parseSpec(s); });
      } catch (err) { return; }

      HT.unlock();
      if (!btn._label) btn._label = btn.textContent;
      btn.classList.add('is-playing');
      btn.textContent = '停止播放';
      /* 先显示进行起点 */
      if (chords[0]) showToast(chords[0]);
      btn._seq = HT.playSequence(chords, {
        bpm: parseInt(btn.getAttribute('data-bpm') || '88', 10),
        beats: parseFloat(btn.getAttribute('data-beats') || '2'),
        mode: btn.getAttribute('data-mode') || 'block',
        onstep: function (i) {
          if (chords[i]) showToast(chords[i]);
        },
        onend: function () {
          btn._seq = null;
          btn.classList.remove('is-playing');
          btn.textContent = btn._label;
          hideToast();     /* 进行播完 → 黑框消失 */
        }
      });
    });
  }

  /* ------------------------------------------------------------------
     7. 通用自测
     ------------------------------------------------------------------ */
  document.querySelectorAll('.quiz').forEach(function (quiz) {
    var items = Array.prototype.slice.call(quiz.querySelectorAll('.quiz-item'));
    var scoreEl = quiz.querySelector('[data-quiz-score]');
    var totalEl = quiz.querySelector('[data-quiz-total]');
    var stateEl = quiz.querySelector('[data-quiz-state]');
    var score = 0;
    var answered = 0;

    if (totalEl) totalEl.textContent = String(items.length);

    items.forEach(function (item) {
      var answer = parseInt(item.getAttribute('data-answer'), 10);
      var options = Array.prototype.slice.call(item.querySelectorAll('.quiz-option'));
      var explain = item.querySelector('.quiz-explain');

      options.forEach(function (opt, idx) {
        opt.addEventListener('click', function () {
          if (item.dataset.done) return;
          item.dataset.done = '1';
          answered++;
          var correct = idx === answer;
          if (correct) {
            opt.classList.add('is-correct');
            score++;
          } else {
            opt.classList.add('is-wrong');
            if (options[answer]) options[answer].classList.add('is-correct');
          }
          options.forEach(function (o) { o.disabled = true; });
          if (explain) explain.classList.add('is-show');
          if (scoreEl) scoreEl.textContent = String(score);
          if (stateEl) stateEl.textContent = '已答 ' + answered + ' / ' + items.length;
        });
      });
    });
  });

  /* ------------------------------------------------------------------
     7. 页面内锚点：键盘可达性
     ------------------------------------------------------------------ */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function () {
      var id = a.getAttribute('href');
      if (id.length > 1 && document.querySelector(id)) {
        var target = document.querySelector(id);
        target.setAttribute('tabindex', '-1');
      }
    });
  });

})();
