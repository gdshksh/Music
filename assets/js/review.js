/* ==========================================================================
   练习中心 —— 逐题模式答题引擎 v2.0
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

  /* ---------- 辅助：读写 localStorage ---------- */
  function getJSON(k, d) { try { var s = localStorage.getItem(k); return s ? JSON.parse(s) : d; } catch(e) { return d; } }
  function setJSON(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch(e) {} }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return { '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]; }); }

  /* ---------- 双语支持 ---------- */
  function getCurrentLang() {
    if (window.HN_GetLang) return window.HN_GetLang();
    var saved = localStorage.getItem('hn.lang');
    if (saved === 'en' || saved === 'zh') return saved;
    return 'zh';
  }

  // 从题目中获取指定字段的当前语言版本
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
      analysis: lang === 'en' ? 'Analysis' : '分析'
    };
    return labels[type] || type;
  }

  /* ---------- 加载全部题目 ---------- */
  function loadAllQuestions() {
    var all = [];
    for (var i = 1; i <= 9; i++) {
      var key = 'QUESTIONS_' + String(i).padStart(2,'0');
      var arr = window[key];
      if (Array.isArray(arr)) all = all.concat(arr);
    }
    return all;
  }

  /* ---------- 状态 ---------- */
  var state = {
    all: [],             // 全部题目
    filtered: [],        // 当前过滤后的题目列表
    questionIdx: 0,      // 当前在 filtered 中的 index
    mode: 'chapter',     // chapter | wrong | saved | random
    chapterFilter: 0,    // 0 = 全部, 1-9 = 对应章节
    done: {},            // { qid: {ans, correct} }
    wrong: [],           // [qid, ...]
    saved: [],           // [qid, ...]
    correct: []          // [qid, ...]
  };

  /* ---------- 统计 ---------- */
  function calcStats() {
    var total = state.all.length;
    var done = Object.keys(state.done).length;
    var right = state.correct.length;
    var wrong = state.wrong.length;
    var saved = state.saved.length;
    return { total:total, done:done, right:right, wrong:wrong, saved:saved };
  }

  /* ---------- 过滤 ---------- */
  function applyFilter() {
    var f = state.all.slice();
    if (state.mode === 'wrong') {
      f = f.filter(function(q){ return state.wrong.indexOf(q.id) !== -1; });
    } else if (state.mode === 'saved') {
      f = f.filter(function(q){ return state.saved.indexOf(q.id) !== -1; });
    } else if (state.mode === 'chapter') {
      if (state.chapterFilter > 0) {
        f = f.filter(function(q){ return q.chapter === state.chapterFilter; });
      }
    } else if (state.mode === 'random') {
      // random 模式也按 chapter 过滤（如果选了章节）
      if (state.chapterFilter > 0) {
        f = f.filter(function(q){ return q.chapter === state.chapterFilter; });
      }
      // 随机打乱
      for (var i = f.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var t = f[i]; f[i] = f[j]; f[j] = t;
      }
    }
    return f;
  }

  /* ---------- 更新 UI ---------- */
  function updateStats() {
    var s = calcStats();
    var ids = ['total','done','right','wrong','saved'];
    ids.forEach(function(k) {
      var el = document.getElementById('rs-' + k);
      if (el) el.textContent = s[k];
    });
    var rcw = document.getElementById('rc-wrong');
    var rcs = document.getElementById('rc-saved');
    if (rcw) rcw.textContent = s.wrong;
    if (rcs) rcs.textContent = s.saved;
  }

  function updatePager() {
    var info = document.getElementById('revPageInfo');
    var bar = document.getElementById('revProgressFill');
    var prev = document.getElementById('revPrev');
    var next = document.getElementById('revNext');
    var total = state.filtered.length;
    var cur = state.questionIdx + 1;
    if (info) info.textContent = (total === 0 ? '0/0' : cur + ' / ' + total);
    if (bar) bar.style.width = (total === 0 ? '0%' : (cur/total*100).toFixed(1) + '%');
    if (prev) prev.disabled = (state.questionIdx <= 0 || total === 0);
    if (next) next.disabled = (state.questionIdx >= total - 1 || total === 0);
  }

  function updateTabs() {
    document.querySelectorAll('.rev-tab').forEach(function(btn) {
      var m = btn.getAttribute('data-mode');
      btn.classList.toggle('is-active', m === state.mode);
    });
    document.querySelectorAll('.rev-chap-tab').forEach(function(btn) {
      var c = parseInt(btn.getAttribute('data-chapter'), 10);
      btn.classList.toggle('is-active', c === state.chapterFilter);
    });
  }

  /* ---------- 渲染单题 ---------- */
  function renderQuestion() {
    var container = document.getElementById('revSingle');
    if (!container) return;
    var total = state.filtered.length;
    var lang = getCurrentLang();
    if (total === 0) {
      container.innerHTML = '<p class="rev-empty">' + (lang === 'en' ? 'No questions in current mode' : '当前模式下暂无题目') + '</p>';
      updatePager();
      return;
    }
    var q = state.filtered[state.questionIdx];
    if (!q) return;

    var typeClass = { choice:'rev-type--choice', fill:'rev-type--fill', analysis:'rev-type--analysis' };
    var doneInfo = state.done[q.id];
    var saved = state.saved.indexOf(q.id) !== -1;
    var placeholderText = lang === 'en' ? 'Type your answer...' : '输入你的答案...';
    var analysisPlaceholder = lang === 'en' ? 'Write your key points analysis...' : '写下你的要点分析...';
    var submitText = lang === 'en' ? 'Submit' : '提交答案';
    var revealText = lang === 'en' ? 'Show answer' : '直接看答案';
    var savedText = lang === 'en' ? '★ Saved' : '⭐ 已收藏';
    var unsavedText = lang === 'en' ? '☆ Save' : '☆ 收藏';

    var html = '';
    html += '<div class="rev-question rev-card is-active" data-qid="'+esc(q.id)+'" data-type="'+q.type+'">';
    html += '  <div class="rev-card-head">';
    html += '    <span class="rev-type '+typeClass[q.type]+'">'+getTypeLabel(q.type)+'</span>';
    html += '    <span class="rev-id">'+esc(q.id)+'</span>';
    if (saved) {
      html += '    <button class="rev-save" data-saved="true" aria-pressed="true">'+savedText+'</button>';
    } else {
      html += '    <button class="rev-save" data-saved="false" aria-pressed="false">'+unsavedText+'</button>';
    }
    html += '  </div>';
    html += '  <div class="rev-stem">'+esc(getText(q, 'stem'))+'</div>';

    if (q.type === 'choice') {
      html += '  <div class="rev-options">';
      var options = (lang === 'en' && q.en && q.en.options) ? q.en.options : q.options;
      options.forEach(function(opt, i) {
        html += '    <button class="rev-option" data-letter="'+String.fromCharCode(65+i)+'">'+esc(opt)+'</button>';
      });
      html += '  </div>';
    } else if (q.type === 'fill') {
      html += '  <div class="rev-input"><input type="text" placeholder="'+placeholderText+'"></div>';
    } else if (q.type === 'analysis') {
      html += '  <div class="rev-input"><textarea rows="4" placeholder="'+analysisPlaceholder+'"></textarea></div>';
    }

    html += '  <div class="rev-actions">';
    html += '    <button class="rev-submit">'+submitText+'</button>';
    html += '    <button class="rev-reveal">'+revealText+'</button>';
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
      if (q.type === 'choice') {
        card.querySelectorAll('.rev-option').forEach(function(btn) {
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

    // 绑定卡片内事件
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
      pts = '<ul>' + q.points.map(function(p){ return '<li>'+esc(p)+'</li>'; }).join('') + '</ul>';
    }
    explainEl.innerHTML = '<p>' + esc(getText(q, 'explain')) + '</p>' + pts;

    if (q.source) {
      var sourceLabel = lang === 'en' ? 'Source' : '来源';
      explainEl.innerHTML += '<p class="rev-source">'+sourceLabel+'：'+esc(q.source)+'</p>';
    }
  }

  /* ---------- 从 DOM 收集答案 ---------- */
  function collectAnswer(card) {
    var type = card.getAttribute('data-type');
    if (type === 'choice') {
      var sel = card.querySelector('.rev-option.is-selected');
      return sel ? sel.getAttribute('data-letter') : '';
    }
    var inp = card.querySelector('input, textarea');
    return inp ? inp.value.trim() : '';
  }

  /* ---------- 检查答案 ---------- */
  function checkAnswer(q, userAns) {
    if (!userAns) return false;
    if (q.type === 'choice') {
      return userAns.toUpperCase() === String(q.answer).toUpperCase();
    }
    if (q.type === 'fill') {
      var expected = String(q.answer);
      var parts = expected.split('|').map(function(s){ return s.trim().toLowerCase(); });
      var userLower = userAns.trim().toLowerCase();
      for (var i = 0; i < parts.length; i++) {
        if (userLower === parts[i]) return true;
        // 容错：去掉空格
        if (userLower.replace(/\s/g,'') === parts[i].replace(/\s/g,'')) return true;
      }
      return false;
    }
    if (q.type === 'analysis') {
      if (q.answer && Array.isArray(q.answer)) {
        var user = userAns.toLowerCase();
        var hits = 0;
        q.answer.forEach(function(p) { if (user.indexOf(String(p).toLowerCase()) !== -1) hits++; });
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
    for (var i = 0; i < state.all.length; i++) {
      if (state.all[i].id === qid) return state.all[i];
    }
    return null;
  }

  /* ---------- 提交答案 ---------- */
  function submitAnswer(ans) {
    var q = state.filtered[state.questionIdx];
    if (!q) return;
    var correct = checkAnswer(q, ans);

    // 保存 done
    state.done[q.id] = { ans: ans, correct: correct };
    setJSON(LS.done, state.done);

    if (correct) {
      // 从 wrong 移除
      var wi = state.wrong.indexOf(q.id);
      if (wi !== -1) { state.wrong.splice(wi, 1); setJSON(LS.wrong, state.wrong); }
      // 加入 correct
      if (state.correct.indexOf(q.id) === -1) {
        state.correct.push(q.id);
        setJSON(LS.correct, state.correct);
      }
    } else {
      // 加入 wrong
      if (state.wrong.indexOf(q.id) === -1) {
        state.wrong.push(q.id);
        setJSON(LS.wrong, state.wrong);
      }
    }
    updateStats();
    // 重新渲染当前题（更新状态）
    renderQuestion();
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
    renderQuestion();
  }

  /* ---------- 绑定卡片事件 ---------- */
  function bindCardEvents(card) {
    // 选项点击
    card.querySelectorAll('.rev-option').forEach(function(btn) {
      btn.addEventListener('click', function() {
        if (btn.disabled) return;
        card.querySelectorAll('.rev-option').forEach(function(b){ b.classList.remove('is-selected'); });
        btn.classList.add('is-selected');
      });
    });
    // 收藏
    var saveBtn = card.querySelector('.rev-save');
    if (saveBtn) saveBtn.addEventListener('click', function() {
      var qid = card.getAttribute('data-qid');
      toggleSave(qid);
    });
    // 提交
    var submitBtn = card.querySelector('.rev-submit');
    if (submitBtn) submitBtn.addEventListener('click', function() {
      var ans = collectAnswer(card);
      submitAnswer(ans);
    });
    // 看答案
    var revealBtn = card.querySelector('.rev-reveal');
    if (revealBtn) revealBtn.addEventListener('click', function() {
      showAnswer(card, null, true);
    });
    // 回车提交
    var inp = card.querySelector('input, textarea');
    if (inp) {
      inp.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && inp.tagName === 'INPUT') {
          e.preventDefault();
          submitBtn.click();
        }
      });
    }
  }

  /* ---------- 暴露全局接口 ---------- */
  window.HN_Review = {
    init: function () {
      // 加载全部题目
      state.all = loadAllQuestions();
      // 加载 localStorage
      state.done = getJSON(LS.done, {});
      state.wrong = getJSON(LS.wrong, []);
      state.saved = getJSON(LS.saved, []);
      state.correct = getJSON(LS.correct, []);

      // 绑定 tab 点击
      document.querySelectorAll('.rev-tab').forEach(function(btn) {
        btn.addEventListener('click', function() {
          var m = btn.getAttribute('data-mode');
          var ch = parseInt(btn.getAttribute('data-chapter') || '0', 10);
          HN_Review.setMode(m, ch);
        });
      });
      // 绑定 chapter tab 点击
      document.querySelectorAll('.rev-chap-tab').forEach(function(btn) {
        btn.addEventListener('click', function() {
          var ch = parseInt(btn.getAttribute('data-chapter'), 10);
          HN_Review.setMode('chapter', ch);
        });
      });
      // 翻页栏按钮
      var prevBtn = document.getElementById('revPrev');
      var nextBtn = document.getElementById('revNext');
      var randBtn = document.getElementById('revRandom');
      if (prevBtn) prevBtn.addEventListener('click', function(){ HN_Review.prev(); });
      if (nextBtn) nextBtn.addEventListener('click', function(){ HN_Review.next(); });
      if (randBtn) randBtn.addEventListener('click', function(){ HN_Review.random(); });

      // 清空错题本
      var clearBtn = document.getElementById('revClear');
      if (clearBtn) {
        clearBtn.addEventListener('click', function() {
          if (confirm('确认清空错题本？此操作不可恢复。')) {
            state.wrong = [];
            setJSON(LS.wrong, []);
            updateStats();
            renderQuestion();
          }
        });
      }

      // 键盘快捷键
      document.addEventListener('keydown', function(e) {
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
        if (e.key === 'ArrowLeft') HN_Review.prev();
        else if (e.key === 'ArrowRight') HN_Review.next();
        else if (e.key === 'r' || e.key === 'R') HN_Review.random();
      });

      // 语言切换事件监听（i18n.js 会触发 hn:langchange）
      document.addEventListener('hn:langchange', function(e) {
        renderQuestion();
      });

      // 初始渲染
      HN_Review.setMode('chapter', 0);
      updateStats();
    },

    loadAllQuestions: function() { return loadAllQuestions(); },

    setMode: function(mode, chapter) {
      state.mode = mode || 'chapter';
      state.chapterFilter = typeof chapter === 'number' ? chapter : (chapter ? parseInt(chapter,10) : 0);
      state.filtered = applyFilter();
      state.questionIdx = 0;
      updateTabs();
      renderQuestion();
    },

    go: function(idx) {
      if (idx < 0) idx = 0;
      if (idx >= state.filtered.length) idx = state.filtered.length - 1;
      state.questionIdx = idx;
      renderQuestion();
    },

    next: function() { HN_Review.go(state.questionIdx + 1); },
    prev: function() { HN_Review.go(state.questionIdx - 1); },

    random: function() {
      if (state.filtered.length === 0) return;
      var idx = Math.floor(Math.random() * state.filtered.length);
      state.questionIdx = idx;
      renderQuestion();
    },

    submit: function(qid, userAns) {
      submitAnswer(userAns);
    },

    toggleSave: function(qid) { toggleSave(qid); },

    reveal: function() {
      var card = document.querySelector('.rev-question');
      if (card) showAnswer(card, null, true);
    },

    clearWrong: function() {
      state.wrong = [];
      setJSON(LS.wrong, []);
      updateStats();
      renderQuestion();
    },

    stats: function() { return calcStats(); },

    getState: function() {
      return {
        mode: state.mode,
        chapterFilter: state.chapterFilter,
        questionIdx: state.questionIdx,
        filteredLength: state.filtered.length
      };
    },

    render: renderQuestion,
    renderStats: updateStats
  };

  // DOM Ready 后自动初始化
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function(){ HN_Review.init(); });
  } else {
    HN_Review.init();
  }

  // 双语完整性验证（在题库加载后可手动调用 HN_VerifyBilingual()）
  window.HN_VerifyBilingual = function() {
    var missing = [];
    for (var c = 1; c <= 9; c++) {
      var varName = 'QUESTIONS_' + String(c).padStart(2, '0');
      var arr = window[varName];
      if (!arr) {
        missing.push(varName + ' not found');
        continue;
      }
      arr.forEach(function(q) {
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
