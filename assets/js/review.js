/* ==========================================================================
   练习中心 —— 逐题模式答题引擎 v3.0（按需加载）
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- 常量：localStorage key ---------- */
  var LS = {
    done: 'hn-rev-done',
    wrong: 'hn-rev-wrong',
    saved: 'hn-rev-saved',
    correct: 'hn-rev-correct'
  };

  /* ---------- 题库动态加载：CDN + JSON + localStorage 缓存 ----------
     优先级：localStorage → 本地 fetch .json → jsDelivr CDN → 兜底 script 注入 */

  // 基础 URL
  var LOCAL_BASE = 'assets/js/questions';
  var CDN_BASE   = 'https://cdn.jsdelivr.net/gh/gdshksh/Music@main/assets/js/questions';
  var CACHE_TTL  = 7 * 24 * 60 * 60 * 1000;  // 7 天过期

  // 新 .json 文件名
  var QUESTION_FILES = {
    0:  'ear.json',
    1:  'ch01.json',  2:  'ch02.json',  3:  'ch03.json',
    4:  'ch04.json',  5:  'ch05.json',  6:  'ch06.json',
    7:  'ch07.json',  8:  'ch08.json',  9:  'ch09.json',
    10: 'build.json'
  };
  // 旧 .js 路径（fetch 失败时兜底）
  var FALLBACK_FILES = {
    0:  'assets/js/questions/ear.js',
    1:  'assets/js/questions/ch01.js',  2:  'assets/js/questions/ch02.js',  3:  'assets/js/questions/ch03.js',
    4:  'assets/js/questions/ch04.js',  5:  'assets/js/questions/ch05.js',  6:  'assets/js/questions/ch06.js',
    7:  'assets/js/questions/ch07.js',  8:  'assets/js/questions/ch08.js',  9:  'assets/js/questions/ch09.js',
    10: 'assets/js/questions/build.js'
  };
  var WINDOW_KEYS = {
    0: 'QUESTIONS_EAR',
    1: 'QUESTIONS_01', 2: 'QUESTIONS_02', 3: 'QUESTIONS_03',
    4: 'QUESTIONS_04', 5: 'QUESTIONS_05', 6: 'QUESTIONS_06',
    7: 'QUESTIONS_07', 8: 'QUESTIONS_08', 9: 'QUESTIONS_09',
    10: 'QUESTIONS_BUILD'
  };
  var LOADED = {};  // chapter -> Promise<array>

  /** localStorage 缓存封装 */
  function cacheGet(chapter) {
    try {
      var raw = localStorage.getItem('qbank_' + chapter);
      if (!raw) return null;
      var obj = JSON.parse(raw);
      if (!obj || !Array.isArray(obj.data)) return null;
      if (Date.now() - obj.ts > CACHE_TTL) return null;   // 过期
      // schema 版本检查：ear 题库新版有 level 字段，旧版没有 → 清旧缓存
      if (chapter === 0 && obj.data.length > 0 &&
          obj.data[0].level === undefined && obj.data[Math.floor(obj.data.length / 2)].level === undefined) {
        localStorage.removeItem('qbank_0');
        return null;
      }
      return obj.data;
    } catch (e) { return null; }
  }
  function cacheSet(chapter, data) {
    try {
      localStorage.setItem('qbank_' + chapter, JSON.stringify({ ts: Date.now(), data: data }));
    } catch (e) {}
  }

  /** 兜底：旧 script 注入方式 */
  function loadByScript(chapter) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = FALLBACK_FILES[chapter];
      s.onload = function () {
        var arr = window[WINDOW_KEYS[chapter]];
        resolve(Array.isArray(arr) ? arr : []);
      };
      s.onerror = function () { reject(new Error('script fallback failed Ch' + chapter)); };
      document.head.appendChild(s);
    });
  }

  /**
   * 核心加载逻辑（v4：本地优先，超时 fallback CDN，无 race 污染）：
   *   1) localStorage → 0ms 命中
   *   2) 本地 fetch .json（肯定比 CDN 快，同一机器）
   *   3) 2 秒内没回来/失败 → fetch jsDelivr CDN
   *   4) 还不行 → script 注入 .js 兜底
   */
  async function fetchJSONWithFallback(chapter) {
    // (1) localStorage 优先
    var cached = cacheGet(chapter);
    if (cached) return cached;

    var localUrl = LOCAL_BASE + '/' + QUESTION_FILES[chapter];
    var cdnUrl   = CDN_BASE   + '/' + QUESTION_FILES[chapter] + '?v=' + Date.now();

    var tryFetch = function (url, timeoutMs, label) {
      return new Promise(function (resolve, reject) {
        var done = false;
        var timer = setTimeout(function () {
          if (!done) { done = true; reject(new Error(label + ' timeout ' + timeoutMs + 'ms')); }
        }, timeoutMs);
        fetch(url, { cache: 'reload' })
          .then(function (r) {
            if (done) return;
            if (!r.ok) { done = true; clearTimeout(timer); reject(new Error(label + ' HTTP ' + r.status)); return; }
            return r.json();
          })
          .then(function (arr) {
            if (done) return;
            done = true; clearTimeout(timer);
            if (Array.isArray(arr) && arr.length > 0) resolve(arr);
            else reject(new Error(label + ' empty array'));
          })
          .catch(function (e) {
            if (done) return;
            done = true; clearTimeout(timer);
            reject(new Error(label + ' ' + (e.message || String(e))));
          });
      });
    };

    // (2) 本地优先，超时 fallback CDN
    var arr;
    try { arr = await tryFetch(localUrl, 2500, 'local'); } catch (e1) {
      // (3) CDN
      try { arr = await tryFetch(cdnUrl, 4000, 'cdn'); } catch (e2) {
        // (4) 兜底 script 注入
        console.warn('[review] fetch JSON failed (' + e1.message + ' / ' + e2.message + '), falling back to script');
        try {
          var arr2 = await loadByScript(chapter);
          if (Array.isArray(arr2) && arr2.length > 0) { cacheSet(chapter, arr2); return arr2; }
        } catch (e3) { console.warn('[review] script fallback failed:', e3.message); }
        return [];
      }
    }
    if (Array.isArray(arr) && arr.length > 0) cacheSet(chapter, arr);
    return arr;
  }

  function loadChapter(chapter) {
    if (LOADED[chapter]) return LOADED[chapter];
    LOADED[chapter] = fetchJSONWithFallback(chapter);
    return LOADED[chapter];
  }

  function getAllChapters() {
    var promises = [];
    for (var i = 0; i <= 10; i++) promises.push(loadChapter(i));
    return Promise.all(promises).then(function (results) {
      var all = [];
      for (var i = 0; i < results.length; i++) all = all.concat(results[i] || []);
      return all;
    });
  }

  /* ---------- 辅助：读写 localStorage ---------- */
  function getJSON(k, d) { try { var s = localStorage.getItem(k); return s ? JSON.parse(s) : d; } catch (e) { return d; } }
  function setJSON(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  /* ---------- 双语支持 ---------- */
  function getCurrentLang() {
    if (window.HN_GetLang) return window.HN_GetLang();
    var saved = localStorage.getItem('hn.lang');
    if (saved === 'en' || saved === 'zh') return saved;
    return 'zh';
  }

  function getText(q, field) {
    var lang = getCurrentLang();
    if (lang === 'en' && q.en && q.en[field] != null) return q.en[field];
    return q[field];
  }

  function getTypeLabel(type) {
    var lang = getCurrentLang();
    var labels = {
      choice: lang === 'en' ? 'Choice' : '选择',
      fill: lang === 'en' ? 'Fill-in' : '填空',
      analysis: lang === 'en' ? 'Analysis' : '分析',
      ear: lang === 'en' ? 'Ear' : '听音'
    };
    return labels[type] || type;
  }

  /* ---------- 状态 ---------- */
  var state = {
    source: 'chapter',       // 'chapter' | 'all'
    chapter: 1,              // 0=ear, 1-9=theory, 10=build
    level: 'all',            // 'all' | 1 | 2 | 3  难度筛选（only 听音）
    random: false,
    mode: 'normal',          // 'normal' | 'wrong' | 'saved'
    questions: [],           // 当前题目列表（已过滤+随机）
    currentIdx: 0,
    allQuestions: [],        // 已加载的所有题目（用于 findQ / 统计）
    done: {},                // { qid: {ans, correct} }
    wrong: [],               // [qid, ...]
    saved: [],               // [qid, ...]
    correct: []              // [qid, ...]
  };

  /* ---------- DOM 引用 ---------- */
  var $ = function (id) { return document.getElementById(id); };
  var srcRadios, chapterSelect, randomCheck, modeBtns, startBtn;
  var progressBar, progressLabel, wrongBadge, savedBadge;
  var prevBtn, nextBtn, cardContainer;

  /* ---------- 统计 ---------- */
  function calcStats() {
    var total = state.allQuestions.length;
    var done = Object.keys(state.done).length;
    var right = state.correct.length;
    var wrong = state.wrong.length;
    var saved = state.saved.length;
    return { total: total, done: done, right: right, wrong: wrong, saved: saved };
  }

  function updateStats() {
    var s = calcStats();
    var ids = ['total', 'done', 'right', 'wrong', 'saved'];
    ids.forEach(function (k) {
      var el = $('rs-' + k);
      if (el) el.textContent = s[k];
    });
    if (wrongBadge) wrongBadge.textContent = s.wrong;
    if (savedBadge) savedBadge.textContent = s.saved;
  }

  function updateBadges() {
    if (wrongBadge) wrongBadge.textContent = state.wrong.length;
    if (savedBadge) savedBadge.textContent = state.saved.length;
  }

  /* ---------- 过滤题目 ---------- */
  function filterQuestions(all) {
    var f = all.slice();
    if (state.mode === 'wrong') {
      f = f.filter(function (q) { return state.wrong.indexOf(q.id) !== -1; });
    } else if (state.mode === 'saved') {
      f = f.filter(function (q) { return state.saved.indexOf(q.id) !== -1; });
    } else {
      // normal: 根据 source / chapter 过滤
      if (state.source === 'chapter') {
        f = f.filter(function (q) { return q.chapter === state.chapter; });
        // 难度筛选（只有听音章节才有 level 字段）
        // 兜底：如果题目没 level（旧版 ear.json 缓存），默认全部通过 level 过滤
        if (state.chapter === 0 && state.level !== 'all') {
          f = f.filter(function (q) {
            return q.level === undefined || q.level === state.level;
          });
        }
      }
      // source === 'all' 则不过滤
    }
    if (state.random) f = shuffle(f);
    return f;
  }

  /* ---------- 更新翻页器 + 控制区进度 ---------- */
  function updatePager() {
    var info = $('revPageInfo');
    var bar = $('revProgressFill');
    var prev = prevBtn;
    var next = nextBtn;
    var total = state.questions.length;
    var cur = state.currentIdx + 1;
    if (info) info.textContent = (total === 0 ? '0/0' : cur + ' / ' + total);
    if (bar) bar.style.width = (total === 0 ? '0%' : (cur / total * 100).toFixed(1) + '%');
    if (prev) prev.disabled = (state.currentIdx <= 0 || total === 0);
    if (next) next.disabled = (state.currentIdx >= total - 1 || total === 0);
    // 控制区顶部进度条
    var topBar = progressBar;
    var topLabel = progressLabel;
    if (topBar) topBar.style.width = (total === 0 ? '0%' : (cur / total * 100).toFixed(1) + '%');
    if (topLabel) topLabel.textContent = (total === 0 ? '0 / 0' : cur + ' / ' + total);
  }

  /* ---------- 加载题目（点击开始 / 切换模式时调用） ---------- */
  function loadQuestions() {
    showLoading();
    var needAll = (state.mode === 'wrong' || state.mode === 'saved' || state.source === 'all');

    var promise;
    if (needAll) {
      promise = getAllChapters();
    } else {
      // 章节模式：先加载当前章节，同时后台加载其他（但章节模式只要当前章节）
      promise = loadChapter(state.chapter);
    }

    promise.then(function (qs) {
      if (needAll) {
        state.allQuestions = qs;
      } else {
        var keys = {};
        state.allQuestions.forEach(function (q) { keys[q.id] = true; });
        qs.forEach(function (q) { if (!keys[q.id]) state.allQuestions.push(q); });
      }
      state.questions = filterQuestions(state.allQuestions);

      // 所有模块统一抽 20 题（如果题库够大）
      if (state.questions.length > 20) {
        state.questions = shuffle(state.questions).slice(0, 20);
      }

      // 正常练习模式开启新一轮 → 清空 state.done / correct（但保留 wrong / saved 用于错题本）
      // 错题本 / 收藏模式不清空，因为那两个就是要恢复之前的答题状态
      if (state.mode === 'normal') {
        state.done = {};
        state.correct = [];
        setJSON(LS.done, {});
        setJSON(LS.correct, []);
      }

      state.currentIdx = 0;
      state.finished = false;   // 重置结束页标志
      hideLoading();
      updateStats();
      renderQuestion();
      var sb = document.getElementById('revStartBtn');
      if (sb) sb.classList.add('is-hidden');
    }).catch(function (err) {
      hideLoading();
      if (cardContainer) cardContainer.innerHTML = '<p class="rev-empty">加载失败：' + esc(err.message) + '</p>';
    });
  }

  function showLoading() {
    if (cardContainer) {
      cardContainer.innerHTML = '<div class="rev-loading"><span class="rev-loading__spin"></span>加载题库中…</div>';
    }
  }
  function hideLoading() { /* nothing */ }

  /* ---------- 渲染单题 ---------- */
  function renderQuestion() {
    var container = cardContainer;
    if (!container) return;
    var total = state.questions.length;
    var lang = getCurrentLang();
    if (total === 0) {
      container.innerHTML = '<p class="rev-empty">' + (lang === 'en' ? 'No questions in current mode' : '当前模式下暂无题目') + '</p>';
      updatePager();
      return;
    }
    var q = state.questions[state.currentIdx];
    if (!q) return;

    var typeClass = { choice: 'rev-type--choice', fill: 'rev-type--fill', analysis: 'rev-type--analysis', ear: 'rev-type--ear' };
    var doneInfo = state.done[q.id];
    var saved = state.saved.indexOf(q.id) !== -1;
    var placeholderText = lang === 'en' ? 'Type your answer...' : '输入你的答案...';
    var analysisPlaceholder = lang === 'en' ? 'Write your key points analysis...' : '写下你的要点分析...';
    var submitText = lang === 'en' ? 'Submit' : '提交答案';
    var revealText = lang === 'en' ? 'Show answer' : '直接看答案';
    var savedText = lang === 'en' ? '★ Saved' : '⭐ 已收藏';
    var unsavedText = lang === 'en' ? '☆ Save' : '☆ 收藏';

    var html = '';
    html += '<div class="rev-question rev-card is-active" data-qid="' + esc(q.id) + '" data-type="' + q.type + '">';
    html += '  <div class="rev-card-head">';
    html += '    <span class="rev-type ' + typeClass[q.type] + '">' + getTypeLabel(q.type) + '</span>';
    html += '    <span class="rev-id">' + esc(q.id) + '</span>';
    if (saved) {
      html += '    <button class="rev-save" data-saved="true" aria-pressed="true">' + savedText + '</button>';
    } else {
      html += '    <button class="rev-save" data-saved="false" aria-pressed="false">' + unsavedText + '</button>';
    }
    html += '  </div>';
    html += '  <div class="rev-stem">' + esc(getText(q, 'stem')) + '</div>';

    // 听音题：播放按钮 + 标准音按钮 + 选项
    if (q.type === 'ear') {
      var playLabel = lang === 'en' ? '▶ Play' : '▶ 播放';
      var stdLabel = lang === 'en' ? '♪ A4' : '♪ 标准音 A4';
      html += '  <div class="rev-ear-bar">';
      html += '    <button class="rev-ear-std" type="button" title="' + (lang === 'en' ? 'Play reference pitch A4 (440Hz)' : '听标准音 A4 = 440Hz') + '">' + stdLabel + '</button>';
      html += '    <button class="rev-ear-play" data-action="play">' + playLabel + '</button>';
      html += '    <span class="rev-ear-hint">' + (lang === 'en' ? '(Click ▶ to hear the question audio)' : '(先按 ♪ 校准音高，再按 ▶ 听题)') + '</span>';
      html += '  </div>';
      html += '  <div class="rev-options">';
      var earOptions = (lang === 'en' && q.en && q.en.options) ? q.en.options : q.options;
      earOptions.forEach(function (opt, i) {
        html += '    <button class="rev-option" data-letter="' + String.fromCharCode(65 + i) + '">' + esc(opt) + '</button>';
      });
      html += '  </div>';
    } else if (q.type === 'choice') {
      html += '  <div class="rev-options">';
      var options = (lang === 'en' && q.en && q.en.options) ? q.en.options : q.options;
      options.forEach(function (opt, i) {
        html += '    <button class="rev-option" data-letter="' + String.fromCharCode(65 + i) + '">' + esc(opt) + '</button>';
      });
      html += '  </div>';
    } else if (q.type === 'fill') {
      html += '  <div class="rev-input"><input type="text" placeholder="' + placeholderText + '"></div>';
    } else if (q.type === 'analysis') {
      html += '  <div class="rev-input"><textarea rows="4" placeholder="' + analysisPlaceholder + '"></textarea></div>';
    }

    html += '  <div class="rev-actions">';
    html += '    <button class="rev-submit">' + submitText + '</button>';
    html += '    <button class="rev-reveal">' + revealText + '</button>';
    html += '  </div>';
    html += '  <div class="rev-answer hidden">';
    html += '    <div class="rev-result"></div>';
    html += '    <div class="rev-explain"></div>';
    html += '  </div>';
    html += '</div>';

    container.innerHTML = html;

    // 如果之前做过，恢复状态
    if (doneInfo) {
      var card = container.querySelector('.rev-question');
      card.classList.add('is-done');
      if (q.type === 'choice' || q.type === 'ear') {
        card.querySelectorAll('.rev-option').forEach(function (btn) {
          var letter = btn.getAttribute('data-letter');
          btn.disabled = true;
          if (letter === q.answer.toUpperCase()) btn.classList.add('is-correct');
          if (letter === doneInfo.ans && !doneInfo.correct) btn.classList.add('is-wrong');
          if (letter === doneInfo.ans) btn.classList.add('is-selected');
        });
      } else {
        var inp = card.querySelector('input, textarea');
        if (inp) inp.value = doneInfo.ans;
      }
      showAnswer(card, doneInfo.correct, false);
    }

    bindCardEvents(container.querySelector('.rev-question'));
    updatePager();
  }

  /* ---------- 显示答案 ---------- */
  function showAnswer(card, correct, forceReveal) {
    var qid = card.getAttribute('data-qid');
    var q = findQ(qid);
    if (!q) return;
    var ansBox = card.querySelector('.rev-answer');
    var resultEl = card.querySelector('.rev-result');
    var explainEl = card.querySelector('.rev-explain');
    ansBox.classList.remove('hidden');
    var lang = getCurrentLang();

    var right = correct || false;
    if (forceReveal) right = null;

    var html = '';
    if (right === true) {
      resultEl.className = 'rev-result rev-result--right';
      html += lang === 'en' ? '✓ Correct!' : '✓ 回答正确！';
    } else if (right === false) {
      resultEl.className = 'rev-result rev-result--wrong';
      var refAns = (lang === 'en' && q.type === 'fill' && q.en && q.en.answer) ? q.en.answer : q.answer;
      html += (lang === 'en' ? '✗ Incorrect. Reference answer: ' : '✗ 回答错误。参考答案：') + esc(refAns);
    } else {
      resultEl.className = 'rev-result';
      var refAns2 = (lang === 'en' && q.type === 'fill' && q.en && q.en.answer) ? q.en.answer : q.answer;
      html += (lang === 'en' ? 'Reference answer: ' : '参考答案：') + esc(refAns2);
    }
    resultEl.innerHTML = html;

    var pts = '';
    if (q.points && Array.isArray(q.points)) {
      pts = '<ul>' + q.points.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>';
    }
    explainEl.innerHTML = '<p>' + esc(getText(q, 'explain')) + '</p>' + pts;

    if (q.source) {
      var sourceLabel = lang === 'en' ? 'Source' : '来源';
      explainEl.innerHTML += '<p class="rev-source">' + sourceLabel + '：' + esc(q.source) + '</p>';
    }
  }

  /* ---------- 从 DOM 收集答案 ---------- */
  function collectAnswer(card) {
    var type = card.getAttribute('data-type');
    if (type === 'choice' || type === 'ear') {
      var sel = card.querySelector('.rev-option.is-selected');
      return sel ? sel.getAttribute('data-letter') : '';
    }
    var inp = card.querySelector('input, textarea');
    return inp ? inp.value.trim() : '';
  }

  /* ---------- 检查答案 ---------- */
  function checkAnswer(q, userAns) {
    if (!userAns) return false;
    if (q.type === 'choice' || q.type === 'ear') {
      return userAns.toUpperCase() === String(q.answer).toUpperCase();
    }
    if (q.type === 'fill') {
      var expected = String(q.answer);
      var parts = expected.split('|').map(function (s) { return s.trim().toLowerCase(); });
      var userLower = userAns.trim().toLowerCase();
      // 规范化：统一升降号写法 + 忽略分隔符差异
      function norm(s) {
        return s
          .replace(/♯/g, '#').replace(/＃/g, '#')
          .replace(/♭/g, 'b').replace(/ｂ/g, 'b')
          .replace(/𝄪/g, 'x')
          .replace(/[\s\-\|,，、\.。·\/\\;:：；]/g, '');
      }
      for (var i = 0; i < parts.length; i++) {
        if (userLower === parts[i]) return true;
        if (norm(userLower) === norm(parts[i])) return true;
      }
      return false;
    }
    if (q.type === 'analysis') {
      if (q.answer && Array.isArray(q.answer)) {
        var user = userAns.toLowerCase();
        var hits = 0;
        q.answer.forEach(function (p) { if (user.indexOf(String(p).toLowerCase()) !== -1) hits++; });
        return hits >= Math.ceil(q.answer.length / 2);
      }
      if (q.answer) {
        return userAns.toLowerCase().indexOf(String(q.answer).toLowerCase()) !== -1;
      }
      return false;
    }
    return false;
  }

  /* ---------- 查找题目 ---------- */
  function findQ(qid) {
    for (var i = 0; i < state.allQuestions.length; i++) {
      if (state.allQuestions[i].id === qid) return state.allQuestions[i];
    }
    return null;
  }

  /* ---------- 提交答案 ---------- */
  function submitAnswer(ans) {
    var q = state.questions[state.currentIdx];
    if (!q) return;
    var correct = checkAnswer(q, ans);

    state.done[q.id] = { ans: ans, correct: correct };
    setJSON(LS.done, state.done);

    if (correct) {
      var wi = state.wrong.indexOf(q.id);
      if (wi !== -1) { state.wrong.splice(wi, 1); setJSON(LS.wrong, state.wrong); }
      if (state.correct.indexOf(q.id) === -1) {
        state.correct.push(q.id);
        setJSON(LS.correct, state.correct);
      }
    } else {
      if (state.wrong.indexOf(q.id) === -1) {
        state.wrong.push(q.id);
        setJSON(LS.wrong, state.wrong);
      }
    }
    updateStats();
    renderQuestion();

    // 所有模块：答完最后一题显示结束页
    if (state.currentIdx >= state.questions.length - 1 && !state.finished) {
      state.finished = true;
      setTimeout(renderFinishPage, 600);
    }
  }

  /* ---------- 结束页：正确率 + 鼓励/嘲讽 ---------- */
  var ENCOURAGE_CN = [
    { min: 95, msg: "天才！斯波索宾附体？", emoji: "🏆" },
    { min: 80, msg: "非常棒！音程和弦概念已经刻进 DNA 了", emoji: "🌟" },
    { min: 65, msg: "不错，继续巩固转位和七和弦会更稳", emoji: "💪" },
    { min: 50, msg: "及格了。但别骄傲，转位题还在等你", emoji: "📖" },
    { min: 30, msg: "还需要多练——根音都找错怎么行？", emoji: "🤔" },
    { min: 0,  msg: "……确定你看了第一章？建议从头再来", emoji: "💀" }
  ];
  var ENCOURAGE_EN = [
    { min: 95, msg: "Genius! Spivakovsky himself would envy you.", emoji: "🏆" },
    { min: 80, msg: "Excellent! Harmony concepts are etched into your DNA.", emoji: "🌟" },
    { min: 65, msg: "Good work — drill inversions and seventh chords to level up.", emoji: "💪" },
    { min: 50, msg: "Passing grade. But don't get cocky, inversions await.", emoji: "📖" },
    { min: 30, msg: "More practice needed — you're missing roots?", emoji: "🤔" },
    { min: 0,  msg: "…did you even read Chapter 1? Start over.", emoji: "💀" }
  ];
  function renderFinishPage() {
    var total = state.questions.length;
    var correctCount = 0;
    for (var qid in state.done) { if (state.done[qid].correct) correctCount++; }
    var pct = total === 0 ? 0 : Math.round(correctCount / total * 100);

    var lang = (document.documentElement && document.documentElement.lang === 'en') ? 'en' : 'cn';
    var bank = lang === 'en' ? ENCOURAGE_EN : ENCOURAGE_CN;
    var level = bank[bank.length - 1];
    for (var i = 0; i < bank.length; i++) { if (pct >= bank[i].min) { level = bank[i]; break; } }

    var tTitle = lang === 'en' ? 'Session complete!' : '练习完成！';
    var tDetail = (lang === 'en' ? '{c} / {t} correct' : '{c} / {t} 正确').replace('{c}', correctCount).replace('{t}', total);
    var tRetry = lang === 'en' ? 'Draw 20 more' : '再抽 20 题';
    var tBack = lang === 'en' ? 'Back to practice' : '返回练习';

    var container = cardContainer;
    if (!container) return;
    container.innerHTML =
      '<div class="rev-finish">' +
        '<div class="rev-finish__emoji">' + level.emoji + '</div>' +
        '<h2 class="rev-finish__title">' + tTitle + '</h2>' +
        '<div class="rev-finish__score">' +
          '<span class="rev-finish__pct">' + pct + '%</span>' +
          '<span class="rev-finish__detail">' + esc(tDetail) + '</span>' +
        '</div>' +
        '<p class="rev-finish__msg">' + esc(level.msg) + '</p>' +
        '<div class="rev-finish__actions">' +
          '<button class="rev-btn rev-btn--primary" id="revRetryBtn">' + tRetry + '</button>' +
          '<button class="rev-btn" id="revBackBtn">' + tBack + '</button>' +
        '</div>' +
      '</div>';

    var retry = container.querySelector('#revRetryBtn');
    if (retry) retry.addEventListener('click', function () {
      state.finished = false;
      state.currentIdx = 0;
      // 从当前章节全题库重新抽 20（先恢复全量再 shuffle）
      var chapterQs = state.allQuestions.filter(function (q) { return q.chapter === state.chapter; });
      if (chapterQs.length > 20) {
        state.questions = shuffle(chapterQs).slice(0, 20);
      } else {
        state.questions = chapterQs;
      }
      state.questions.forEach(function (q) { delete state.done[q.id]; });
      setJSON(LS.done, state.done);
      renderQuestion();
      updatePager();
    });
    var back = container.querySelector('#revBackBtn');
    if (back) back.addEventListener('click', function () {
      state.finished = false;
      state.currentIdx = 0;
      renderQuestion();
      updatePager();
    });
  }

  /* ---------- 收藏 ---------- */
  function toggleSave(qid) {
    var i = state.saved.indexOf(qid);
    if (i === -1) {
      state.saved.push(qid);
    } else {
      state.saved.splice(i, 1);
    }
    setJSON(LS.saved, state.saved);
    updateStats();
    updateBadges();
    renderQuestion();
  }

  /* ---------- 绑定卡片事件 ---------- */
  function bindCardEvents(card) {
    if (!card) return;

    // 标准音按钮（听音题专属）— 弹 A4 = MIDI 69 = 440Hz
    var stdBtn = card.querySelector('.rev-ear-std');
    if (stdBtn) {
      stdBtn.addEventListener('click', function () {
        if (window.HT && HT.unlock) HT.unlock();
        if (!window.HT || !HT.playMidis) return;
        stdBtn.classList.add('is-playing');
        HT.playMidis([69], { mode: 'block', duration: 1.5, velocity: 0.95 });
        setTimeout(function () { stdBtn.classList.remove('is-playing'); }, 1700);
      });
    }

    // 听音题播放按钮
    var playBtn = card.querySelector('.rev-ear-play');
    if (playBtn) {
      var playTimer = null;  // 每个 card 独立 timer，避免切题时残留
      playBtn.addEventListener('click', function () {
        if (window.HT && HT.unlock) HT.unlock();
        var qid = card.getAttribute('data-qid');
        var q = findQ(qid);
        if (!q || !q.audio || !window.HT) return;

        // 如果上一个 timer 还在跑，清掉（连续点的保护）
        if (playTimer) { clearTimeout(playTimer); playTimer = null; }
        playBtn.classList.add('is-playing');
        playBtn.disabled = true;

        var realDurSec = 1.5;  // theory.js 实际播放秒数
        try {
          if (q.audio.kind === 'interval') {
            var r = HT.playInterval(q.audio.interval, {
              root: q.audio.root,
              octave: q.audio.octave || 4,
              mode: q.audio.mode || 'block',
              down: q.audio.down || false,   // ← 补上：下行音程
              gap: q.audio.gap || 0.28,
              duration: q.audio.duration || 1.2
            });
            realDurSec = (r && r.duration) || (q.audio.duration || 1.5) + 0.4;
          } else if (q.audio.kind === 'chord') {
            var r = HT.playChord(q.audio.spec, {
              mode: q.audio.mode || 'block',
              duration: q.audio.duration || 1.8
            });
            realDurSec = (r && r.duration) || (q.audio.duration || 1.8) + 0.4;
          } else if (q.audio.kind === 'chord_inv') {
            var invN = q.audio.inv || 0;
            var durArg = q.audio.duration || 1.8;
            if (invN > 0 && typeof HT.invert === 'function') {
              var invResult = HT.invert(q.audio.spec, invN);
              var invMidis = invResult.notes.map(function (n) { return n.midi; });
              var r = HT.playMidis(invMidis, {
                mode: q.audio.mode || 'block',
                duration: durArg
              });
              realDurSec = (r && r.duration) || durArg + 0.4;
            } else {
              var r = HT.playChord(q.audio.spec, { mode: q.audio.mode || 'block', duration: durArg });
              realDurSec = (r && r.duration) || durArg + 0.4;
            }
          } else if (q.audio.kind === 'sequence') {
            var bpm = q.audio.bpm || 80;
            var beats = q.audio.beats || 2;
            var r = HT.playSequence(q.audio.chords, {
              bpm: bpm,
              beats: beats,
              mode: q.audio.mode || 'block'
            });
            realDurSec = (r && r.duration) || q.audio.chords.length * (60 / bpm) * beats + 0.5;
          }
        } catch (e) {
          console.warn('Ear play error:', e);
          realDurSec = 0.5;  // 出错也快速恢复
        }

        var restoreMs = Math.max(500, Math.ceil(realDurSec * 1000) + 250);
        playTimer = setTimeout(function () {
          playBtn.classList.remove('is-playing');
          playBtn.disabled = false;
          playTimer = null;
        }, restoreMs);
      });
    }

    card.querySelectorAll('.rev-option').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (btn.disabled) return;
        card.querySelectorAll('.rev-option').forEach(function (b) { b.classList.remove('is-selected'); });
        btn.classList.add('is-selected');
      });
    });
    var saveBtn = card.querySelector('.rev-save');
    if (saveBtn) saveBtn.addEventListener('click', function () {
      var qid = card.getAttribute('data-qid');
      toggleSave(qid);
    });
    var submitBtn = card.querySelector('.rev-submit');
    if (submitBtn) submitBtn.addEventListener('click', function () {
      var ans = collectAnswer(card);
      submitAnswer(ans);
    });
    var revealBtn = card.querySelector('.rev-reveal');
    if (revealBtn) revealBtn.addEventListener('click', function () {
      var q = state.questions[state.currentIdx];
      if (q) {
        // 判为跳过 = 做错：done 标记 skipped，加错题本
        var prev = state.done[q.id];
        if (!prev) {
          state.done[q.id] = { ans: '', correct: false, skipped: true };
          setJSON(LS.done, state.done);
          if (state.wrong.indexOf(q.id) === -1) {
            state.wrong.push(q.id);
            setJSON(LS.wrong, state.wrong);
          }
          updateStats();
        }
      }
      showAnswer(card, false, true);   // forceReveal=true, 但 result 显示"跳过"
      card.classList.add('is-skipped');
      // 按钮禁用，防止再点
      revealBtn.disabled = true;
      revealBtn.textContent = (getCurrentLang() === 'en') ? 'Skipped' : '已跳过';
    });
    var inp = card.querySelector('input, textarea');
    if (inp) {
      inp.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && inp.tagName === 'INPUT') {
          e.preventDefault();
          submitBtn.click();
        }
      });
    }
  }

  /* ---------- 翻页 ---------- */
  function go(idx) {
    if (idx < 0) idx = 0;
    if (idx >= state.questions.length) idx = state.questions.length - 1;
    state.currentIdx = idx;
    renderQuestion();
  }

  /* ---------- 暴露全局接口 ---------- */
  window.HN_Review = {
    init: function () {
      // 加载 localStorage
      state.done = getJSON(LS.done, {});
      state.wrong = getJSON(LS.wrong, []);
      state.saved = getJSON(LS.saved, []);
      state.correct = getJSON(LS.correct, []);

      // DOM 引用
      srcRadios = document.querySelectorAll('input[name="revSource"]');
      chapterSelect = $('revChapterSelect');
      randomCheck = $('revRandomCheck');
      modeBtns = document.querySelectorAll('.rev-mode');
      startBtn = $('revStartBtn');
      progressBar = $('revProgressBar');
      progressLabel = $('revProgressLabel');
      wrongBadge = $('rc-wrong');
      savedBadge = $('rc-saved');
      prevBtn = $('revPrev');
      nextBtn = $('revNext');
      cardContainer = $('revSingle');

      // 事件：来源 radio
      srcRadios.forEach(function (r) {
        r.addEventListener('change', function () {
          state.source = this.value;
          // chapter 模式显示 select，all 模式隐藏
          if (chapterSelect) chapterSelect.style.display = (state.source === 'chapter') ? '' : 'none';
        });
      });

      // 事件：章节 select
      if (chapterSelect) {
        chapterSelect.addEventListener('change', function () {
          state.chapter = parseInt(this.value, 10);
          // 只有听音章节(0)才显示难度筛选
          var lvlSelect = $('revLevelSelect');
          if (lvlSelect) {
            lvlSelect.style.display = (state.source === 'chapter' && state.chapter === 0) ? '' : 'none';
          }
        });
      }

      // 事件：难度 select（only 听音）
      var levelSelect = $('revLevelSelect');
      if (levelSelect) {
        levelSelect.addEventListener('change', function () {
          state.level = (this.value === 'all') ? 'all' : parseInt(this.value, 10);
          // 重新过滤 allQuestions（保留已加载的题库，不重新 fetch）
          if (state.source === 'chapter' && state.chapter === 0) {
            var filtered = filterQuestions(state.allQuestions);
            state.questions = (filtered.length > 20) ? shuffle(filtered).slice(0, 20) : filtered.slice();
            state.currentIdx = 0;
            state.finished = false;
            renderQuestion();
          }
        });
      }
      // 初始隐藏（默认选的是 Ch01，不是听音）
      if (levelSelect) levelSelect.style.display = 'none';

      // 事件：随机复选框
      if (randomCheck) {
        randomCheck.addEventListener('change', function () {
          state.random = this.checked;
        });
      }

      // 事件：模式按钮
      modeBtns.forEach(function (b) {
        b.addEventListener('click', function () {
          modeBtns.forEach(function (x) { x.classList.remove('is-active'); });
          b.classList.add('is-active');
          state.mode = b.getAttribute('data-mode');
          // 切换模式时重新显示开始按钮
          var sb = document.getElementById('revStartBtn');
          if (sb) sb.classList.remove('is-hidden');
        });
      });

      // 事件：章节下拉改变时也显示开始按钮
      var chapterSelect = document.getElementById('revChapterSelect');
      if (chapterSelect) chapterSelect.addEventListener('change', function () {
        var sb = document.getElementById('revStartBtn');
        if (sb) sb.classList.remove('is-hidden');
      });
      // 事件：source 单选改变
      document.querySelectorAll('input[name="revSource"]').forEach(function (r) {
        r.addEventListener('change', function () {
          var sb = document.getElementById('revStartBtn');
          if (sb) sb.classList.remove('is-hidden');
        });
      });

      // 事件：开始按钮
      if (startBtn) startBtn.addEventListener('click', loadQuestions);

      // 事件：三模块入口卡片（直接跳转+自动开始）
      document.querySelectorAll('.rev-entry-card').forEach(function (card) {
        card.addEventListener('click', function () {
          var ch = parseInt(card.getAttribute('data-chapter'), 10);
          if (isNaN(ch)) return;
          // 设置 source="chapter"，选章节
          state.source = 'chapter';
          state.chapter = ch;   // ← 关键：同步 state！之前只改了 DOM 没改 state
          document.querySelector('input[name="revSource"][value="chapter"]').checked = true;
          var sel = document.getElementById('revChapterSelect');
          if (sel) { sel.value = String(ch); }
          // 同步难度 select 显示（听音章节才显示）
          var lvlSel = document.getElementById('revLevelSelect');
          if (lvlSel) {
            lvlSel.style.display = (ch === 0) ? '' : 'none';
            lvlSel.value = 'all';
            state.level = 'all';
          }
          // 自动加载
          loadQuestions();
          // 滚动到题目
          setTimeout(function () {
            var card = document.getElementById('revSingle');
            if (card) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 300);
        });
      });

      // 事件：翻页
      if (prevBtn) prevBtn.addEventListener('click', function () { HN_Review.prev(); });
      if (nextBtn) nextBtn.addEventListener('click', function () { HN_Review.next(); });

      // 清空错题本
      var clearBtn = $('revClear');
      if (clearBtn) {
        clearBtn.addEventListener('click', function () {
          if (confirm('确认清空错题本？此操作不可恢复。')) {
            state.wrong = [];
            setJSON(LS.wrong, []);
            updateStats();
            updateBadges();
            if (state.mode === 'wrong') {
              state.questions = [];
              state.currentIdx = 0;
              renderQuestion();
            }
          }
        });
      }

      // 键盘快捷键
      document.addEventListener('keydown', function (e) {
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
        if (e.key === 'ArrowLeft') HN_Review.prev();
        else if (e.key === 'ArrowRight') HN_Review.next();
        else if (e.key === 'r' || e.key === 'R') HN_Review.random();
      });

      // 语言切换事件
      document.addEventListener('hn:langchange', function () { renderQuestion(); });

      // 初始化 UI
      if (chapterSelect) chapterSelect.style.display = '';
      updateBadges();
      updateStats();
      // 显示空状态
      if (cardContainer) {
        cardContainer.innerHTML = '<p class="rev-empty">请在上方选择题库，然后点击"开始练习"。</p>';
      }
      updatePager();
    },

    loadAllQuestions: function () { return getAllChapters(); },

    go: go,
    next: function () { go(state.currentIdx + 1); },
    prev: function () { go(state.currentIdx - 1); },

    random: function () {
      if (state.questions.length === 0) return;
      var idx = Math.floor(Math.random() * state.questions.length);
      state.currentIdx = idx;
      renderQuestion();
    },

    submit: function (qid, userAns) { submitAnswer(userAns); },
    toggleSave: function (qid) { toggleSave(qid); },
    reveal: function () {
      var card = document.querySelector('.rev-question');
      if (card) showAnswer(card, null, true);
    },
    clearWrong: function () {
      state.wrong = [];
      setJSON(LS.wrong, []);
      updateStats();
      updateBadges();
    },
    stats: function () { return calcStats(); },
    getState: function () {
      return {
        source: state.source, chapter: state.chapter,
        random: state.random, mode: state.mode,
        currentIdx: state.currentIdx, questionsLength: state.questions.length
      };
    },
    render: renderQuestion,
    renderStats: updateStats,
    loadQuestions: loadQuestions
  };

  // DOM Ready 后自动初始化
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { HN_Review.init(); });
  } else {
    HN_Review.init();
  }

  /* ---------- 双语完整性验证 ---------- */
  window.HN_VerifyBilingual = function () {
    var missing = [];
    var varName, arr;
    for (var c = 1; c <= 9; c++) {
      varName = WINDOW_KEYS[c];
      arr = window[varName];
      if (!arr) {
        missing.push(varName + ' not loaded (dynamic loading)');
        continue;
      }
      arr.forEach(function (q) {
        if (!q.en) {
          missing.push(q.id + ': no en object');
        } else {
          if (!q.en.stem) missing.push(q.id + ': missing en.stem');
          if (q.type === 'choice' && (!q.en.options || q.en.options.length !== q.options.length))
            missing.push(q.id + ': missing en.options');
          if (!q.en.explain) missing.push(q.id + ': missing en.explain');
        }
      });
    }
    console.log('=== Bilingual Verification ===');
    console.log(missing.length === 0 ? '✓ ALL PASS ✓' : missing.length + ' items need fixing');
    if (missing.length > 0) console.table(missing.slice(0, 30));
    return missing.length === 0;
  };

})();
