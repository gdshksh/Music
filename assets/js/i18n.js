/* ==========================================================================
   和声笔记 · Harmony Notes — 中英双语 i18n
   方案：data-i18n="key" 属性 + 字典替换
   仅覆盖 UI 元素：导航 / 抽屉 / tabbar / masthead / 按钮 / 统计 / 页脚
   章节正文段落（p、h2 等大段文本）不在此字典内。
   ========================================================================== */

(function () {
  'use strict';

  // =========================================================================
  // 字典 —— 所有 key 必须与 HTML 中 data-i18n="key" 一一对应
  // =========================================================================
  var dict = {

    // ======================== 通用 ========================
    zh: {
      'skip.main': '跳到正文',
      'aria.open.nav': '打开目录',
      'aria.close.nav': '关闭目录',
      'aria.open.drawer': '打开章节导航',
      'aria.brand.home': '和声笔记课程主页',

      // ======================== 首页 title / meta ========================
      'page.title.home': '和声笔记 · 从基础和弦到转调进阶 | 课程主页',
      'page.title.review': '练习中心 · 900+ 和声练习题 | 和声笔记',
      'page.title.lab': '交互实验中心 | 和声笔记',
      'page.title.ch01basic': '基本和弦 · Chapter 01 | 和声笔记',
      'page.title.ch01chords': '和弦篇 · Chapter 01-2 | 和声笔记',
      'page.title.ch02funcs': '功能体系 · Chapter 02 | 和声笔记',
      'page.title.ch03vl': '声部写作 · Chapter 03 | 和声笔记',
      'page.title.ch04harm': '配和声方法论 · Chapter 04 | 和声笔记',
      'page.title.ch04prog': '进行篇 · Chapter 04-2 | 和声笔记',
      'page.title.ch05sd': '离调与半音体系 · Chapter 05 | 和声笔记',
      'page.title.ch05modes': '调式篇 · Chapter 05-2 | 和声笔记',
      'page.title.ch06alt': '变和弦 · Chapter 06 | 和声笔记',
      'page.title.ch07mb': '调式与借用 · Chapter 07 | 和声笔记',
      'page.title.ch08nct': '和弦外音 · Chapter 08 | 和声笔记',
      'page.title.ch09mod': '转调进阶 · Chapter 09 | 和声笔记',

      // ======================== home-nav 品牌 ========================
      'nav.brand.cn': '和声笔记',
      'nav.brand.en': 'Harmony Notes',
      'nav.map': '课程地图',

      // ======================== home-nav CTA ========================
      'nav.cta.start': '开始学习',
      'nav.cta.lab': '做实验',
      'nav.cta.review': '去做题',

      // ======================== 底部 Tabbar ========================
      'tab.home': '首页',
      'tab.course': '课程',
      'tab.lab': '交互',
      'tab.review': '练习',

      // ======================== Drawer 抽屉 ========================
      'drawer.head.title': '和声笔记',
      'drawer.head.sub': '九章主线 · 全程可听',
      'drawer.home': '课程主页',
      'drawer.ch01': '基本和弦',
      'drawer.ch02': '功能体系',
      'drawer.ch03': '声部写作',
      'drawer.ch04': '配和声方法论',
      'drawer.ch05': '离调与半音体系',
      'drawer.ch06': '变和弦',
      'drawer.ch07': '调式与借用',
      'drawer.ch08': '和弦外音',
      'drawer.ch09': '转调进阶',
      'drawer.lab': '交互实验',
      'drawer.review': '练习中心',

      // ======================== 章节页 rail 侧边栏品牌 ========================
      'rail.ch01.kicker': 'Harmony · Chapter 01',
      'rail.ch01.name.em': '基本和弦',
      'rail.ch01.meta': '7 节 · 约 22 分钟 · 全程可听',
      'rail.ch02.kicker': 'Harmony · Chapter 02',
      'rail.ch02.name.em': '功能体系',
      'rail.ch02.meta': '12 节 · 全程可听',
      'rail.ch03.kicker': 'Harmony · Chapter 03',
      'rail.ch03.name.em': '声部写作',
      'rail.ch03.meta': '12 节 · 全程可听',
      'rail.ch04.kicker': 'Harmony · Chapter 04',
      'rail.ch04.name.em': '配和声方法论',
      'rail.ch04.meta': '12 节 · 全程可听',
      'rail.ch05.kicker': 'Harmony · Chapter 05',
      'rail.ch05.name.em': '离调与半音体系',
      'rail.ch05.meta': '12 节 · 全程可听',
      'rail.ch06.kicker': 'Harmony · Chapter 06',
      'rail.ch06.name.em': '变和弦',
      'rail.ch06.meta': '12 节 · 全程可听',
      'rail.ch07.kicker': 'Harmony · Chapter 07',
      'rail.ch07.name.em': '调式与借用',
      'rail.ch07.meta': '12 节 · 全程可听',
      'rail.ch08.kicker': 'Harmony · Chapter 08',
      'rail.ch08.name.em': '和弦外音',
      'rail.ch08.meta': '12 节 · 全程可听',
      'rail.ch09.kicker': 'Harmony · Chapter 09',
      'rail.ch09.name.em': '转调进阶',
      'rail.ch09.meta': '6 节 · 约 26 分钟 · 全程可听',
      'rail.ch01chords.kicker': 'Harmony · Chapter 01-2',
      'rail.ch01chords.name.em': '和弦篇',
      'rail.ch04prog.kicker': 'Harmony · Chapter 04-2',
      'rail.ch04prog.name.em': '进行篇',
      'rail.ch05modes.kicker': 'Harmony · Chapter 05-2',
      'rail.ch05modes.name.em': '调式篇',

      // rail 返回链接 title
      'rail.back.title': '返回课程主页',

      // rail 笔记
      'rail.note01': '「和声是把同时发声的音，组织成有方向的时间。」',
      'rail.note01sub': '—— 本章所有和弦均由浏览器实时合成，无需联网',
      'rail.note09': '「转调是和声的终极魔法：同一个音，换个名字就是另一个调。」',
      'rail.note09sub': '—— 减七等音重解 = 万能枢纽',

      // ======================== 返回链接 ========================
      'back.home': '← 返回课程主页',

      // ======================== 章节 Masthead ========================
      'mast.ch01.kicker': 'Chapter 01 · Basic Chords',
      'mast.ch01.title': '基本和弦',
      'mast.ch01chords.kicker': 'Chapter 01-2 · Chord Types',
      'mast.ch01chords.title': '和弦篇',
      'mast.ch02.kicker': 'Chapter 02 · Functional Harmony',
      'mast.ch02.title': '功能体系',
      'mast.ch03.kicker': 'Chapter 03 · Voice Leading',
      'mast.ch03.title': '声部写作',
      'mast.ch04.kicker': 'Chapter 04 · Harmonization',
      'mast.ch04.title': '配和声方法论',
      'mast.ch04prog.kicker': 'Chapter 04-2 · Progressions',
      'mast.ch04prog.title': '进行篇',
      'mast.ch05.kicker': 'Chapter 05 · Secondary Dominants & Chromaticism',
      'mast.ch05.title': '离调与半音体系',
      'mast.ch05modes.kicker': 'Chapter 05-2 · Modes',
      'mast.ch05modes.title': '调式篇',
      'mast.ch06.kicker': 'Chapter 06 · Altered Chords',
      'mast.ch06.title': '变和弦',
      'mast.ch07.kicker': 'Chapter 07 · Modes & Borrowing',
      'mast.ch07.title': '调式与借用',
      'mast.ch08.kicker': 'Chapter 08 · Non-Chord Tones',
      'mast.ch08.title': '和弦外音',
      'mast.ch09.kicker': 'Chapter 09 · Advanced Modulation',
      'mast.ch09.title': '转调进阶',

      // ======================== 首页 Hero ========================
      'hero.eyebrow': 'Harmony Notes · 可以听的和声学',
      'hero.title.line1': '听见和弦',
      'hero.title.em': '逻辑',
      'hero.title.line2': '的',
      'hero.lead': '一个音是颜色，两个音是关系，三个音才开始讲故事。从最基础的三和弦出发，把「为什么这样连接好听」拆成可以听见、可以验证的规则；再用九章完整线索，走到半音体系与转调进阶。',
      'hero.cta.primary': '从第一个和弦开始',
      'hero.cta.ghost': '进入交互实验室',
      'hero.stat.chapters.label': '完整和声体系',
      'hero.stat.chords.label': '可点击和弦',
      'hero.stat.labs.label': '交互组件',
      'hero.scroll': '向下探索',

      // hero 试听卡片
      'hero.card.a.idx': 'Tonic · 主和弦',
      'hero.card.a.cap': '明亮、温暖，像推开一扇窗',
      'hero.card.play': '点击试听',
      'hero.card.b.idx': 'Submediant · 下中音',
      'hero.card.b.cap': '柔和、内敛，是主和弦的影子',
      'hero.card.c.idx': 'Dominant · 属和弦',
      'hero.card.c.cap': '紧张、向前，非要回到 C 不可',

      // ======================== 首页 课程地图 ========================
      'map.eyebrow': 'Course Map · 课程地图',
      'map.title': '从三个音，走到一整首歌',
      'map.ch01.status': 'Ch01 · 基本和弦',
      'map.ch01.title': '基本和弦',
      'map.ch01.foot': '进入这一章 →',
      'map.ch02.status': 'Ch02 · 功能体系',
      'map.ch02.title': '功能体系',
      'map.ch02.foot': '进入这一章 →',
      'map.ch03.status': 'Ch03 · 声部写作',
      'map.ch03.title': '声部写作',
      'map.ch03.foot': '进入这一章 →',
      'map.ch04.status': 'Ch04 · 配和声方法论',
      'map.ch04.title': '配和声方法论',
      'map.ch04.foot': '进入这一章 →',
      'map.ch05.status': 'Ch05 · 离调与半音体系',
      'map.ch05.title': '离调与半音体系',
      'map.ch05.foot': '进入这一章 →',
      'map.ch06.status': 'Ch06 · 变和弦',
      'map.ch06.title': '变和弦',
      'map.ch06.foot': '进入这一章 →',
      'map.ch07.status': 'Ch07 · 调式与借用',
      'map.ch07.title': '调式与借用',
      'map.ch07.foot': '进入这一章 →',
      'map.ch08.status': 'Ch08 · 和弦外音',
      'map.ch08.title': '和弦外音',
      'map.ch08.foot': '进入这一章 →',
      'map.ch09.status': 'Ch09 · 转调进阶',
      'map.ch09.title': '转调进阶',
      'map.ch09.foot': '进入这一章 →',

      // ======================== 首页 CTA ========================
      'cta.kicker': 'Start Anywhere',
      'cta.title': '选一个方向，开始探索。',
      'cta.lab': '🎧 进入交互实验中心',
      'cta.review': '📝 打开练习中心',

      // ======================== 页脚 ========================
      'footer.brand': '和声笔记 · Harmony Notes',
      'footer.home.desc': '一份可以边读边听的完整和声学笔记，九章主线配交互实验、自测与练习中心。',
      'footer.lab.desc': '交互实验中心 · 8 个可操作实验',
      'footer.review.desc': '练习中心 · 900+ 道练习题　|　分 9 章，每题自动批改',
      'footer.home.meta': '返回课程主页',

      // ======================== Lab 交互实验中心 ========================
      'lab.eyebrow': 'Interactive Laboratory',
      'lab.title': '交互实验中心',
      'lab.ch0.kicker': 'Interval Ear Trainer',
      'lab.ch0.title': '音程听辨器',
      'lab.ch0.head.h3': '实验 01 · 音程听辨器',
      'lab.ch0.head.p': '按钮组 + 随机播放 + 选答案 + 计分',
      'lab.ch0.tag': 'Interactive · 听力',
      'lab.ch0.btn': '▶ 随机播放音程',
      'lab.ch0.score': '得分：0 / 0',

      'lab.ch1.kicker': 'Chord Builder',
      'lab.ch1.title': '和弦构造器',
      'lab.ch1.head.h3': '实验 02 · 和弦构造器',
      'lab.ch1.head.p': '钢琴点击 + 和弦显示 + 整和弦 / 分解试听',
      'lab.ch1.tag': 'Interactive · 构造',
      'lab.ch1.root': '根音',
      'lab.ch1.block': '整和弦',
      'lab.ch1.arp': '分解和弦',

      'lab.ch2.kicker': 'SATB Writer',
      'lab.ch2.title': '四部和声写作器',
      'lab.ch2.head.h3': '实验 02 · 四部和声写作器',
      'lab.ch2.head.p': '输入 SATB → 自动检查禁则 → 建议修正',
      'lab.ch2.tag': 'Interactive · 检查',
      'lab.ch2.btn': '▶ 播放四部和声',
      'lab.ch2.score': '检查 0 / 0 个规则',
      'lab.ch2.hint': '输入 SATB 四个声部的音名，点击检查。',

      'lab.ch3.kicker': 'Secondary Dominant Builder',
      'lab.ch3.title': '副属和弦构建器',
      'lab.ch3.head.h3': '实验 03 · 副属和弦构建器',
      'lab.ch3.head.p': '选临时主 → 生成 V/xx → 听解决',
      'lab.ch3.tag': 'Interactive · 离调',
      'lab.ch3.label': '临时主',

      'lab.ch4.kicker': 'RN Analyzer',
      'lab.ch4.title': '罗马数字分析器',
      'lab.ch4.head.h3': '实验 05 · 罗马数字分析器',
      'lab.ch4.head.p': '输入和弦音 → 标记功能 → 罗马数字',
      'lab.ch4.tag': 'Interactive · 分析',
      'lab.ch4.key.label': '调性',
      'lab.ch4.chord.label': '和弦音',
      'lab.ch4.chord.ph': '例如 C-E-G',
      'lab.ch4.btn': '分析',
      'lab.ch4.result': '分析结果将显示在这里。',

      'lab.ch5.kicker': 'Function Circle',
      'lab.ch5.title': '和声功能圈可视化',
      'lab.ch5.head.h3': '实验 04 · 和声功能圈可视化',
      'lab.ch5.head.p': '拖拽功能节点 → 验证循环 → 听每个连接',
      'lab.ch5.tag': 'Visual · 功能',
      'lab.ch5.hint': 'T → S → D → T 是最稳定的循环。试试打断它？',

      'lab.ch6.kicker': 'Dim7 Reinterpretation',
      'lab.ch6.title': '减七等音重解演示器',
      'lab.ch6.head.h3': '实验 05 · 减七等音重解演示器',
      'lab.ch6.head.p': '动画展示 4 种根音重排 → 听各自解决',
      'lab.ch6.tag': 'Visual · 转调',
      'lab.ch6.btn1': '▶ 播放 Bdim7',
      'lab.ch6.btn2': '↻ 切换等音拼写',
      'lab.ch6.hint': '选择一种根音重排：Bdim7 / Ddim7 / Fdim7 / A♭dim7',

      'lab.ch7.kicker': 'Cadence Recognizer',
      'lab.ch7.title': '终止式识别器',
      'lab.ch7.head.h3': '实验 06 · 终止式识别器',
      'lab.ch7.head.p': '随机播放 → 选 PAC / IAC / HC / 变格',
      'lab.ch7.tag': 'Interactive · 听力',
      'lab.ch7.btn': '▶ 播放终止式',
      'lab.ch7.score': '得分：0 / 0',

      'lab.cta.kicker': 'Practice Makes Perfect',
      'lab.cta.title': '想检验一下？',
      'lab.cta.review': '📝 打开练习中心',

      // lab —— 所有"返回第 X 章"链接
      'lab.back.ch1.int': '← 回第一章「音程的度量」',
      'lab.back.ch1.triad': '← 回第一章「四种三和弦」',
      'lab.back.ch2.func': '← 回第二章',
      'lab.back.ch2.cadence': '← 回第二章「终止式」',
      'lab.back.ch3.satb': '← 回第三章「四部和声规范」',
      'lab.back.ch5.sec': '← 回第五章「副属和弦完整体系」',
      'lab.back.ch9.dim7': '← 回第九章「减七等音重解」',

      // ======================== Review 练习中心 ========================
      'review.kicker': 'Practice Center · 900+ Exercises',
      'review.title': '练习中心',
      'review.sub': '逐题训练 · 自动批改 · 错题本 · 收藏夹。从九章题库中按章节或随机抽取。',
      'review.cta': '做实验',

      // 统计标签
      'review.stat.total.label': '总题数',
      'review.stat.done.label': '已做',
      'review.stat.right.label': '做对',
      'review.stat.wrong.label': '做错',
      'review.stat.saved.label': '收藏',
      'review.clear': '清空错题本',

      // 模式 tab
      'review.tab.chapter': '📖 按章节',
      'review.tab.random': '🎲 随机练',
      'review.tab.wrong': '📕 错题本',
      'review.tab.saved': '⭐ 收藏',

      // 章节选择 tab
      'review.chap.all': '全部 900',
      'review.chap.01': 'Ch01 · 基本和弦',
      'review.chap.02': 'Ch02 · 功能体系',
      'review.chap.03': 'Ch03 · 声部写作',
      'review.chap.04': 'Ch04 · 配和声方法论',
      'review.chap.05': 'Ch05 · 离调与半音',
      'review.chap.06': 'Ch06 · 变和弦',
      'review.chap.07': 'Ch07 · 调式与借用',
      'review.chap.08': 'Ch08 · 和弦外音',
      'review.chap.09': 'Ch09 · 转调进阶',

      // 翻页栏按钮
      'review.btn.prev': '◀ 上一题',
      'review.btn.random': '🎲 随机',
      'review.btn.next': '下一题 ▶',

      // review 页脚 meta
      'review.footer.meta': '返回课程主页',

      // review 来源/入口卡片
      'review.src.chapter': '章节题库',
      'review.src.all': '全题库（1000 题：900 理论 + 100 听音）',
      'review.random': '随机抽题',
      'review.start': '开始练习',
      'review.mode.normal': '逐题模式',
      'review.tab.wrong': '错题本',
      'review.tab.saved': '收藏',
      'review.entry.theory.title': '章节练习',
      'review.entry.theory.desc': '9 章理论题库，按章节抽 20 题，答完有评价',
      'review.entry.theory.meta': '章 × 100 题',
      'review.entry.theory.aria': '进入章节练习',
      'review.entry.ear.title': '听音训练',
      'review.entry.ear.desc': '音程与和弦听辨，抽 20 题，最后评分鼓励',
      'review.entry.ear.meta': '/ 100 题',
      'review.entry.ear.aria': '进入听音训练',
      'review.entry.build.title': '构写练习',
      'review.entry.build.desc': '给定根音与性质，写出音名；含转位',
      'review.entry.build.meta': '/ 500 题',
      'review.entry.build.aria': '进入构写练习',

      // ======================== 语言切换 ========================
      'lang.switch': 'EN',
      'lang.switch.zh': '中文',

      // ======================== 通用按钮 ========================
      'btn.placeholder': '（交互组件占位，后续 JS 实现）',
    },

    // ========== English ==========
    en: {
      'skip.main': 'Skip to content',
      'aria.open.nav': 'Open menu',
      'aria.close.nav': 'Close menu',
      'aria.open.drawer': 'Open chapter navigation',
      'aria.brand.home': 'Harmony Notes home',

      'page.title.home': 'Harmony Notes · From Basic Chords to Advanced Modulation | Home',
      'page.title.review': 'Practice Center · 900+ Harmony Exercises | Harmony Notes',
      'page.title.lab': 'Interactive Laboratory | Harmony Notes',
      'page.title.ch01basic': 'Basic Chords · Chapter 01 | Harmony Notes',
      'page.title.ch01chords': 'Chord Types · Chapter 01-2 | Harmony Notes',
      'page.title.ch02funcs': 'Functional Harmony · Chapter 02 | Harmony Notes',
      'page.title.ch03vl': 'Voice Leading · Chapter 03 | Harmony Notes',
      'page.title.ch04harm': 'Harmonization · Chapter 04 | Harmony Notes',
      'page.title.ch04prog': 'Progressions · Chapter 04-2 | Harmony Notes',
      'page.title.ch05sd': 'Secondary Dominants & Chromaticism · Chapter 05 | Harmony Notes',
      'page.title.ch05modes': 'Modes · Chapter 05-2 | Harmony Notes',
      'page.title.ch06alt': 'Altered Chords · Chapter 06 | Harmony Notes',
      'page.title.ch07mb': 'Modes & Borrowing · Chapter 07 | Harmony Notes',
      'page.title.ch08nct': 'Non-Chord Tones · Chapter 08 | Harmony Notes',
      'page.title.ch09mod': 'Advanced Modulation · Chapter 09 | Harmony Notes',

      'nav.brand.cn': 'Harmony Notes',
      'nav.brand.en': 'Harmony Notes',
      'nav.map': 'Course Map',

      'nav.cta.start': 'Start learning',
      'nav.cta.lab': 'Open Lab',
      'nav.cta.review': 'Do Exercises',

      'tab.home': 'Home',
      'tab.course': 'Chapters',
      'tab.lab': 'Lab',
      'tab.review': 'Practice',

      'drawer.head.title': 'Harmony Notes',
      'drawer.head.sub': '9 chapters · click-to-hear',
      'drawer.home': 'Home',
      'drawer.ch01': 'Basic Chords',
      'drawer.ch02': 'Functional Harmony',
      'drawer.ch03': 'Voice Leading',
      'drawer.ch04': 'Harmonization',
      'drawer.ch05': 'Secondary Dominants',
      'drawer.ch06': 'Altered Chords',
      'drawer.ch07': 'Modes & Borrowing',
      'drawer.ch08': 'Non-Chord Tones',
      'drawer.ch09': 'Advanced Modulation',
      'drawer.lab': 'Lab',
      'drawer.review': 'Practice',

      'rail.ch01.kicker': 'Harmony · Chapter 01',
      'rail.ch01.name.em': 'Basic Chords',
      'rail.ch01.meta': '7 sections · ~22 min · click-to-hear',
      'rail.ch02.kicker': 'Harmony · Chapter 02',
      'rail.ch02.name.em': 'Functional Harmony',
      'rail.ch02.meta': '12 sections · click-to-hear',
      'rail.ch03.kicker': 'Harmony · Chapter 03',
      'rail.ch03.name.em': 'Voice Leading',
      'rail.ch03.meta': '12 sections · click-to-hear',
      'rail.ch04.kicker': 'Harmony · Chapter 04',
      'rail.ch04.name.em': 'Harmonization',
      'rail.ch04.meta': '12 sections · click-to-hear',
      'rail.ch05.kicker': 'Harmony · Chapter 05',
      'rail.ch05.name.em': 'Secondary Dominants',
      'rail.ch05.meta': '12 sections · click-to-hear',
      'rail.ch06.kicker': 'Harmony · Chapter 06',
      'rail.ch06.name.em': 'Altered Chords',
      'rail.ch06.meta': '12 sections · click-to-hear',
      'rail.ch07.kicker': 'Harmony · Chapter 07',
      'rail.ch07.name.em': 'Modes & Borrowing',
      'rail.ch07.meta': '12 sections · click-to-hear',
      'rail.ch08.kicker': 'Harmony · Chapter 08',
      'rail.ch08.name.em': 'Non-Chord Tones',
      'rail.ch08.meta': '12 sections · click-to-hear',
      'rail.ch09.kicker': 'Harmony · Chapter 09',
      'rail.ch09.name.em': 'Advanced Modulation',
      'rail.ch09.meta': '6 sections · ~26 min · click-to-hear',
      'rail.ch01chords.kicker': 'Harmony · Chapter 01-2',
      'rail.ch01chords.name.em': 'Chord Types',
      'rail.ch04prog.kicker': 'Harmony · Chapter 04-2',
      'rail.ch04prog.name.em': 'Progressions',
      'rail.ch05modes.kicker': 'Harmony · Chapter 05-2',
      'rail.ch05modes.name.em': 'Modes',

      'rail.back.title': 'Back to home',

      'rail.note01': '"Harmony organizes simultaneous sounds into directed time."',
      'rail.note01sub': '— All chords synthesized in real time by the browser',
      'rail.note09': '"Modulation is harmony\'s ultimate magic: same note, new name = new key."',
      'rail.note09sub': '— Diminished 7th re-spelling = universal pivot',

      'back.home': '← Back to home',

      'mast.ch01.kicker': 'Chapter 01 · Basic Chords',
      'mast.ch01.title': 'Basic Chords',
      'mast.ch01chords.kicker': 'Chapter 01-2 · Chord Types',
      'mast.ch01chords.title': 'Chord Types',
      'mast.ch02.kicker': 'Chapter 02 · Functional Harmony',
      'mast.ch02.title': 'Functional Harmony',
      'mast.ch03.kicker': 'Chapter 03 · Voice Leading',
      'mast.ch03.title': 'Voice Leading',
      'mast.ch04.kicker': 'Chapter 04 · Harmonization',
      'mast.ch04.title': 'Harmonization',
      'mast.ch04prog.kicker': 'Chapter 04-2 · Progressions',
      'mast.ch04prog.title': 'Progressions',
      'mast.ch05.kicker': 'Chapter 05 · Secondary Dominants & Chromaticism',
      'mast.ch05.title': 'Secondary Dominants & Chromaticism',
      'mast.ch05modes.kicker': 'Chapter 05-2 · Modes',
      'mast.ch05modes.title': 'Modes',
      'mast.ch06.kicker': 'Chapter 06 · Altered Chords',
      'mast.ch06.title': 'Altered Chords',
      'mast.ch07.kicker': 'Chapter 07 · Modes & Borrowing',
      'mast.ch07.title': 'Modes & Borrowing',
      'mast.ch08.kicker': 'Chapter 08 · Non-Chord Tones',
      'mast.ch08.title': 'Non-Chord Tones',
      'mast.ch09.kicker': 'Chapter 09 · Advanced Modulation',
      'mast.ch09.title': 'Advanced Modulation',

      'hero.eyebrow': 'Harmony Notes · Click-to-hear Harmony',
      'hero.title.line1': 'Hear the',
      'hero.title.em': 'Logic',
      'hero.title.line2': 'of Chords',
      'hero.lead': 'One note is color, two notes are a relationship — three notes start telling a story. From the simplest triad, discover why some progressions sound right, walk through nine chapters, and reach chromaticism and modulation.',
      'hero.cta.primary': 'Start with the first chord',
      'hero.cta.ghost': 'Open the Interactive Lab',
      'hero.stat.chapters.label': 'Complete harmony system',
      'hero.stat.chords.label': 'Clickable chords',
      'hero.stat.labs.label': 'Interactive labs',
      'hero.scroll': 'Scroll down',

      'hero.card.a.idx': 'Tonic',
      'hero.card.a.cap': 'Bright, warm — like opening a window',
      'hero.card.play': 'Click to play',
      'hero.card.b.idx': 'Submediant',
      'hero.card.b.cap': 'Soft, introspective — the shadow of the tonic',
      'hero.card.c.idx': 'Dominant',
      'hero.card.c.cap': 'Tense, forward — it has to resolve to C',

      'map.eyebrow': 'Course Map',
      'map.title': 'From three notes to a whole song',
      'map.ch01.status': 'Ch01 · Basic Chords',
      'map.ch01.title': 'Basic Chords',
      'map.ch01.foot': 'Open this chapter →',
      'map.ch02.status': 'Ch02 · Functional Harmony',
      'map.ch02.title': 'Functional Harmony',
      'map.ch02.foot': 'Open this chapter →',
      'map.ch03.status': 'Ch03 · Voice Leading',
      'map.ch03.title': 'Voice Leading',
      'map.ch03.foot': 'Open this chapter →',
      'map.ch04.status': 'Ch04 · Harmonization',
      'map.ch04.title': 'Harmonization',
      'map.ch04.foot': 'Open this chapter →',
      'map.ch05.status': 'Ch05 · Secondary Dominants',
      'map.ch05.title': 'Secondary Dominants',
      'map.ch05.foot': 'Open this chapter →',
      'map.ch06.status': 'Ch06 · Altered Chords',
      'map.ch06.title': 'Altered Chords',
      'map.ch06.foot': 'Open this chapter →',
      'map.ch07.status': 'Ch07 · Modes & Borrowing',
      'map.ch07.title': 'Modes & Borrowing',
      'map.ch07.foot': 'Open this chapter →',
      'map.ch08.status': 'Ch08 · Non-Chord Tones',
      'map.ch08.title': 'Non-Chord Tones',
      'map.ch08.foot': 'Open this chapter →',
      'map.ch09.status': 'Ch09 · Advanced Modulation',
      'map.ch09.title': 'Advanced Modulation',
      'map.ch09.foot': 'Open this chapter →',

      'cta.kicker': 'Start Anywhere',
      'cta.title': 'Pick a direction, start exploring.',
      'cta.lab': '🎧 Enter the Interactive Lab',
      'cta.review': '📝 Open the Practice Center',

      'footer.brand': 'Harmony Notes',
      'footer.home.desc': 'A complete harmony course you can read and hear — nine chapters with interactive labs and exercises.',
      'footer.lab.desc': 'Interactive Lab · 8 hands-on experiments',
      'footer.review.desc': 'Practice Center · 900+ exercises · auto-graded',
      'footer.home.meta': 'Back to home',

      'lab.eyebrow': 'Interactive Laboratory',
      'lab.title': 'Interactive Laboratory',
      'lab.ch0.kicker': 'Interval Ear Trainer',
      'lab.ch0.title': 'Interval Ear Trainer',
      'lab.ch0.head.h3': 'Experiment 01 · Interval Ear Trainer',
      'lab.ch0.head.p': 'Button group + random playback + answer + scoring',
      'lab.ch0.tag': 'Interactive · Ear',
      'lab.ch0.btn': '▶ Play random interval',
      'lab.ch0.score': 'Score: 0 / 0',

      'lab.ch1.kicker': 'Chord Builder',
      'lab.ch1.title': 'Chord Builder',
      'lab.ch1.head.h3': 'Experiment 02 · Chord Builder',
      'lab.ch1.head.p': 'Piano click + chord display + block/arpeggio playback',
      'lab.ch1.tag': 'Interactive · Build',
      'lab.ch1.root': 'Root',
      'lab.ch1.block': 'Block',
      'lab.ch1.arp': 'Arpeggio',

      'lab.ch2.kicker': 'SATB Writer',
      'lab.ch2.title': 'SATB Voice Leading Checker',
      'lab.ch2.head.h3': 'Experiment 03 · SATB Writer',
      'lab.ch2.head.p': 'Enter SATB → auto-check → suggest fixes',
      'lab.ch2.tag': 'Interactive · Check',
      'lab.ch2.btn': '▶ Play SATB',
      'lab.ch2.score': 'Checked 0 / 0 rules',
      'lab.ch2.hint': 'Enter note names for SATB voices and click check.',

      'lab.ch3.kicker': 'Secondary Dominant Builder',
      'lab.ch3.title': 'Secondary Dominant Builder',
      'lab.ch3.head.h3': 'Experiment 04 · Secondary Dominant Builder',
      'lab.ch3.head.p': 'Pick temporary tonic → build V/xx → hear resolution',
      'lab.ch3.tag': 'Interactive · Secondary Dominant',
      'lab.ch3.label': 'Temporary tonic',

      'lab.ch4.kicker': 'RN Analyzer',
      'lab.ch4.title': 'Roman Numeral Analyzer',
      'lab.ch4.head.h3': 'Experiment 05 · Roman Numeral Analyzer',
      'lab.ch4.head.p': 'Enter chord tones → mark function → Roman numeral',
      'lab.ch4.tag': 'Interactive · Analysis',
      'lab.ch4.key.label': 'Key',
      'lab.ch4.chord.label': 'Chord tones',
      'lab.ch4.chord.ph': 'e.g. C-E-G',
      'lab.ch4.btn': 'Analyze',
      'lab.ch4.result': 'Analysis will appear here.',

      'lab.ch5.kicker': 'Function Circle',
      'lab.ch5.title': 'T–S–D–T Function Circle',
      'lab.ch5.head.h3': 'Experiment 06 · Function Circle Visualizer',
      'lab.ch5.head.p': 'Drag nodes → verify cycle → hear each connection',
      'lab.ch5.tag': 'Visual · Function',
      'lab.ch5.hint': 'T → S → D → T is the most stable cycle. Try breaking it?',

      'lab.ch6.kicker': 'Dim7 Reinterpretation',
      'lab.ch6.title': 'Dim7 Enharmonic Re-spelling',
      'lab.ch6.head.h3': 'Experiment 07 · Dim7 Reinterpretation',
      'lab.ch6.head.p': 'Animation of 4 root reinterpretations → hear each resolution',
      'lab.ch6.tag': 'Visual · Modulation',
      'lab.ch6.btn1': '▶ Play Bdim7',
      'lab.ch6.btn2': '↻ Switch enharmonic spelling',
      'lab.ch6.hint': 'Choose one root reinterpretation: Bdim7 / Ddim7 / Fdim7 / A♭dim7',

      'lab.ch7.kicker': 'Cadence Recognizer',
      'lab.ch7.title': 'Cadence Recognizer',
      'lab.ch7.head.h3': 'Experiment 08 · Cadence Recognizer',
      'lab.ch7.head.p': 'Random playback → pick PAC / IAC / HC / Plagal',
      'lab.ch7.tag': 'Interactive · Ear',
      'lab.ch7.btn': '▶ Play cadence',
      'lab.ch7.score': 'Score: 0 / 0',

      'lab.cta.kicker': 'Practice Makes Perfect',
      'lab.cta.title': 'Want to test yourself?',
      'lab.cta.review': '📝 Open the Practice Center',

      'lab.back.ch1.int': '← Back to Ch.01 "Measuring Intervals"',
      'lab.back.ch1.triad': '← Back to Ch.01 "Four Triad Types"',
      'lab.back.ch2.func': '← Back to Ch.02',
      'lab.back.ch2.cadence': '← Back to Ch.02 "Cadences"',
      'lab.back.ch3.satb': '← Back to Ch.03 "SATB Rules"',
      'lab.back.ch5.sec': '← Back to Ch.05 "Secondary Dominants"',
      'lab.back.ch9.dim7': '← Back to Ch.09 "Dim7 Re-spelling"',

      'review.kicker': 'Practice Center · 900+ Exercises',
      'review.title': 'Practice Center',
      'review.sub': 'Practice by chapter or random selection. Auto-graded answers · Wrong-answer book · Favorites.',
      'review.cta': 'Open Lab',

      'review.stat.total.label': 'Total',
      'review.stat.done.label': 'Done',
      'review.stat.right.label': 'Right',
      'review.stat.wrong.label': 'Wrong',
      'review.stat.saved.label': 'Saved',
      'review.clear': 'Clear wrong-answer book',

      'review.tab.chapter': '📖 By Chapter',
      'review.tab.random': '🎲 Random',
      'review.tab.wrong': '📕 Wrong Answers',
      'review.tab.saved': '⭐ Favorites',

      'review.chap.all': 'All 900',
      'review.chap.01': 'Ch01 · Basic Chords',
      'review.chap.02': 'Ch02 · Functional Harmony',
      'review.chap.03': 'Ch03 · Voice Leading',
      'review.chap.04': 'Ch04 · Harmonization',
      'review.chap.05': 'Ch05 · Secondary Dominants',
      'review.chap.06': 'Ch06 · Altered Chords',
      'review.chap.07': 'Ch07 · Modes & Borrowing',
      'review.chap.08': 'Ch08 · Non-Chord Tones',
      'review.chap.09': 'Ch09 · Advanced Modulation',

      'review.btn.prev': '◀ Prev',
      'review.btn.random': '🎲 Random',
      'review.btn.next': 'Next ▶',

      'review.footer.meta': 'Back to home',

      'review.src.chapter': 'By Chapter',
      'review.src.all': 'All 1000 questions',
      'review.random': 'Randomize',
      'review.start': 'Start',
      'review.mode.normal': 'Sequential',
      'review.tab.wrong': 'Wrong',
      'review.tab.saved': 'Saved',
      'review.entry.theory.title': 'Chapter Drills',
      'review.entry.theory.desc': 'Pick 20 from each chapter — rating at the end',
      'review.entry.theory.meta': 'ch. × 100 each',
      'review.entry.theory.aria': 'Start chapter drills',
      'review.entry.ear.title': 'Ear Training',
      'review.entry.ear.desc': 'Interval & chord dictation — 20 draws + final score',
      'review.entry.ear.meta': '/ 100 bank',
      'review.entry.ear.aria': 'Start ear training',
      'review.entry.build.title': 'Build Exercises',
      'review.entry.build.desc': 'Given root + quality, spell the notes — includes inversions',
      'review.entry.build.meta': '/ 500 bank',
      'review.entry.build.aria': 'Start build exercises',

      'lang.switch': '中文',
      'lang.switch.zh': '中文',

      'btn.placeholder': '(Interactive component — JS pending)',
    }
  };

  // =========================================================================
  // 引擎
  // =========================================================================
  var STORAGE_KEY = 'hn.lang';
  var supported = ['zh', 'en'];

  function getLang() {
    var saved = localStorage.getItem(STORAGE_KEY);
    if (saved && supported.indexOf(saved) >= 0) return saved;
    var nav = (navigator.language || navigator.userLanguage || 'zh').toLowerCase();
    return nav.indexOf('en') === 0 ? 'en' : 'zh';
  }

  function setLang(lang) {
    localStorage.setItem(STORAGE_KEY, lang);
    applyAll();
    try {
      document.dispatchEvent(new CustomEvent('hn:langchange', { detail: { lang: lang } }));
    } catch (e) {}
  }

  function applyAll() {
    var lang = getLang();
    var dictLang = dict[lang] || dict.zh;

    // <html lang>
    document.documentElement.setAttribute('lang', lang === 'en' ? 'en' : 'zh-CN');
    document.documentElement.setAttribute('data-lang', lang);

    // document.title
    var titleKey = document.documentElement.getAttribute('data-i18n-title');
    if (titleKey && dictLang[titleKey]) document.title = dictLang[titleKey];

    // meta description
    var descEl = document.querySelector('meta[name="description"][data-i18n-desc]');
    if (descEl) {
      var dkey = descEl.getAttribute('data-i18n-desc');
      if (dictLang[dkey]) descEl.setAttribute('content', dictLang[dkey]);
    }

    // 所有 data-i18n 文本元素
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (!dictLang[key]) return;
      var text = dictLang[key];

      // 特殊：INPUT 的 placeholder（通过 data-i18n-ph）
      if (el.tagName === 'INPUT') {
        if (el.hasAttribute('data-i18n-ph')) {
          el.placeholder = text;
        }
        return;
      }

      // aria-label 优先替换
      if (el.hasAttribute('aria-label')) {
        el.setAttribute('aria-label', text);
      }

      // 如果只有一个文本子节点或没有子节点 —— 全替换
      var kidCount = el.childNodes.length;
      if (kidCount <= 1) {
        el.textContent = text;
        return;
      }

      // 有子元素 —— 找到第一个非空文本节点替换
      for (var i = 0; i < el.childNodes.length; i++) {
        var node = el.childNodes[i];
        if (node.nodeType === 3 && node.textContent.trim()) {
          node.textContent = text;
          break;
        }
      }
    });

    // data-i18n-html（富文本 innerHTML 替换）
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var hkey = el.getAttribute('data-i18n-html');
      if (dictLang[hkey]) el.innerHTML = dictLang[hkey];
    });

    // data-i18n-ph（独立的 placeholder 标记）
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      var phkey = el.getAttribute('data-i18n-ph');
      if (dictLang[phkey]) el.placeholder = dictLang[phkey];
    });

    // data-i18n-aria
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var akey = el.getAttribute('data-i18n-aria');
      if (dictLang[akey]) el.setAttribute('aria-label', dictLang[akey]);
    });

    // 更新语言切换按钮文字
    var btn = document.getElementById('hnLangToggle');
    if (btn) btn.textContent = lang === 'zh' ? 'EN' : '中文';
  }

  // =========================================================================
  // 语言切换按钮构建
  // =========================================================================
  function buildLangToggle() {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'hnLangToggle';
    btn.className = 'hn-lang-toggle';
    btn.setAttribute('role', 'button');
    btn.setAttribute('aria-label', 'Switch language / 切换语言');
    btn.textContent = getLang() === 'zh' ? 'EN' : '中文';
    btn.addEventListener('click', function () {
      setLang(getLang() === 'zh' ? 'en' : 'zh');
    });
    return btn;
  }

  function insertLangToggle() {
    if (document.getElementById('hnLangToggle')) return;
    var btn = buildLangToggle();

    // 尝试插入位置：home-nav__inner > CTA 之前
    var homeCta = document.querySelector('.home-nav__cta');
    if (homeCta && homeCta.parentNode) {
      homeCta.parentNode.insertBefore(btn, homeCta);
      return;
    }
    // 章节页：rail 侧边栏的 brand 旁边
    var railBrand = document.querySelector('.shell .rail .brand');
    if (railBrand && railBrand.parentNode) {
      railBrand.parentNode.insertBefore(btn, railBrand.nextSibling);
      return;
    }
    // 兜底：body 末尾
    document.body.appendChild(btn);
  }

  // =========================================================================
  // 启动
  // =========================================================================
  function init() {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () {
        insertLangToggle();
        applyAll();
      });
    } else {
      insertLangToggle();
      applyAll();
    }
  }

  // 导出全局 API
  window.HN_i18n = {
    dict: dict,
    getLang: getLang,
    setLang: setLang,
    apply: applyAll,
    _: function (key) {
      var l = dict[getLang()];
      return (l && l[key]) || key;
    }
  };

  init();
})();
