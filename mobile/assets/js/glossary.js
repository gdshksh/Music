/* ==========================================================================
   和声笔记 · 正文术语速查
   自动为正文中的乐理名词加上可点击标记，点击弹出释义
   ========================================================================== */

(function () {
  'use strict';

  var DICT = {
    '泛音': { en: 'Overtone', def: '一个音振动时附带产生的高于基音的频率成分，按整数倍排列，是音色与明亮度的来源。' },
    '基音': { en: 'Fundamental', def: '一条弦或空气柱整体振动发出的最低频率，决定我们听到的音高。' },
    '十二平均律': { en: 'Equal Temperament', def: '把一个八度均分为十二个半音、相邻频率比固定的调音制度，让任意调都能自由转调。' },
    '等音': { en: 'Enharmonic', def: '音高相同但写法与功能不同的两个音，例如 C♯ 与 D♭。' },
    '音程': { en: 'Interval', def: '两个音之间的距离，用度数与半音数共同描述；和弦的性质几乎都由三度、五度、七度决定。' },
    '大三度': { en: 'Major Third', def: '包含四个半音的三度，是大三和弦与明亮听感的来源。' },
    '小三度': { en: 'Minor Third', def: '包含三个半音的三度，是小三和弦与忧郁听感的来源。' },
    '纯五度': { en: 'Perfect Fifth', def: '包含七个半音的五度，是最协和、最稳定的音程之一，支撑和弦的框架。' },
    '增四度': { en: 'Augmented Fourth', def: '包含六个半音的四度，听感紧张而悬浮，是利底亚调式的标志音程。' },
    '减五度': { en: 'Diminished Fifth', def: '包含六个半音的五度，减三和弦与洛克里亚调式的核心张力。' },
    '大七度': { en: 'Major Seventh', def: '包含十一个半音的七度，大七和弦柔光与都市感的来源。' },
    '小七度': { en: 'Minor Seventh', def: '包含十个半音的七度，属七与小七和弦的推动力。' },
    '三和弦': { en: 'Triad', def: '由根音、三音、五音叠成的三个音的和弦，是最基本的和声单位。' },
    '七和弦': { en: 'Seventh Chord', def: '在三和弦上再叠一个七度音，共四个音，比三和弦多一层张力与色彩。' },
    '大三和弦': { en: 'Major Triad', def: '根音 + 大三度 + 纯五度，听感明亮、开阔、稳定。' },
    '小三和弦': { en: 'Minor Triad', def: '根音 + 小三度 + 纯五度，听感柔和、内敛、偏暗。' },
    '减三和弦': { en: 'Diminished Triad', def: '根音 + 小三度 + 减五度，两个小三度叠起，听感紧张不稳定。' },
    '增三和弦': { en: 'Augmented Triad', def: '根音 + 大三度 + 增五度，两个大三度叠起，听感膨胀、悬浮。' },
    '属七和弦': { en: 'Dominant Seventh', def: '大三和弦 + 小七度，兼具明亮与张力，强烈指向主和弦。' },
    '大七和弦': { en: 'Major Seventh Chord', def: '大三和弦 + 大七度，听感温暖、慵懒，常见于流行与爵士。' },
    '小七和弦': { en: 'Minor Seventh Chord', def: '小三和弦 + 小七度，听感圆润、沉静，是抒情与爵士的常用颜色。' },
    '减七和弦': { en: 'Diminished Seventh', def: '减三和弦 + 减七度，四个音等距叠置，张力极强，常用于戏剧性转折。' },
    '半减七和弦': { en: 'Half-Diminished Seventh', def: '减三和弦 + 小七度，比减七和弦稍缓和，是爵士里的忧郁色彩。' },
    '挂留和弦': { en: 'Suspended Chord', def: '用二度或四度替换三度，暂时悬置大小调色彩，形成开放、待解决的感觉。' },
    '转位': { en: 'Inversion', def: '把和弦的低音换成三音、五音或七音，改变音响重心，但不改变和弦性质。' },
    '斜杠和弦': { en: 'Slash Chord', def: '用「和弦 / 低音」标明非根音低音的和弦写法，例如 C/E。' },
    '根音': { en: 'Root', def: '和弦命名的基准音，其他音都按与它的音程关系来定义。' },
    '三音': { en: 'Third', def: '决定和弦大小调性质的关键音：大三度明亮，小三度柔和。' },
    '五音': { en: 'Fifth', def: '支撑和弦框架的音；减五度会让和弦变得不稳定。' },
    '七音': { en: 'Seventh', def: '七和弦最上方的音，决定张力大小与解决方向。' },
    '调式': { en: 'Mode', def: '以某一音为中心组织起来的一组音，重点在音与主音的相对关系，而不只是用了哪些音。' },
    '音级': { en: 'Scale Degree', def: '音阶中的每一个位置，通常用罗马数字或阿拉伯数字标记。级数让同一套和声规律可以搬到任何调。' },
    '级数': { en: 'Degree Number', def: '用来表示一个音或和弦在调内位置的编号，例如 Ⅴ 级、Ⅱ 级。' },
    '主和弦': { en: 'Tonic Chord', def: '建立在主音上的和弦，是调内最稳定、最像「家」的和弦。' },
    '主音': { en: 'Tonic', def: '调或调式的中心与归宿，最稳定的音级；其他音级都以它为基准命名。' },
    '上主音': { en: 'Supertonic', def: '主音上方大二度的第二级。它紧挨主音却不稳定，常作为属和弦前的准备。' },
    '中音': { en: 'Mediant', def: '夹在主音与属音之间的第三级。它与主音构成大三度还是小三度，决定大调或小调的色彩。' },
    '下属音': { en: 'Subdominant', def: '主音上方纯四度、也是属音下方五度的第四级。功能上负责展开与离开主，常接属音。' },
    '属音': { en: 'Dominant', def: '主音上方纯五度的第五级，最有力的推动者；它的三音往往就是导音，所以最想回到主音。' },
    '下中音': { en: 'Submediant', def: '主音下方小三度（相当于上方大六度）的第六级。听感柔和，常代替主音承担稳定功能。' },
    '导音': { en: 'Leading Tone', def: '主音下方小二度的第七级，像被牵引着一样解决到主音。自然小调的第七级距离主音较远，不算导音。' },
    '调内和弦': { en: 'Diatonic Chord', def: '只用调内音叠成的和弦，不需要任何临时升降记号。' },
    '顺阶和弦': { en: 'Diatonic Chord', def: '沿音阶逐级向上叠三度得到的和弦，每个调都有固定的七个。' },
    '主功能': { en: 'Tonic Function', def: '稳定、归属的功能组，通常包括 Ⅰ、Ⅵ、Ⅲ，负责让音乐「回家」。' },
    '下属功能': { en: 'Subdominant Function', def: '展开、离开的功能组，通常包括 Ⅳ、Ⅱ，负责把音乐推离主。' },
    '属功能': { en: 'Dominant Function', def: '制造紧张并指向主的功能组，通常包括 Ⅴ、Ⅶ，负责把音乐推回家。' },
    '终止式': { en: 'Cadence', def: '乐句结尾的和弦公式，决定停顿的完满程度，如 Ⅴ–Ⅰ 的完满终止。' },
    '副属和弦': { en: 'Secondary Dominant', def: '临时属于某个调内和弦的属和弦，用来强化目标，但不改变原调。' },
    '借用和弦': { en: 'Borrowed Chord', def: '从同主音小调或平行调借来的和弦，制造突然的色彩变化。' },
    '调式交替': { en: 'Modal Mixture', def: '在同主音的大小调之间互换和弦的手法，是借用和弦的理论来源。' },
    '声部进行': { en: 'Voice Leading', def: '各声部从一个和弦走到下一个和弦的方式，追求平稳、独立与可唱。' },
    '平行五度': { en: 'Parallel Fifths', def: '两个声部同时以纯五度平行移动，传统和声视为禁忌，因为会削弱声部独立性。' },
    '平行八度': { en: 'Parallel Octaves', def: '两个声部同时以八度平行移动，同样会让两个声部听起来合并成一个。' },
    '转调': { en: 'Modulation', def: '调中心迁移到新调，通常由共同和弦或新调属和弦完成，与临时副属不同。' },
    '共同和弦': { en: 'Pivot Chord', def: '同时属于旧调与新调的和弦，是平滑转调的枢纽。' },
    '大调': { en: 'Major Scale', def: '按「全全半全全全半」排列的七声音阶，第三级为大三度，听感明亮稳定。' },
    '自然小调': { en: 'Natural Minor', def: '与大调共享同一组音、从大调第六级开始的小调，♭3、♭6、♭7。' },
    '和声小调': { en: 'Harmonic Minor', def: '自然小调升高第七级，形成导音与 V 级大三和弦，同时带来增二度。' },
    '旋律小调': { en: 'Melodic Minor', def: '上行升高第六、第七级以靠近主音，下行又还原为自然小调的小调变体。' },
    '多利亚': { en: 'Dorian', def: '小调色彩但第六级为大六度的教会调式，常用 i–IV，听感温暖。' },
    '弗里几亚': { en: 'Phrygian', def: '主音上方为小二度的教会调式，♭2 带来西班牙与幽暗色彩。' },
    '利底亚': { en: 'Lydian', def: '大调升高第四级的教会调式，♯4 制造悬浮、明亮的听感。' },
    '混合利底亚': { en: 'Mixolydian', def: '大调降低第七级的教会调式，♭7 带来蓝调与摇滚味道。' },
    '爱奥利亚': { en: 'Aeolian', def: '与自然小调完全相同的教会调式，♭3、♭6、♭7。' },
    '洛克里亚': { en: 'Locrian', def: '主和弦为减三和弦、第五级为减五度的教会调式，稳定性最弱。' },
    '伊奥尼亚': { en: 'Ionian', def: '与大调完全相同的教会调式，第三、第七级为大音级。' },
    '教会调式': { en: 'Church Modes', def: '中世纪沿用的一组七声调式，包括伊奥尼亚、多利亚、弗里几亚、利底亚、混合利底亚、爱奥利亚与洛克里亚。' },
    '特征音': { en: 'Characteristic Note', def: '区分调式色彩的关键音级，例如多利亚的大六度、弗里几亚的 ♭2。' },
    '增二度': { en: 'Augmented Second', def: '写作二度、实际含三个半音的音程，如和声小调的 ♭6–♮7。' },
    '关系大小调': { en: 'Relative Keys', def: '共享同一组音、主音不同的一对大调与小调，如 C 大调与 A 自然小调。' },
    '关系小调': { en: 'Relative Minor', def: '与大调共享音、从大调第六级开始的小调。' },
    '关系调式': { en: 'Relative Modes', def: '共享同一组音、主音不同的调式，如 C 大调与 D 多利亚。' },
    '五度圈': { en: 'Circle of Fifths', def: '按纯五度关系排列各调的圆圈，用来观察调号、近关系调与转调方向。' },
    '和声节奏': { en: 'Harmonic Rhythm', def: '和弦更替的速度与拍点位置，是判断风格的重要线索。' },
    '织体': { en: 'Texture', def: '和弦的呈现方式，如柱式、分解、琶音或持续音层。' }
  };

  var TERMS = Object.keys(DICT).sort(function (a, b) { return b.length - a.length; });
  var pop = null;
  var activeTerm = null;

  function buildPopover() {
    pop = document.createElement('div');
    pop.className = 'term-pop';
    pop.setAttribute('role', 'dialog');
    pop.setAttribute('aria-label', '术语释义');
    pop.innerHTML =
      '<button class="term-pop__close" type="button" aria-label="关闭释义">×</button>' +
      '<div class="term-pop__head"><span class="term-pop__term"></span><span class="term-pop__en"></span></div>' +
      '<p class="term-pop__def"></p>';
    document.body.appendChild(pop);
    pop.querySelector('.term-pop__close').addEventListener('click', hidePopover);
  }

  function positionPopover(termEl) {
    var rect = termEl.getBoundingClientRect();
    pop.style.visibility = 'hidden';
    pop.classList.add('is-show');
    var w = pop.offsetWidth;
    var h = pop.offsetHeight;
    var left = rect.left + rect.width / 2 - w / 2;
    left = Math.max(12, Math.min(left, window.innerWidth - w - 12));
    var top = rect.bottom + 9;
    if (top + h > window.innerHeight - 12) {
      top = Math.max(12, rect.top - h - 9);
    }
    pop.style.left = Math.round(left) + 'px';
    pop.style.top = Math.round(top) + 'px';
    pop.style.visibility = '';
  }

  function showPopover(termEl) {
    var key = termEl.getAttribute('data-term');
    var data = DICT[key];
    if (!data) return;
    if (!pop) buildPopover();
    pop.querySelector('.term-pop__term').textContent = key;
    pop.querySelector('.term-pop__en').textContent = data.en;
    pop.querySelector('.term-pop__def').textContent = data.def;
    if (activeTerm && activeTerm !== termEl) activeTerm.setAttribute('aria-expanded', 'false');
    activeTerm = termEl;
    termEl.setAttribute('aria-expanded', 'true');
    positionPopover(termEl);
  }

  function hidePopover() {
    if (!pop) return;
    pop.classList.remove('is-show');
    if (activeTerm) activeTerm.setAttribute('aria-expanded', 'false');
    activeTerm = null;
  }

  function wrapFirst(container, term) {
    var walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        var p = node.parentNode;
        while (p && p !== container) {
          var tag = p.nodeName;
          if (tag === 'A' || tag === 'BUTTON' || tag === 'SCRIPT' || tag === 'STYLE' || tag === 'CODE' ||
              (p.classList && p.classList.contains('term'))) {
            return NodeFilter.FILTER_REJECT;
          }
          p = p.parentNode;
        }
        return node.nodeValue && node.nodeValue.indexOf(term) > -1
          ? NodeFilter.FILTER_ACCEPT
          : NodeFilter.FILTER_REJECT;
      }
    });
    var node = walker.nextNode();
    if (!node) return false;
    var idx = node.nodeValue.indexOf(term);
    if (idx < 0) return false;

    var before = node.nodeValue.slice(0, idx);
    var after = node.nodeValue.slice(idx + term.length);
    var span = document.createElement('span');
    span.className = 'term';
    span.setAttribute('role', 'button');
    span.setAttribute('tabindex', '0');
    span.setAttribute('data-term', term);
    span.setAttribute('aria-expanded', 'false');
    span.setAttribute('title', term + ' · 点击查看释义');
    span.textContent = term;

    var frag = document.createDocumentFragment();
    if (before) frag.appendChild(document.createTextNode(before));
    frag.appendChild(span);
    if (after) frag.appendChild(document.createTextNode(after));
    node.parentNode.replaceChild(frag, node);
    return true;
  }

  function decorate() {
    var sections = document.querySelectorAll('.chapter, .chapter-masthead');
    sections.forEach(function (section) {
      var used = {};
      var containers = section.querySelectorAll(
        '.prose p, .prose li, .chapter__lead, .chapter-masthead__lead, .case__reasoning p, .table-wrap .spec td'
      );
      containers.forEach(function (container) {
        TERMS.forEach(function (term) {
          if (used[term]) return;
          if (container.textContent.indexOf(term) < 0) return;
          if (wrapFirst(container, term)) used[term] = true;
        });
      });
    });
  }

  document.addEventListener('click', function (e) {
    var termEl = e.target.closest('.term');
    if (termEl) {
      e.preventDefault();
      if (activeTerm === termEl && pop && pop.classList.contains('is-show')) {
        hidePopover();
      } else {
        showPopover(termEl);
      }
      return;
    }
    if (pop && !e.target.closest('.term-pop')) hidePopover();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      hidePopover();
      return;
    }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('term')) {
      e.preventDefault();
      showPopover(e.target);
    }
  });

  window.addEventListener('scroll', hidePopover, { passive: true });
  window.addEventListener('resize', hidePopover);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', decorate);
  } else {
    decorate();
  }

})();
