/* ==========================================================================
   艾宾浩斯复习卡 —— 复习调度、卡片渲染、听辨
   ========================================================================== */

(function () {
  'use strict';
  var HT = window.HT;

  function $(id) { return document.getElementById(id); }

  var DAY = 24 * 60 * 60 * 1000;
  var INTERVALS = [1, 2, 4, 7, 15];
  var STORAGE_KEY = 'harmonyReview.v1';

  /* ------------------------------------------------------------------
     卡片内容
     ------------------------------------------------------------------ */
  var CARDS = [
    {
      id: 'c1', tag: '和弦', q: 'C–E–G 构成什么和弦？', hint: '先听低音，再判断三度的大小。',
      a: 'C 大三和弦（C）。根音 C，大三度 E，纯五度 G。', chord: 'C:maj'
    },
    {
      id: 'c2', tag: '和弦', q: '小三和弦的结构是什么？', hint: '从根音开始，先叠哪一个三度？',
      a: '小三度 + 大三度：根音、小三度、纯五度。例如 Cm = C–E♭–G。', chord: 'C:min'
    },
    {
      id: 'c3', tag: '和弦', q: 'Cmaj7 与 C7 的区别是什么？', hint: '关键在七度的大小。',
      a: 'Cmaj7 的七度是大七度 B；C7 的七度是小七度 B♭。前者温暖，后者有强烈解决倾向。', chord: 'C:maj7'
    },
    {
      id: 'c4', tag: '和弦', q: 'C/E 表示什么？', hint: '斜杠右边是低音。',
      a: 'C 大三和弦的第一转位，E 在低音。和弦身份仍是 C，不是 E 和弦。', chord: 'C:maj', inv: 1
    },
    {
      id: 'c5', tag: '和弦', q: 'sus4 和弦把三音换成了什么？', hint: '挂留意味着三音被替代。',
      a: '把三音替换成纯四度，因此没有大三度或小三度，听感悬而未决，常解决回原位。', chord: 'C:sus4'
    },
    {
      id: 'c6', tag: '和弦', q: 'Cadd9 与 C9 的差别是什么？', hint: '「add」意味着只加音，不改变和弦类型。',
      a: 'C9 是属七和弦的延伸，包含小七度 B♭；Cadd9 只加九度 D，不含七度。', chord: 'C:add9'
    },
    {
      id: 'c7', tag: '音程', q: 'C 到 G 是什么音程？', hint: '数半音：C 到 G 是 7 个半音。',
      a: '纯五度。它是三和弦的骨架音程之一，听感稳固、中空。', chord: 'C:maj'
    },
    {
      id: 'c8', tag: '音程', q: 'C 到 E 是什么音程？', hint: '4 个半音。',
      a: '大三度。它决定了 C 大三和弦的明亮性质；若变成 E♭，就是小三度。', chord: 'C:maj'
    },
    {
      id: 'c9', tag: '功能', q: 'C 大调的 Ⅴ 级三和弦是什么？', hint: '第五个音是 G。',
      a: 'G 大三和弦（G–B–D）。它属于属功能，强烈指向主和弦 C。', chord: 'G:maj'
    },
    {
      id: 'c10', tag: '功能', q: 'A 自然小调的 Ⅴ 级是什么和弦？', hint: '自然小调的第七音没有升高。',
      a: 'Em 小三和弦。只有和声小调把 G 升为 G♯，Ⅴ 级才变成 E 大三和弦。', chord: 'E:min'
    },
    {
      id: 'c11', tag: '终止式', q: 'Ⅴ → Ⅵ 属于哪种终止式？', hint: '属没有回到主，而是走向下中音。',
      a: '阻碍终止。它延迟了回家的期待，常用来制造意外或延长段落。', prog: 'G:dom7,A:min'
    },
    {
      id: 'c12', tag: '功能', q: '在 C 大调里，A⁷ 的常见功能标记是什么？', hint: 'A⁷ 是哪个和弦的属七？',
      a: 'V/Ⅱ。A⁷ 是 Dm 的属七和弦，而 Dm 是 C 大调的 Ⅱ 级。', chord: 'A:dom7'
    },
    {
      id: 'c13', tag: '功能', q: 'C 大调中的 B♭ 大三和弦来自哪里？', hint: '它不在 C 大调音阶里。',
      a: '来自同主音 C 小调的借用和弦，记作 ♭Ⅶ。它带来突然变暗、变宽的色彩。', chord: 'Bb:maj'
    },
    {
      id: 'c14', tag: '声部', q: '什么是平行五度？', hint: '注意「同向」和「前后都是纯五度」。',
      a: '两个声部同向移动，并且前后都形成纯五度。它会让两个声部失去独立性，古典和声中禁用。'
    },
    {
      id: 'c15', tag: '声部', q: '大调 Ⅴ → Ⅰ 中，导音通常怎样解决？', hint: '导音距主音只有半音。',
      a: '导音向上半音解决到主音，例如 C 大调中 B → C。低音则通常 G → C。', prog: 'G:maj,C:maj'
    },
    {
      id: 'c16', tag: '声部', q: '数字低音「6」表示什么？', hint: '看低音上方的音程。',
      a: '三和弦的第一转位。低音上方是六度与三度；第二转位则写作 6/4。', chord: 'C:maj', inv: 1
    },
    {
      id: 'c17', tag: '声部', q: '什么是隐伏五度？', hint: '发生在外声部，且高音是跳进。',
      a: '外声部同向进入纯五度或八度，并且高音是跳进。听感会突然变空，需要谨慎处理。'
    },
    {
      id: 'c18', tag: '进行', q: 'C 大调的 Ⅰ–Ⅴ–Ⅵ–Ⅳ 对应哪组和弦？', hint: '按级数逐个替换。',
      a: 'C – G – Am – F。这是最常见的流行进行之一，可以首尾循环。', prog: 'C:maj,G:maj,A:min,F:maj'
    },
    {
      id: 'c19', tag: '进行', q: 'C 大调的 Ⅱ–Ⅴ–Ⅰ 用七和弦怎么写？', hint: 'Ⅱ 是小七，Ⅴ 是属七，Ⅰ 是大七。',
      a: 'Dm⁷ – G⁷ – Cmaj⁷。低音按五度下行，引导音只走半步。', prog: 'D:min7,G:dom7,C:maj7'
    },
    {
      id: 'c20', tag: '进行', q: '标准十二小节布鲁斯中，第 9 小节通常是？', hint: '最后四小节是 Ⅴ⁷–Ⅳ⁷–Ⅰ⁷–Ⅴ⁷。',
      a: 'Ⅴ⁷，在 C 布鲁斯里是 G⁷。它开启最后四小节的转折。', chord: 'G:dom7'
    },
    {
      id: 'c21', tag: '转调', q: '从 C 大调转到 G 大调，哪个和弦可以作共同和弦？', hint: '它在两个调里分别是什么级数？',
      a: 'Am。它在 C 大调是 Ⅵ 级，在 G 大调是 Ⅱ 级，可以平滑地连接两个调。', chord: 'A:min'
    },
    {
      id: 'c22', tag: '进行', q: '「和声节奏」指的是什么？', hint: '与旋律节奏区分开。',
      a: '和弦更替的速度与拍点位置：多久换一次、在哪些拍上换。它直接影响风格与呼吸。'
    },
    {
      id: 'c23', tag: '和弦', q: 'G/B 表示什么？', hint: '斜杠右边是低音。',
      a: 'G 大三和弦的第一转位，B 在低音。常见于 Ⅴ → Ⅰ 的连接，让低音 B 级进到 C。', chord: 'G:maj', inv: 1
    },
    {
      id: 'c24', tag: '功能', q: '在 C 大调里，D⁷ 的功能标记是什么？', hint: '它解决到 G。',
      a: 'V/Ⅴ。D⁷ 是 G 的属七和弦，而 G 是 C 大调的 Ⅴ 级；它常用来临时强化属和弦。', prog: 'D:dom7,G:maj,C:maj'
    }
  ];

  /* ------------------------------------------------------------------
     本地进度
     ------------------------------------------------------------------ */
  function dateStr(d) {
    var y = d.getFullYear();
    var m = ('0' + (d.getMonth() + 1)).slice(-2);
    var day = ('0' + d.getDate()).slice(-2);
    return y + '-' + m + '-' + day;
  }

  var today = dateStr(new Date());

  function loadState() {
    var fallback = { cards: {}, streak: 0, lastDate: null, todayDate: today, todayCount: 0 };
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return fallback;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return fallback;
      if (!parsed.cards) parsed.cards = {};
      if (parsed.todayDate !== today) {
        parsed.todayDate = today;
        parsed.todayCount = 0;
      }
      return parsed;
    } catch (e) {
      return fallback;
    }
  }

  var state = loadState();

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  function cardState(id) {
    if (!state.cards[id]) state.cards[id] = { box: 0, due: 0, seen: 0, good: 0 };
    return state.cards[id];
  }

  function dueCount() {
    var now = Date.now();
    return CARDS.filter(function (c) {
      var s = state.cards[c.id];
      return !s || s.due <= now;
    }).length;
  }

  function masteredCount() {
    return CARDS.filter(function (c) {
      var s = state.cards[c.id];
      return s && s.box >= 4;
    }).length;
  }

  function updateStats() {
    var due = $('statDue');
    var mastered = $('statMastered');
    var streak = $('statStreak');
    var todayEl = $('statToday');
    if (due) due.textContent = String(dueCount());
    if (mastered) mastered.textContent = String(masteredCount());
    if (streak) streak.textContent = String(state.streak || 0);
    if (todayEl) todayEl.textContent = String(state.todayCount || 0);
  }

  /* ------------------------------------------------------------------
     今日队列
     ------------------------------------------------------------------ */
  var queue = [];
  var index = 0;
  var practiceMode = false;

  var flashArea = $('flashArea');
  var flashcard = $('flashcard');
  var cardTag = $('cardTag');
  var cardQ = $('cardQ');
  var cardHint = $('cardHint');
  var showBtn = $('showAnswer');
  var answerBox = $('cardAnswer');
  var answerContent = $('answerContent');
  var cardProgress = $('cardProgress');
  var emptyState = $('emptyState');
  var emptyText = $('emptyText');
  var practiceBtn = $('practiceBtn');
  var queueCount = $('queueCount');

  function buildQueue(all) {
    var now = Date.now();
    var list = CARDS.filter(function (c) {
      if (all) return true;
      var s = state.cards[c.id];
      return !s || s.due <= now;
    });
    list.sort(function (a, b) {
      var sa = state.cards[a.id] || { due: 0 };
      var sb = state.cards[b.id] || { due: 0 };
      return sa.due - sb.due;
    });
    return list;
  }

  function render() {
    updateStats();
    if (queueCount) queueCount.textContent = Math.max(0, queue.length - index) + ' 张';
    if (index >= queue.length) {
      if (flashArea) flashArea.hidden = true;
      if (emptyState) emptyState.hidden = false;
      if (emptyText) {
        emptyText.textContent = practiceMode && queue.length
          ? '这一轮练习完成了。休息一下，明天再按计划复习。'
          : '今天的卡片已经复习完了。明天再来，让记忆在快忘记的时候被重新唤醒。';
      }
      return;
    }

    var card = queue[index];
    if (flashArea) flashArea.hidden = false;
    if (emptyState) emptyState.hidden = true;
    if (cardTag) cardTag.textContent = card.tag;
    if (cardQ) cardQ.textContent = card.q;
    if (cardHint) cardHint.textContent = card.hint || '';
    if (answerBox) answerBox.classList.remove('is-show');
    if (showBtn) showBtn.style.display = '';

    var html = '<p>' + card.a + '</p>';
    var controls = '';
    if (card.chord) {
      controls += '<button class="chord-chip" type="button" data-chord="' + card.chord + '"' +
        (card.inv ? ' data-inv="' + card.inv + '"' : '') + ' data-mode="block">试听和弦</button>';
    }
    if (card.prog) {
      controls += '<button class="play-btn" type="button" data-prog="' + card.prog + '" data-bpm="88">试听进行</button>';
    }
    if (controls) html += '<div class="control-row">' + controls + '</div>';
    if (answerContent) answerContent.innerHTML = html;
    if (cardProgress) cardProgress.style.width = (queue.length ? (index / queue.length) * 100 : 0) + '%';
  }

  function startSession(all) {
    practiceMode = !!all;
    queue = buildQueue(practiceMode);
    index = 0;
    render();
  }

  if (showBtn) {
    showBtn.addEventListener('click', function () {
      if (answerBox) answerBox.classList.add('is-show');
      showBtn.style.display = 'none';
      if (cardProgress) cardProgress.style.width = (queue.length ? ((index + 1) / queue.length) * 100 : 0) + '%';
    });
  }

  document.querySelectorAll('[data-grade]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (index >= queue.length) return;
      if (window.HT && HT.stopAll) HT.stopAll();
      var card = queue[index];
      var s = cardState(card.id);
      var grade = btn.getAttribute('data-grade');
      s.seen = (s.seen || 0) + 1;

      if (grade === 'good') {
        var days = INTERVALS[Math.min(s.box, INTERVALS.length - 1)];
        s.due = Date.now() + days * DAY;
        s.box = Math.min(4, s.box + 1);
        s.good = (s.good || 0) + 1;
      } else if (grade === 'fuzzy') {
        s.box = Math.max(0, s.box - 1);
        s.due = Date.now() + DAY;
      } else {
        s.box = 0;
        s.due = Date.now() + DAY;
      }

      /* 连续天数与今日计数 */
      var nowDate = new Date();
      var t = dateStr(nowDate);
      if (state.todayDate !== t) {
        state.todayDate = t;
        state.todayCount = 0;
      }
      if (state.lastDate !== t) {
        var y = new Date(nowDate.getTime() - DAY);
        state.streak = state.lastDate === dateStr(y) ? (state.streak || 0) + 1 : 1;
        state.lastDate = t;
      }
      state.todayCount = (state.todayCount || 0) + 1;

      saveState();
      index++;
      render();
    });
  });

  if (practiceBtn) {
    practiceBtn.addEventListener('click', function () { startSession(true); });
  }

  startSession(false);

  /* ------------------------------------------------------------------
     听辨练习
     ------------------------------------------------------------------ */
  var earPlay = $('earPlay');
  var earOptions = $('earOptions');
  var earScoreEl = $('earScore');
  var earFeedback = $('earFeedback');
  var ear = { answer: null, chord: null, answered: false, score: 0, total: 0 };
  var ROOTS = ['C', 'D', 'Eb', 'F', 'G', 'A'];
  var QUALITIES = ['maj', 'min', 'dim', 'aug', 'dom7', 'maj7'];

  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  if (earPlay) {
    earPlay.addEventListener('click', function () {
      if (!HT) return;
      var root = pick(ROOTS);
      var quality = pick(QUALITIES);
      ear.answer = quality;
      ear.chord = HT.buildChord(root, quality, 3);
      ear.answered = false;
      if (earOptions) {
        earOptions.querySelectorAll('button').forEach(function (b) {
          b.classList.remove('is-correct', 'is-wrong');
        });
      }
      if (earFeedback) earFeedback.textContent = '和弦已播放，请选择性质。';
      HT.unlock();
      HT.playChord(root + ':' + quality + '@3', { mode: 'block', duration: 2.1 });
      earPlay.textContent = '再听一次';
      window.setTimeout(function () { earPlay.textContent = '播放和弦'; }, 1500);
    });
  }

  if (earOptions) {
    earOptions.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-q]');
      if (!btn || !ear.answer || ear.answered) return;
      ear.answered = true;
      ear.total++;
      var right = btn.getAttribute('data-q') === ear.answer;
      if (right) {
        ear.score++;
        btn.classList.add('is-correct');
        if (earFeedback) earFeedback.textContent = '正确：' + ear.chord.symbol + '，' + ear.chord.qualityLabel + '。';
      } else {
        btn.classList.add('is-wrong');
        var correct = earOptions.querySelector('button[data-q="' + ear.answer + '"]');
        if (correct) correct.classList.add('is-correct');
        if (earFeedback) earFeedback.textContent = '这次是 ' + ear.chord.symbol + '，' + ear.chord.qualityLabel + '。';
      }
      if (earScoreEl) earScoreEl.textContent = ear.score + ' / ' + ear.total;
    });
  }

})();
