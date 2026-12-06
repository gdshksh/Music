/* ==========================================================================
   第三章 · 声部进行 —— 交互脚本
   三条原则试听、转位听辨、连接对照台
   ========================================================================== */

(function () {
  'use strict';
  var HT = window.HT;
  if (!HT) return;

  function $(id) { return document.getElementById(id); }

  function playPair(a, b, opts) {
    opts = opts || {};
    HT.unlock();
    HT.playMidis(a, { duration: 1.15, velocity: 0.9 });
    HT.playMidis(b, { duration: 1.9, delay: 1.0, velocity: 0.9 });
  }

  /* ------------------------------------------------------------------
     三条原则 / 正例反例
     ------------------------------------------------------------------ */
  var DEMOS = {
    'bad-parallel': {
      notes: [[48, 55, 60, 64], [55, 62, 67, 71]],
      text: '反例：四个声部同时向上跳，男低音与男高音形成平行五度，男低音与女高音形成平行八度。'
    },
    'good-smooth': {
      notes: [[60, 64, 67, 72], [59, 62, 67, 71]],
      text: '正例：G 保持不动，其余声部只走一到二度，外声部反向，音响连贯。'
    },
    'common': {
      notes: [[60, 64, 67, 72], [57, 60, 64, 69]],
      text: 'C → Am：共同音 C 与 E 留在原处，只有 G 上行一步到 A。'
    },
    'step': {
      notes: [[60, 64, 67, 72], [60, 65, 69, 72]],
      text: 'C → F：共同音 C 保持，E → F、G → A 都是级进，低音 C → F。'
    },
    'contrary': {
      notes: [[55, 72], [60, 67]],
      text: '外声部反向：男低音 G → C 上行，女高音 C → G 下行，两条外线朝相反方向展开。'
    }
  };
  var demoFeedback = $('demoFeedback');

  document.querySelectorAll('[data-demo]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var key = btn.getAttribute('data-demo');
      var demo = DEMOS[key];
      if (!demo) return;
      playPair(demo.notes[0], demo.notes[1]);
      if (demoFeedback) demoFeedback.textContent = demo.text;
      btn.classList.add('is-playing');
      window.setTimeout(function () { btn.classList.remove('is-playing'); }, 1900);
    });
  });

  /* ------------------------------------------------------------------
     实验 02 · 转位听辨
     ------------------------------------------------------------------ */
  var invPlay = $('invPlay');
  var invOptions = $('invOptions');
  var invScoreEl = $('invScore');
  var invFeedback = $('invFeedback');
  var invState = { answer: null, answered: false, score: 0, total: 0 };

  if (invPlay) {
    invPlay.addEventListener('click', function () {
      var inv = Math.floor(Math.random() * 3);
      invState.answer = inv;
      invState.answered = false;
      if (invOptions) {
        invOptions.querySelectorAll('button').forEach(function (b) {
          b.classList.remove('is-correct', 'is-wrong');
        });
      }
      if (invFeedback) invFeedback.textContent = '听最低音：它是 C、E 还是 G？';
      HT.unlock();
      var data = HT.invert('C:maj', inv);
      HT.playMidis(data.notes.map(function (n) { return n.midi; }), { mode: 'block', duration: 2 });
      invPlay.textContent = '再听一次';
      window.setTimeout(function () { invPlay.textContent = '播放和弦'; }, 1500);
    });
  }

  if (invOptions) {
    invOptions.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-inv]');
      if (!btn || invState.answer === null || invState.answered) return;
      invState.answered = true;
      invState.total++;
      var chosen = parseInt(btn.getAttribute('data-inv'), 10);
      var names = ['原位（C 在低音）', '第一转位（E 在低音）', '第二转位（G 在低音）'];
      if (chosen === invState.answer) {
        invState.score++;
        btn.classList.add('is-correct');
        if (invFeedback) invFeedback.textContent = '答对了：' + names[chosen] + '。';
      } else {
        btn.classList.add('is-wrong');
        var right = invOptions.querySelector('button[data-inv="' + invState.answer + '"]');
        if (right) right.classList.add('is-correct');
        if (invFeedback) invFeedback.textContent = '这次是' + names[invState.answer] + '。';
      }
      if (invScoreEl) invScoreEl.textContent = invState.score + ' / ' + invState.total;
    });
  }

  /* ------------------------------------------------------------------
     实验 03 · 连接对照台
     ------------------------------------------------------------------ */
  var PAIRS = {
    'I-V': {
      good: [[60, 64, 67, 72], [55, 62, 67, 71]],
      bad: [[48, 55, 60, 64], [55, 62, 67, 71]],
      goodText: '平稳：低音 C → G，G 与 C 分别保持或级进，没有平行五八度。',
      badText: '生硬：所有声部同向移动，男低音与内声部形成平行五度与平行八度。'
    },
    'I-IV': {
      good: [[60, 64, 67, 72], [60, 65, 69, 72]],
      bad: [[48, 55, 60, 64], [53, 60, 65, 69]],
      goodText: '平稳：C 保持，E → F、G → A 级进，低音 C → F。',
      badText: '生硬：整体上移纯四度，男低音与男高音保持平行五度。'
    },
    'V-I': {
      good: [[55, 59, 62, 67], [48, 60, 64, 67]],
      bad: [[55, 62, 67, 71], [48, 55, 60, 64]],
      goodText: '平稳：导音 B → C，D → E，G 保持，低音 G → C。',
      badText: '生硬：低音与内声部同向，纯五度平行移动，导音也未按倾向解决。'
    }
  };

  var vlPair = $('vlPair');
  var vlGood = $('vlGood');
  var vlBad = $('vlBad');
  var vlFeedback = $('vlFeedback');

  function currentPair() {
    return PAIRS[vlPair ? vlPair.value : 'I-V'] || PAIRS['I-V'];
  }

  if (vlPair) {
    vlPair.addEventListener('change', function () {
      if (vlFeedback) vlFeedback.textContent = '建议先听「生硬连接」，再听「平稳连接」。';
    });
  }
  if (vlGood) {
    vlGood.addEventListener('click', function () {
      var p = currentPair();
      playPair(p.good[0], p.good[1]);
      if (vlFeedback) vlFeedback.textContent = p.goodText;
      vlGood.classList.add('is-playing');
      window.setTimeout(function () { vlGood.classList.remove('is-playing'); }, 1900);
    });
  }
  if (vlBad) {
    vlBad.addEventListener('click', function () {
      var p = currentPair();
      playPair(p.bad[0], p.bad[1]);
      if (vlFeedback) vlFeedback.textContent = p.badText;
      vlBad.classList.add('is-playing');
      window.setTimeout(function () { vlBad.classList.remove('is-playing'); }, 1900);
    });
  }

})();
