/* Ch09 转调进阶 100题 */
(function(){
"use strict";
var Q=[
  {
    "id": "09-001",
    "chapter": 9,
    "type": "choice",
    "stem": "近关系转调是？",
    "answer": "B",
    "explain": "近关系=升降号差不超过2（含2）",
    "difficulty": 1,
    "tags": [
      "转调"
    ],
    "source": "原创",
    "options": [
      "A. 转调远",
      "B. 升降号差≤2的调",
      "C. 关系调",
      "D. 同主音调"
    ],
    "en": {
      "stem": "What is a closely related modulation?",
      "options": [
        "A. Distant modulation",
        "B. Keys with ≤2 key signature differences",
        "C. Relative keys",
        "D. Parallel keys"
      ],
      "explain": "Closely related = key signature difference not exceeding 2 (including 2).",
      "tags": [
        "modulation"
      ]
    }
  },
  {
    "id": "09-002",
    "chapter": 9,
    "type": "choice",
    "stem": "远关系转调是？",
    "answer": "B",
    "explain": "远关系=升降号差≥3",
    "difficulty": 1,
    "tags": [
      "转调"
    ],
    "source": "原创",
    "options": [
      "A. 差2个升降号",
      "B. 差3个以上升降号",
      "C. 完全没关系",
      "D. 转调太远"
    ],
    "en": {
      "stem": "What is a distantly related modulation?",
      "options": [
        "A. 2 accidental difference",
        "B. 3+ accidental difference",
        "C. Completely unrelated",
        "D. Too-far modulation"
      ],
      "explain": "Distant related = key signature difference ≥ 3.",
      "tags": [
        "modulation"
      ]
    }
  },
  {
    "id": "09-003",
    "chapter": 9,
    "type": "choice",
    "stem": "确立新调性的标志是？",
    "answer": "B",
    "explain": "PAC是确立新调的铁证——没有PAC=不算转调",
    "difficulty": 1,
    "tags": [
      "转调"
    ],
    "source": "原创",
    "options": [
      "A. 出现新和弦",
      "B. 新调的PAC完满终止",
      "C. 调号改变",
      "D. 出现新根音"
    ],
    "en": {
      "stem": "What marks the establishment of a new tonality?",
      "options": [
        "A. New chord appears",
        "B. Perfect Authentic Cadence (PAC) in the new key",
        "C. Key signature change",
        "D. New root appears"
      ],
      "explain": "PAC is ironclad proof of establishing a new key — no PAC = no modulation.",
      "tags": [
        "modulation"
      ]
    }
  },
  {
    "id": "09-004",
    "chapter": 9,
    "type": "choice",
    "stem": "C大调的近关系调（升降差≤2）包括？",
    "answer": "B",
    "explain": "近关系包括差0/1/2升降号的调",
    "difficulty": 1,
    "tags": [
      "转调"
    ],
    "source": "原创",
    "options": [
      "A. 只有G和a",
      "B. G(+1)、a(0)、F(-1)、D(+2)、e(+1)、Bb(-2)",
      "C. 只有F和G",
      "D. 只有a小调"
    ],
    "en": {
      "stem": "C major's closely related keys (accidental diff ≤ 2) include?",
      "options": [
        "A. Only G and a",
        "B. G (+1), a (0), F (-1), D (+2), e (+1), Bb (-2)",
        "C. Only F and G",
        "D. Only A minor"
      ],
      "explain": "Closely related includes keys with 0/1/2 accidental differences.",
      "tags": [
        "modulation"
      ]
    }
  },
  {
    "id": "09-005",
    "chapter": 9,
    "type": "choice",
    "stem": "近关系转调最常用的过渡方式？",
    "answer": "B",
    "explain": "共同和弦是最自然的桥",
    "difficulty": 1,
    "tags": [
      "转调"
    ],
    "source": "原创",
    "options": [
      "A. 直接跳",
      "B. 共同和弦过渡",
      "C. 模进",
      "D. 变调号"
    ],
    "en": {
      "stem": "Most common transition method for closely related modulation?",
      "options": [
        "A. Direct leap",
        "B. Common chord transition",
        "C. Sequence",
        "D. Change key signature"
      ],
      "explain": "Common chords are the most natural bridge.",
      "tags": [
        "modulation"
      ]
    }
  },
  {
    "id": "09-006",
    "chapter": 9,
    "type": "choice",
    "stem": "关系调（如C→a）转调需要过渡吗？",
    "answer": "B",
    "explain": "关系调调号相同，直接转最容易",
    "difficulty": 1,
    "tags": [
      "转调"
    ],
    "source": "原创",
    "options": [
      "A. 需要复杂过渡",
      "B. 基本不需要（调号相同，和弦几乎共用）",
      "C. 需要变调号",
      "D. 需要终止"
    ],
    "en": {
      "stem": "Does relative key modulation (e.g., C→a) need transition?",
      "options": [
        "A. Needs complex transition",
        "B. Basically no need (same key signature, almost all chords shared)",
        "C. Needs key signature change",
        "D. Needs cadence"
      ],
      "explain": "Relative keys share the same key signature — direct modulation is easiest.",
      "tags": [
        "modulation"
      ]
    }
  },
  {
    "id": "09-007",
    "chapter": 9,
    "type": "choice",
    "stem": "C大调与c小调的共同和弦？",
    "answer": "B",
    "explain": "和声小调升VII后V变大三与大调相同",
    "difficulty": 2,
    "tags": [
      "转调"
    ],
    "source": "原创",
    "options": [
      "A. 全部共用",
      "B. V（G）、vi（Am）、vii°（减三）少数几个",
      "C. 完全没有",
      "D. 只有根音相同"
    ],
    "en": {
      "stem": "Common chords between C major and C minor?",
      "options": [
        "A. All shared",
        "B. V (G), vi (Am), vii° (diminished triad) — a few",
        "C. None at all",
        "D. Only same root"
      ],
      "explain": "Harmonic minor raises VII, making V major — same as major.",
      "tags": [
        "modulation"
      ]
    }
  },
  {
    "id": "09-008",
    "chapter": 9,
    "type": "choice",
    "stem": "远关系转调的三大方法？",
    "answer": "B",
    "explain": "三种远关系方法",
    "difficulty": 2,
    "tags": [
      "转调"
    ],
    "source": "原创",
    "options": [
      "A. 只有共同和弦",
      "B. 共同和弦+半音、减七等音重解、属七三全音替代",
      "C. 只有直接转",
      "D. 只有变调号"
    ],
    "en": {
      "stem": "Three major methods for distantly related modulation?",
      "options": [
        "A. Only common chord",
        "B. Common chord + chromatic, diminished seventh enharmonic reinterpretation, dominant seventh tritone substitution",
        "C. Only direct modulation",
        "D. Only key signature change"
      ],
      "explain": "Three methods for distant modulation.",
      "tags": [
        "modulation"
      ]
    }
  },
  {
    "id": "09-009",
    "chapter": 9,
    "type": "choice",
    "stem": "减七和弦等音转调的原理？",
    "answer": "B",
    "explain": "减七对称性让它成为万能转调桥",
    "difficulty": 2,
    "tags": [
      "转调"
    ],
    "source": "原创",
    "options": [
      "A. 好听",
      "B. 减七完全对称：每3半音一个根音，一个减七等音可写成4种根音",
      "C. 容易",
      "D. 转调方便"
    ],
    "en": {
      "stem": "Principle of diminished seventh enharmonic modulation?",
      "options": [
        "A. Sounds good",
        "B. Fully symmetric: one root every 3 semitones, one dim7 can be enharmonically written as 4 different roots",
        "C. Easy",
        "D. Convenient modulation"
      ],
      "explain": "Diminished seventh symmetry makes it a universal modulation bridge.",
      "tags": [
        "modulation"
      ]
    }
  },
  {
    "id": "09-010",
    "chapter": 9,
    "type": "choice",
    "stem": "属七和弦三全音替代转调的原理？",
    "answer": "B",
    "explain": "三全音倒置对称是替代的基础",
    "difficulty": 3,
    "tags": [
      "转调"
    ],
    "source": "原创",
    "options": [
      "A. 属七有三全音",
      "B. 三全音倒置对称：G7的B-F和D7的F#-C加起来12半音",
      "C. 直接转",
      "D. 模进"
    ],
    "en": {
      "stem": "Principle of dominant seventh tritone substitution modulation?",
      "options": [
        "A. V7 has a tritone",
        "B. Tritone inversion symmetry: G7's B-F and D7's F#-C together make 12 semitones",
        "C. Direct modulation",
        "D. Sequence"
      ],
      "explain": "Tritone inversion symmetry is the basis for substitution.",
      "tags": [
        "modulation"
      ]
    }
  },
  {
    "id": "09-011",
    "chapter": 9,
    "type": "choice",
    "stem": "\"意外进行\"（Unprepared Modulation）是指？",
    "answer": "B",
    "explain": "意外进行=无过渡直接跳",
    "difficulty": 2,
    "tags": [
      "转调"
    ],
    "source": "原创",
    "options": [
      "A. 没有准备",
      "B. 无过渡直接跳到新调V7",
      "C. 共同和弦过渡",
      "D. 减七等音"
    ],
    "en": {
      "stem": "What is 'Unprepared Modulation'?",
      "options": [
        "A. No preparation",
        "B. No transition, directly leaping to new key's V7",
        "C. Common chord transition",
        "D. Diminished seventh enharmonic"
      ],
      "explain": "Unprepared modulation = direct leap without transition.",
      "tags": [
        "modulation"
      ]
    }
  },
  {
    "id": "09-012",
    "chapter": 9,
    "type": "choice",
    "stem": "调性布局（Tonal Plan）指？",
    "answer": "B",
    "explain": "调性布局=作品整体的调性设计",
    "difficulty": 1,
    "tags": [
      "转调"
    ],
    "source": "原创",
    "options": [
      "A. 调性随机变",
      "B. 作品各部分调的整体设计",
      "C. 转调方法",
      "D. 调号变化"
    ],
    "en": {
      "stem": "What is Tonal Plan?",
      "options": [
        "A. Random tonality changes",
        "B. Overall design of keys for each section of a work",
        "C. Modulation methods",
        "D. Key signature changes"
      ],
      "explain": "Tonal plan = the overall tonal design of a work.",
      "tags": [
        "modulation"
      ]
    }
  },
  {
    "id": "09-013",
    "chapter": 9,
    "type": "choice",
    "stem": "奏鸣曲式典型调性布局？",
    "answer": "B",
    "explain": "奏鸣曲式调性框架",
    "difficulty": 1,
    "tags": [
      "转调"
    ],
    "source": "原创",
    "options": [
      "A. 随意",
      "B. 呈示主调+属调；发展多调；再现回主调",
      "C. 一直一个调",
      "D. 全转调"
    ],
    "en": {
      "stem": "Typical sonata form tonal plan?",
      "options": [
        "A. Arbitrary",
        "B. Exposition: tonic + dominant; Development: multiple keys; Recapitulation: back to tonic",
        "C. Always one key",
        "D. All modulating"
      ],
      "explain": "Sonata form tonal framework.",
      "tags": [
        "modulation"
      ]
    }
  },
  {
    "id": "09-014",
    "chapter": 9,
    "type": "choice",
    "stem": "五度循环转调序列例子？",
    "answer": "B",
    "explain": "五度循环=根音五度连续上行",
    "difficulty": 1,
    "tags": [
      "转调"
    ],
    "source": "原创",
    "options": [
      "A. C→F→Bb",
      "B. C→G→D→A",
      "C. C→D→E→F",
      "D. C→a→c"
    ],
    "en": {
      "stem": "Example of circle-of-fifths modulation sequence?",
      "options": [
        "A. C→F→Bb",
        "B. C→G→D→A",
        "C. C→D→E→F",
        "D. C→a→c"
      ],
      "explain": "Circle of fifths = continuous ascending fifths.",
      "tags": [
        "modulation"
      ]
    }
  },
  {
    "id": "09-015",
    "chapter": 9,
    "type": "choice",
    "stem": "半音模进为何能实现快速转调？",
    "answer": "B",
    "explain": "每步副属建立临时调性，连续就是快速转调",
    "difficulty": 2,
    "tags": [
      "转调"
    ],
    "source": "原创",
    "options": [
      "A. 好写",
      "B. 每步都用副属V/x→x建立临时调性",
      "C. 方便",
      "D. 调性模糊"
    ],
    "en": {
      "stem": "Why can chromatic sequences achieve rapid modulation?",
      "options": [
        "A. Easy to write",
        "B. Each step uses secondary dominant V/x→x to establish temporary tonality",
        "C. Convenient",
        "D. Tonal ambiguity"
      ],
      "explain": "Each step's secondary dominant establishes temporary tonality; continuous = rapid modulation.",
      "tags": [
        "modulation"
      ]
    }
  },
  {
    "id": "09-016",
    "chapter": 9,
    "type": "choice",
    "stem": "转调和离调的核心区别？",
    "answer": "B",
    "explain": "确立vs不确立",
    "difficulty": 1,
    "tags": [
      "转调"
    ],
    "source": "原创",
    "options": [
      "A. 近远不同",
      "B. 转调确立新调性（有PAC），离调临时借用不确立",
      "C. 都一样",
      "D. 转调临时"
    ],
    "en": {
      "stem": "Core difference between modulation and tonicization?",
      "options": [
        "A. Near vs far",
        "B. Modulation establishes new tonality (has PAC); tonicization temporarily borrows but does not establish",
        "C. Same thing",
        "D. Modulation is temporary"
      ],
      "explain": "Establish vs not establish.",
      "tags": [
        "modulation"
      ]
    }
  },
  {
    "id": "09-017",
    "chapter": 9,
    "type": "choice",
    "stem": "转调和调式变换的区别？",
    "answer": "B",
    "explain": "根音变vs不变",
    "difficulty": 1,
    "tags": [
      "转调"
    ],
    "source": "原创",
    "options": [
      "A. 都一样",
      "B. 转调换根音（新中心），调式变换根音不变（大变小或反过来）",
      "C. 转调=调式",
      "D. 无区别"
    ],
    "en": {
      "stem": "Difference between modulation and mode change?",
      "options": [
        "A. Same thing",
        "B. Modulation changes root (new center); mode change keeps root (major ↔ minor)",
        "C. Modulation = mode",
        "D. No difference"
      ],
      "explain": "Root changes vs stays same.",
      "tags": [
        "modulation"
      ]
    }
  },
  {
    "id": "09-018",
    "chapter": 9,
    "type": "choice",
    "stem": "浪漫时期（瓦格纳）转调的特点？",
    "answer": "B",
    "explain": "浪漫追求戏剧性转调",
    "difficulty": 2,
    "tags": [
      "转调"
    ],
    "source": "原创",
    "options": [
      "A. 只用近关系",
      "B. 远关系+意外进行+减七等音（戏剧性和连续转调）",
      "C. 不转调",
      "D. 只有共同和弦"
    ],
    "en": {
      "stem": "Characteristics of Romantic (Wagner) modulation?",
      "options": [
        "A. Only closely related",
        "B. Distant related + unprepared modulation + dim7 enharmonic (dramatic and continuous modulation)",
        "C. No modulation",
        "D. Only common chords"
      ],
      "explain": "Romantic period pursued dramatic modulation.",
      "tags": [
        "modulation"
      ]
    }
  },
  {
    "id": "09-019",
    "chapter": 9,
    "type": "choice",
    "stem": "再现部必须回主调的心理学原因？",
    "answer": "B",
    "explain": "调性心理学的\"回家\"感",
    "difficulty": 2,
    "tags": [
      "转调"
    ],
    "source": "原创",
    "options": [
      "A. 传统",
      "B. \"回家\"心理——发展部在各非主调间徘徊，再现回主调让听众获得解决满足",
      "C. 好记",
      "D. 好写"
    ],
    "en": {
      "stem": "Psychological reason the recapitulation must return to tonic?",
      "options": [
        "A. Tradition",
        "B. 'Going home' psychology — development wanders through non-tonic keys; recapitulation returns to tonic for listener satisfaction",
        "C. Easy to remember",
        "D. Easy to write"
      ],
      "explain": "Tonal psychology's 'homecoming' feeling.",
      "tags": [
        "modulation"
      ]
    }
  },
  {
    "id": "09-020",
    "chapter": 9,
    "type": "choice",
    "stem": "调性模糊（Tonal Ambiguity）是？",
    "answer": "B",
    "explain": "模糊=故意不清晰，不是完全没有调性",
    "difficulty": 1,
    "tags": [
      "转调"
    ],
    "source": "原创",
    "options": [
      "A. 调性消失",
      "B. 故意让调性不清晰（开放、不确定）",
      "C. 转调",
      "D. 变调"
    ],
    "en": {
      "stem": "What is Tonal Ambiguity?",
      "options": [
        "A. Tonality disappears",
        "B. Intentionally making tonality unclear (open, uncertain)",
        "C. Modulation",
        "D. Key change"
      ],
      "explain": "Ambiguity = intentionally unclear, not completely lacking tonality.",
      "tags": [
        "modulation"
      ]
    }
  },
  {
    "id": "09-021",
    "chapter": 9,
    "type": "choice",
    "stem": "确立新调性的三个必要步骤？",
    "answer": "C",
    "explain": "转调三步骤",
    "difficulty": 1,
    "tags": [
      "转调"
    ],
    "source": "原创",
    "options": [
      "A. 随便转",
      "B. 离开原调→执行过渡→确立新调（PAC）",
      "C. 准备-执行-巩固",
      "D. 过渡-转调-完成"
    ],
    "en": {
      "stem": "Three necessary steps to establish a new tonality?",
      "options": [
        "A. Randomly modulate",
        "B. Leave original key → execute transition → establish new key (PAC)",
        "C. Prepare-execute-consolidate",
        "D. Transition-modulate-complete"
      ],
      "explain": "Three modulation steps.",
      "tags": [
        "modulation"
      ]
    }
  },
  {
    "id": "09-022",
    "chapter": 9,
    "type": "choice",
    "stem": "半音转调比自然转调张力大的原因？",
    "answer": "B",
    "explain": "变化音=额外张力",
    "difficulty": 2,
    "tags": [
      "转调"
    ],
    "source": "原创",
    "options": [
      "A. 更远",
      "B. 引入变化音制造额外半音张力",
      "C. 难写",
      "D. 更好听"
    ],
    "en": {
      "stem": "Why is chromatic modulation more tense than diatonic modulation?",
      "options": [
        "A. More distant",
        "B. Introduces accidentals creating additional chromatic tension",
        "C. Hard to write",
        "D. Sounds better"
      ],
      "explain": "Accidentals = additional tension.",
      "tags": [
        "modulation"
      ]
    }
  },
  {
    "id": "09-023",
    "chapter": 9,
    "type": "choice",
    "stem": "转调\"功能保留\"原则？",
    "answer": "B",
    "explain": "功能相同的共同和弦过渡最自然",
    "difficulty": 2,
    "tags": [
      "转调"
    ],
    "source": "原创",
    "options": [
      "A. 随便选和弦",
      "B. 选在两调中功能相同的共同和弦",
      "C. 只用I",
      "D. 只用V"
    ],
    "en": {
      "stem": "Modulation 'function preservation' principle?",
      "options": [
        "A. Arbitrary chord selection",
        "B. Select common chords with the same function in both keys",
        "C. Only I",
        "D. Only V"
      ],
      "explain": "Common chords with same function create the most natural transition.",
      "tags": [
        "modulation"
      ]
    }
  },
  {
    "id": "09-024",
    "chapter": 9,
    "type": "choice",
    "stem": "远关系转调困难的根本原因？",
    "answer": "B",
    "explain": "共同和弦少=过渡困难",
    "difficulty": 2,
    "tags": [
      "转调"
    ],
    "source": "原创",
    "options": [
      "A. 升降号差太大",
      "B. 两调共同和弦极少",
      "C. 听众听不懂",
      "D. 调号太多"
    ],
    "en": {
      "stem": "Root cause of distant modulation difficulty?",
      "options": [
        "A. Too many accidental differences",
        "B. Extremely few common chords between the two keys",
        "C. Listeners can't understand",
        "D. Too many key signatures"
      ],
      "explain": "Few common chords = difficult transition.",
      "tags": [
        "modulation"
      ]
    }
  },
  {
    "id": "09-025",
    "chapter": 9,
    "type": "choice",
    "stem": "同主音大小调转调的关键桥？",
    "answer": "B",
    "explain": "V是同主音大小调的共同和弦",
    "difficulty": 2,
    "tags": [
      "转调"
    ],
    "source": "原创",
    "options": [
      "A. I",
      "B. V（大小调的V相同——和声小调升VII使V变大三）",
      "C. IV",
      "D. vi"
    ],
    "en": {
      "stem": "Key bridge for parallel major-minor modulation?",
      "options": [
        "A. I",
        "B. V (major and minor share the same V — harmonic minor raises VII making V major)",
        "C. IV",
        "D. vi"
      ],
      "explain": "V is the common chord of parallel major and minor.",
      "tags": [
        "modulation"
      ]
    }
  },
  {
    "id": "09-026",
    "chapter": 9,
    "type": "choice",
    "stem": "C大调转G大调，好的共同和弦选择？",
    "answer": "B",
    "explain": "ii→iv功能相同都是小下属",
    "difficulty": 2,
    "tags": [
      "转调"
    ],
    "source": "原创",
    "options": [
      "A. Am（vi→ii，都是小三下属组）",
      "B. Dm（ii→iv，都是小下属）",
      "C. F（IV→I，功能变）",
      "D. Bdim"
    ],
    "en": {
      "stem": "C major to G major — good common chord choice?",
      "options": [
        "A. Am (vi→ii, both minor subdominant group)",
        "B. Dm (ii→iv, both minor subdominant)",
        "C. F (IV→I, function changes)",
        "D. Bdim"
      ],
      "explain": "ii→iv share the same function — minor subdominant.",
      "tags": [
        "modulation"
      ]
    }
  },
  {
    "id": "09-027",
    "chapter": 9,
    "type": "choice",
    "stem": "转调的情感效果：转远关系vs近关系？",
    "answer": "B",
    "explain": "距离与情感强度的关系",
    "difficulty": 2,
    "tags": [
      "转调"
    ],
    "source": "原创",
    "options": [
      "A. 都一样",
      "B. 近=微妙色彩变化；远=戏剧性冲击",
      "C. 近更强烈",
      "D. 远更自然"
    ],
    "en": {
      "stem": "Emotional effect of modulation: distant vs closely related?",
      "options": [
        "A. Same",
        "B. Close = subtle color change; distant = dramatic impact",
        "C. Close is stronger",
        "D. Distant is more natural"
      ],
      "explain": "Distance is proportional to emotional intensity.",
      "tags": [
        "modulation"
      ]
    }
  },
  {
    "id": "09-028",
    "chapter": 9,
    "type": "choice",
    "stem": "调性布局如何映射情感曲线？",
    "answer": "B",
    "explain": "调性=情感的\"音程翻译\"",
    "difficulty": 3,
    "tags": [
      "转调"
    ],
    "source": "原创",
    "options": [
      "A. 随意",
      "B. 主调（平静）→近关系（发展）→远关系（冲突）→回主调（解决）",
      "C. 都一样",
      "D. 反着来"
    ],
    "en": {
      "stem": "How does tonal plan map to emotional curves?",
      "options": [
        "A. Arbitrary",
        "B. Tonic (calm) → closely related (development) → distant (conflict) → back to tonic (resolution)",
        "C. All same",
        "D. Reverse"
      ],
      "explain": "Tonality = 'interval translation' of emotion.",
      "tags": [
        "modulation"
      ]
    }
  },
  {
    "id": "09-029",
    "chapter": 9,
    "type": "choice",
    "stem": "瓦格纳对转调发展的贡献？",
    "answer": "B",
    "explain": "瓦格纳无终旋律让调性流动",
    "difficulty": 3,
    "tags": [
      "转调"
    ],
    "source": "原创",
    "options": [
      "A. 只用共同和弦",
      "B. \"无终旋律\"——连续转调没有明确调性终点",
      "C. 不转调",
      "D. 意外进行"
    ],
    "en": {
      "stem": "Wagner's contribution to modulation development?",
      "options": [
        "A. Only common chords",
        "B. 'Endless melody' — continuous modulation with no clear tonal endpoint",
        "C. No modulation",
        "D. Unprepared modulation"
      ],
      "explain": "Wagner's endless melody lets tonality flow continuously.",
      "tags": [
        "modulation"
      ]
    }
  },
  {
    "id": "09-030",
    "chapter": 9,
    "type": "choice",
    "stem": "C→G→D→A五度循环转调的听感？",
    "answer": "B",
    "explain": "五度上行=向上攀升的听感",
    "difficulty": 2,
    "tags": [
      "转调"
    ],
    "source": "原创",
    "options": [
      "A. 向下坠落",
      "B. 向上攀升（张力逐级累积）",
      "C. 循环稳定",
      "D. 不确定"
    ],
    "en": {
      "stem": "Sound of C→G→D→A circle-of-fifths modulation?",
      "options": [
        "A. Falling downward",
        "B. Rising upward (tension accumulates step by step)",
        "C. Stable cycle",
        "D. Uncertain"
      ],
      "explain": "Ascending fifths = rising upward sensation.",
      "tags": [
        "modulation"
      ]
    }
  },
  {
    "id": "09-031",
    "chapter": 9,
    "type": "choice",
    "stem": "近关系转调常用场景？",
    "answer": "B",
    "explain": "近关系=乐段色彩变化，不破坏整体结构",
    "difficulty": 1,
    "tags": [
      "转调"
    ],
    "source": "原创",
    "options": [
      "A. 乐曲结尾",
      "B. 乐段之间的色彩对比",
      "C. 引子",
      "D. 过渡"
    ],
    "en": {
      "stem": "Common scenario for closely related modulation?",
      "options": [
        "A. End of piece",
        "B. Color contrast between sections",
        "C. Introduction",
        "D. Transition"
      ],
      "explain": "Closely related = section color change without breaking overall structure.",
      "tags": [
        "modulation"
      ]
    }
  },
  {
    "id": "09-032",
    "chapter": 9,
    "type": "choice",
    "stem": "远关系转调常用场景？",
    "answer": "B",
    "explain": "远关系=发展部冲突，制造戏剧性",
    "difficulty": 1,
    "tags": [
      "转调"
    ],
    "source": "原创",
    "options": [
      "A. 乐曲开头",
      "B. 发展部的戏剧性展开",
      "C. 引子",
      "D. 结尾"
    ],
    "en": {
      "stem": "Common scenario for distantly related modulation?",
      "options": [
        "A. Beginning of piece",
        "B. Dramatic development in the development section",
        "C. Introduction",
        "D. Ending"
      ],
      "explain": "Distant related = development section conflict, creating drama.",
      "tags": [
        "modulation"
      ]
    }
  },
  {
    "id": "09-033",
    "chapter": 9,
    "type": "choice",
    "stem": "同主音调式变换实例（C→c→C）？",
    "answer": "A",
    "explain": "同主音大小调互变",
    "difficulty": 1,
    "tags": [
      "转调"
    ],
    "source": "原创",
    "options": [
      "A. C大调→c小调→C大调",
      "B. C→G→C",
      "C. C→a→C",
      "D. C→F→C"
    ],
    "en": {
      "stem": "Example of parallel mode change (C→c→C)?",
      "options": [
        "A. C major→C minor→C major",
        "B. C→G→C",
        "C. C→a→C",
        "D. C→F→C"
      ],
      "explain": "Parallel major-minor interchange.",
      "tags": [
        "modulation"
      ]
    }
  },
  {
    "id": "09-034",
    "chapter": 9,
    "type": "choice",
    "stem": "半音体系极致为什么走向无调性？",
    "answer": "B",
    "explain": "量变导致质变",
    "difficulty": 3,
    "tags": [
      "转调"
    ],
    "source": "原创",
    "options": [
      "A. 风格变化",
      "B. 半音化程度越高→调性中心越模糊→所有音平等",
      "C. 技术进步",
      "D. 个人喜好"
    ],
    "en": {
      "stem": "Why does chromaticism taken to its extreme lead to atonality?",
      "options": [
        "A. Style change",
        "B. Higher chromaticism → tonal center blurs → all tones equal",
        "C. Technical progress",
        "D. Personal preference"
      ],
      "explain": "Quantitative change leads to qualitative change.",
      "tags": [
        "modulation"
      ]
    }
  },
  {
    "id": "09-035",
    "chapter": 9,
    "type": "choice",
    "stem": "转调可以\"分级\"——局部转调vs远关系转调说明了？",
    "answer": "B",
    "explain": "调性层次说明转调的结构性",
    "difficulty": 2,
    "tags": [
      "转调"
    ],
    "source": "原创",
    "options": [
      "A. 转调难度分级",
      "B. 调性有层次：局部近关系=小结构，远关系=大结构",
      "C. 调性无层次",
      "D. 都是一样"
    ],
    "en": {
      "stem": "Modulation can be 'graded' — local vs distant modulation shows?",
      "options": [
        "A. Modulation difficulty levels",
        "B. Tonality has hierarchy: local close = small structure, distant = large structure",
        "C. No hierarchy in tonality",
        "D. All same"
      ],
      "explain": "Tonal hierarchy shows modulation's structural nature.",
      "tags": [
        "modulation"
      ]
    }
  },
  {
    "id": "09-036",
    "chapter": 9,
    "type": "choice",
    "stem": "选择哪种转调方法的依据？",
    "answer": "B",
    "explain": "技法依据距离和目的",
    "difficulty": 2,
    "tags": [
      "转调"
    ],
    "source": "原创",
    "options": [
      "A. 随便",
      "B. 距离+目的：近关系→共同和弦；远关系→减七等音/意外进行",
      "C. 自己喜好",
      "D. 调号"
    ],
    "en": {
      "stem": "Basis for choosing modulation method?",
      "options": [
        "A. Arbitrary",
        "B. Distance + purpose: close → common chord; distant → dim7 enharmonic / unprepared",
        "C. Personal preference",
        "D. Key signature"
      ],
      "explain": "Technique based on distance and purpose.",
      "tags": [
        "modulation"
      ]
    }
  },
  {
    "id": "09-037",
    "chapter": 9,
    "type": "choice",
    "stem": "五度循环转调vs半音模进转调的动力来源？",
    "answer": "B",
    "explain": "动力来源不同",
    "difficulty": 2,
    "tags": [
      "转调"
    ],
    "source": "原创",
    "options": [
      "A. 相同",
      "B. 五度循环=调性引力；半音模进=副属连锁张力",
      "C. 都一样",
      "D. 模进无动力"
    ],
    "en": {
      "stem": "Momentum source of circle-of-fifths vs chromatic sequence modulation?",
      "options": [
        "A. Same",
        "B. Circle of fifths = tonal gravity; chromatic sequence = secondary dominant chain tension",
        "C. Same",
        "D. Sequence has no momentum"
      ],
      "explain": "Different momentum sources.",
      "tags": [
        "modulation"
      ]
    }
  },
  {
    "id": "09-038",
    "chapter": 9,
    "type": "choice",
    "stem": "共同和弦必须满足？",
    "answer": "B",
    "explain": "根音在两调都有即可",
    "difficulty": 2,
    "tags": [
      "转调"
    ],
    "source": "原创",
    "options": [
      "A. 根音相同",
      "B. 在两调中都存在（根音都在两调自然音内）",
      "C. 功能相同",
      "D. 都是大三"
    ],
    "en": {
      "stem": "Common chord must satisfy?",
      "options": [
        "A. Same root",
        "B. Exists in both keys (root in natural tones of both keys)",
        "C. Same function",
        "D. Both major triads"
      ],
      "explain": "Root existing in both keys is sufficient.",
      "tags": [
        "modulation"
      ]
    }
  },
  {
    "id": "09-039",
    "chapter": 9,
    "type": "choice",
    "stem": "意外进行（直接跳新V7）的听觉效果？",
    "answer": "B",
    "explain": "意外进行的震惊感是浪漫主义标志",
    "difficulty": 2,
    "tags": [
      "转调"
    ],
    "source": "原创",
    "options": [
      "A. 自然",
      "B. 震惊、戏剧化",
      "C. 流畅",
      "D. 平稳"
    ],
    "en": {
      "stem": "Auditory effect of unprepared modulation (direct leap to new V7)?",
      "options": [
        "A. Natural",
        "B. Shocking, dramatic",
        "C. Smooth",
        "D. Stable"
      ],
      "explain": "The shock of unprepared modulation is a Romantic hallmark.",
      "tags": [
        "modulation"
      ]
    }
  },
  {
    "id": "09-040",
    "chapter": 9,
    "type": "choice",
    "stem": "勋伯格为什么放弃传统转调概念？",
    "answer": "B",
    "explain": "无调性=转调概念失效",
    "difficulty": 3,
    "tags": [
      "转调"
    ],
    "source": "原创",
    "options": [
      "A. 难写",
      "B. 无调性没有调性中心，不需要\"确立新调\"——所有音平等存在",
      "C. 过时",
      "D. 不好听"
    ],
    "en": {
      "stem": "Why did Schoenberg abandon traditional modulation concept?",
      "options": [
        "A. Hard to write",
        "B. Atonality has no tonal center — no need to 'establish new key', all tones exist equally",
        "C. Outdated",
        "D. Sounds bad"
      ],
      "explain": "Atonality = modulation concept invalidated.",
      "tags": [
        "modulation"
      ]
    }
  },
  {
    "id": "09-041",
    "chapter": 9,
    "type": "fill",
    "stem": "近关系转调：升降号差不超过__",
    "answer": "2",
    "explain": "转调知识题",
    "difficulty": 2,
    "tags": [
      "转调",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Closely related modulation: accidental difference does not exceed __",
      "answer": "2",
      "explain": "Modulation knowledge",
      "tags": [
        "modulation",
        "fill-in"
      ]
    }
  },
  {
    "id": "09-042",
    "chapter": 9,
    "type": "fill",
    "stem": "远关系转调：升降号差达到或超过__",
    "answer": "3",
    "explain": "转调知识题",
    "difficulty": 2,
    "tags": [
      "转调",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Distantly related modulation: accidental difference reaches or exceeds __",
      "answer": "3",
      "explain": "Modulation knowledge",
      "tags": [
        "modulation",
        "fill-in"
      ]
    }
  },
  {
    "id": "09-043",
    "chapter": 9,
    "type": "fill",
    "stem": "确立新调性的标志是新调的__",
    "answer": "PAC完满终止",
    "explain": "转调知识题",
    "difficulty": 2,
    "tags": [
      "转调",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Mark of establishing new tonality is the new key's __",
      "answer": "Perfect Authentic Cadence (PAC)",
      "explain": "Modulation knowledge",
      "tags": [
        "modulation",
        "fill-in"
      ]
    }
  },
  {
    "id": "09-044",
    "chapter": 9,
    "type": "fill",
    "stem": "近关系转调最常用过渡方式：__",
    "answer": "共同和弦",
    "explain": "转调知识题",
    "difficulty": 2,
    "tags": [
      "转调",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Most common transition method for closely related modulation: __",
      "answer": "common chord",
      "explain": "Modulation knowledge",
      "tags": [
        "modulation",
        "fill-in"
      ]
    }
  },
  {
    "id": "09-045",
    "chapter": 9,
    "type": "fill",
    "stem": "关系调转调基本不需要__（因为调号相同）",
    "answer": "过渡 或 变调号",
    "explain": "转调知识题",
    "difficulty": 2,
    "tags": [
      "转调",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Relative key modulation basically needs no __ (same key signature)",
      "answer": "transition or key signature change",
      "explain": "Modulation knowledge",
      "tags": [
        "modulation",
        "fill-in"
      ]
    }
  },
  {
    "id": "09-046",
    "chapter": 9,
    "type": "fill",
    "stem": "远关系转调三大方法：共同和弦+半音、__、__",
    "answer": "减七等音重解 属七三全音替代",
    "explain": "转调知识题",
    "difficulty": 2,
    "tags": [
      "转调",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Three methods for distant modulation: common chord + chromatic, __, __",
      "answer": "diminished seventh enharmonic reinterpretation, dominant seventh tritone substitution",
      "explain": "Modulation knowledge",
      "tags": [
        "modulation",
        "fill-in"
      ]
    }
  },
  {
    "id": "09-047",
    "chapter": 9,
    "type": "fill",
    "stem": "减七和弦等音转调原理：减七每__半音一个根音",
    "answer": "3",
    "explain": "转调知识题",
    "difficulty": 2,
    "tags": [
      "转调",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Principle of diminished seventh enharmonic modulation: one new root every __ semitones",
      "answer": "3",
      "explain": "Modulation knowledge",
      "tags": [
        "modulation",
        "fill-in"
      ]
    }
  },
  {
    "id": "09-048",
    "chapter": 9,
    "type": "fill",
    "stem": "属七三全音替代原理：三全音__对称",
    "answer": "倒置",
    "explain": "转调知识题",
    "difficulty": 2,
    "tags": [
      "转调",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Principle of dominant seventh tritone substitution: tritone __ symmetry",
      "answer": "inversion",
      "explain": "Modulation knowledge",
      "tags": [
        "modulation",
        "fill-in"
      ]
    }
  },
  {
    "id": "09-049",
    "chapter": 9,
    "type": "fill",
    "stem": "意外进行=无过渡直接跳到新调的__",
    "answer": "V7 或 属七",
    "explain": "转调知识题",
    "difficulty": 2,
    "tags": [
      "转调",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Unprepared modulation = directly leaping to new key's __ without transition",
      "answer": "V7 or dominant seventh",
      "explain": "Modulation knowledge",
      "tags": [
        "modulation",
        "fill-in"
      ]
    }
  },
  {
    "id": "09-050",
    "chapter": 9,
    "type": "fill",
    "stem": "调性布局=作品各部分__的整体设计",
    "answer": "调性",
    "explain": "转调知识题",
    "difficulty": 2,
    "tags": [
      "转调",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Tonal plan = overall design of __ for each section of a work",
      "answer": "tonality",
      "explain": "Modulation knowledge",
      "tags": [
        "modulation",
        "fill-in"
      ]
    }
  },
  {
    "id": "09-051",
    "chapter": 9,
    "type": "fill",
    "stem": "奏鸣曲式调性布局：呈示主调+属调，发展__，再现回主调",
    "answer": "多调 或 不稳定",
    "explain": "转调知识题",
    "difficulty": 2,
    "tags": [
      "转调",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Sonata form tonal plan: exposition tonic + dominant, development __, recapitulation back to tonic",
      "answer": "multiple keys or unstable",
      "explain": "Modulation knowledge",
      "tags": [
        "modulation",
        "fill-in"
      ]
    }
  },
  {
    "id": "09-052",
    "chapter": 9,
    "type": "fill",
    "stem": "五度循环转调序列例子：C→__→__→A",
    "answer": "G D",
    "explain": "转调知识题",
    "difficulty": 2,
    "tags": [
      "转调",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Example of circle-of-fifths sequence: C→__→__→A",
      "answer": "G, D",
      "explain": "Modulation knowledge",
      "tags": [
        "modulation",
        "fill-in"
      ]
    }
  },
  {
    "id": "09-053",
    "chapter": 9,
    "type": "fill",
    "stem": "半音模进快速转调原理：每步都用__建立临时调性",
    "answer": "副属V/x→x",
    "explain": "转调知识题",
    "difficulty": 2,
    "tags": [
      "转调",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Principle of rapid chromatic sequence modulation: each step uses __ to establish temporary tonality",
      "answer": "secondary dominant V/x→x",
      "explain": "Modulation knowledge",
      "tags": [
        "modulation",
        "fill-in"
      ]
    }
  },
  {
    "id": "09-054",
    "chapter": 9,
    "type": "fill",
    "stem": "转调与离调核心区别：转调__新调性，离调__",
    "answer": "确立 不确立",
    "explain": "转调知识题",
    "difficulty": 2,
    "tags": [
      "转调",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Core difference between modulation and tonicization: modulation __ new tonality, tonicization __",
      "answer": "establishes, does not establish",
      "explain": "Modulation knowledge",
      "tags": [
        "modulation",
        "fill-in"
      ]
    }
  },
  {
    "id": "09-055",
    "chapter": 9,
    "type": "fill",
    "stem": "转调与调式变换区别：转调换__，调式变换__不变",
    "answer": "根音 根音",
    "explain": "转调知识题",
    "difficulty": 2,
    "tags": [
      "转调",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Difference between modulation and mode change: modulation changes __, mode change keeps __ unchanged",
      "answer": "root, root",
      "explain": "Modulation knowledge",
      "tags": [
        "modulation",
        "fill-in"
      ]
    }
  },
  {
    "id": "09-056",
    "chapter": 9,
    "type": "fill",
    "stem": "瓦格纳\"无终旋律\"的核心：连续__没有明确终点",
    "answer": "转调",
    "explain": "转调知识题",
    "difficulty": 2,
    "tags": [
      "转调",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Core of Wagner's 'endless melody': continuous __ with no clear endpoint",
      "answer": "modulation",
      "explain": "Modulation knowledge",
      "tags": [
        "modulation",
        "fill-in"
      ]
    }
  },
  {
    "id": "09-057",
    "chapter": 9,
    "type": "fill",
    "stem": "同主音大小调转调的关键桥：__（大小调V相同）",
    "answer": "V 或 属和弦",
    "explain": "转调知识题",
    "difficulty": 2,
    "tags": [
      "转调",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Key bridge for parallel major-minor modulation: __ (major and minor V are the same)",
      "answer": "V or dominant chord",
      "explain": "Modulation knowledge",
      "tags": [
        "modulation",
        "fill-in"
      ]
    }
  },
  {
    "id": "09-058",
    "chapter": 9,
    "type": "fill",
    "stem": "远关系转调困难根本原因：两调__极少",
    "answer": "共同和弦",
    "explain": "转调知识题",
    "difficulty": 2,
    "tags": [
      "转调",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Root cause of distant modulation difficulty: extremely few __ between the two keys",
      "answer": "common chords",
      "explain": "Modulation knowledge",
      "tags": [
        "modulation",
        "fill-in"
      ]
    }
  },
  {
    "id": "09-059",
    "chapter": 9,
    "type": "fill",
    "stem": "转调功能保留原则：选两调中__相同的共同和弦",
    "answer": "功能",
    "explain": "转调知识题",
    "difficulty": 2,
    "tags": [
      "转调",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Modulation function preservation principle: select common chords with same __ in both keys",
      "answer": "function",
      "explain": "Modulation knowledge",
      "tags": [
        "modulation",
        "fill-in"
      ]
    }
  },
  {
    "id": "09-060",
    "chapter": 9,
    "type": "fill",
    "stem": "调性心理学：再现部回主调让听众获得__的满足",
    "answer": "回家 或 解决",
    "explain": "转调知识题",
    "difficulty": 2,
    "tags": [
      "转调",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Tonal psychology: recapitulation returns to tonic giving listeners satisfaction of __",
      "answer": "homecoming or resolution",
      "explain": "Modulation knowledge",
      "tags": [
        "modulation",
        "fill-in"
      ]
    }
  },
  {
    "id": "09-061",
    "chapter": 9,
    "type": "fill",
    "stem": "调性模糊≠调性__（消失/不清晰）",
    "answer": "不清晰",
    "explain": "转调知识题",
    "difficulty": 2,
    "tags": [
      "转调",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Tonal ambiguity ≠ tonality __ (disappears / unclear)",
      "answer": "is unclear",
      "explain": "Modulation knowledge",
      "tags": [
        "modulation",
        "fill-in"
      ]
    }
  },
  {
    "id": "09-062",
    "chapter": 9,
    "type": "fill",
    "stem": "浪漫时期转调特点：远关系+意外进行+__",
    "answer": "减七等音 或 连续转调",
    "explain": "转调知识题",
    "difficulty": 2,
    "tags": [
      "转调",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Romantic modulation characteristics: distant related + unprepared + __",
      "answer": "diminished seventh enharmonic or continuous modulation",
      "explain": "Modulation knowledge",
      "tags": [
        "modulation",
        "fill-in"
      ]
    }
  },
  {
    "id": "09-063",
    "chapter": 9,
    "type": "fill",
    "stem": "C→G转调好的共同和弦：Dm（C的ii=G的__）",
    "answer": "iv",
    "explain": "转调知识题",
    "difficulty": 2,
    "tags": [
      "转调",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Good common chord for C→G modulation: Dm (C's ii = G's __)",
      "answer": "iv",
      "explain": "Modulation knowledge",
      "tags": [
        "modulation",
        "fill-in"
      ]
    }
  },
  {
    "id": "09-064",
    "chapter": 9,
    "type": "fill",
    "stem": "半音转调张力更大原因：引入__增加额外张力",
    "answer": "变化音",
    "explain": "转调知识题",
    "difficulty": 2,
    "tags": [
      "转调",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Chromatic modulation has more tension because it introduces __ for extra tension",
      "answer": "accidentals",
      "explain": "Modulation knowledge",
      "tags": [
        "modulation",
        "fill-in"
      ]
    }
  },
  {
    "id": "09-065",
    "chapter": 9,
    "type": "fill",
    "stem": "近关系转调应用场景：__之间色彩对比",
    "answer": "乐段",
    "explain": "转调知识题",
    "difficulty": 2,
    "tags": [
      "转调",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Application scenario for closely related modulation: color contrast between __",
      "answer": "sections",
      "explain": "Modulation knowledge",
      "tags": [
        "modulation",
        "fill-in"
      ]
    }
  },
  {
    "id": "09-066",
    "chapter": 9,
    "type": "fill",
    "stem": "远关系转调应用场景：__部戏剧性展开",
    "answer": "发展",
    "explain": "转调知识题",
    "difficulty": 2,
    "tags": [
      "转调",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Application scenario for distantly related modulation: dramatic development in the __ section",
      "answer": "development",
      "explain": "Modulation knowledge",
      "tags": [
        "modulation",
        "fill-in"
      ]
    }
  },
  {
    "id": "09-067",
    "chapter": 9,
    "type": "fill",
    "stem": "转调三步骤：离开原调→__→确立新调",
    "answer": "执行过渡",
    "explain": "转调知识题",
    "difficulty": 2,
    "tags": [
      "转调",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Three modulation steps: leave original key → __ → establish new key",
      "answer": "execute transition",
      "explain": "Modulation knowledge",
      "tags": [
        "modulation",
        "fill-in"
      ]
    }
  },
  {
    "id": "09-068",
    "chapter": 9,
    "type": "fill",
    "stem": "调性模糊的现代用法：故意让调性__",
    "answer": "不清晰",
    "explain": "转调知识题",
    "difficulty": 2,
    "tags": [
      "转调",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Modern use of tonal ambiguity: intentionally make tonality __",
      "answer": "unclear",
      "explain": "Modulation knowledge",
      "tags": [
        "modulation",
        "fill-in"
      ]
    }
  },
  {
    "id": "09-069",
    "chapter": 9,
    "type": "fill",
    "stem": "调性的连续光谱：近关系→远关系→调性模糊→__",
    "answer": "无调性",
    "explain": "转调知识题",
    "difficulty": 2,
    "tags": [
      "转调",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Continuous spectrum of tonality: closely related → distant related → tonal ambiguity → __",
      "answer": "atonality",
      "explain": "Modulation knowledge",
      "tags": [
        "modulation",
        "fill-in"
      ]
    }
  },
  {
    "id": "09-070",
    "chapter": 9,
    "type": "fill",
    "stem": "转调技法选择依据：__+__",
    "answer": "距离 目的",
    "explain": "转调知识题",
    "difficulty": 2,
    "tags": [
      "转调",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Basis for choosing modulation technique: __ + __",
      "answer": "distance, purpose",
      "explain": "Modulation knowledge",
      "tags": [
        "modulation",
        "fill-in"
      ]
    }
  },
  {
    "id": "09-071",
    "chapter": 9,
    "type": "fill",
    "stem": "五度循环转调听感：__攀升",
    "answer": "向上",
    "explain": "转调知识题",
    "difficulty": 2,
    "tags": [
      "转调",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Sound of circle-of-fifths modulation: __ climbing",
      "answer": "upward",
      "explain": "Modulation knowledge",
      "tags": [
        "modulation",
        "fill-in"
      ]
    }
  },
  {
    "id": "09-072",
    "chapter": 9,
    "type": "fill",
    "stem": "共同和弦的必要条件：根音在两调中都__",
    "answer": "存在",
    "explain": "转调知识题",
    "difficulty": 2,
    "tags": [
      "转调",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Necessary condition for common chord: root must __ in both keys",
      "answer": "exist",
      "explain": "Modulation knowledge",
      "tags": [
        "modulation",
        "fill-in"
      ]
    }
  },
  {
    "id": "09-073",
    "chapter": 9,
    "type": "fill",
    "stem": "调性层次：局部近关系=小结构，远关系=__结构",
    "answer": "大",
    "explain": "转调知识题",
    "difficulty": 2,
    "tags": [
      "转调",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Tonal hierarchy: local close = small structure, distant related = __ structure",
      "answer": "large",
      "explain": "Modulation knowledge",
      "tags": [
        "modulation",
        "fill-in"
      ]
    }
  },
  {
    "id": "09-074",
    "chapter": 9,
    "type": "fill",
    "stem": "勋伯格放弃传统转调因为无调性不需要__",
    "answer": "确立新调性",
    "explain": "转调知识题",
    "difficulty": 2,
    "tags": [
      "转调",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Schoenberg abandoned traditional modulation because atonality needs no __",
      "answer": "establishing new tonality",
      "explain": "Modulation knowledge",
      "tags": [
        "modulation",
        "fill-in"
      ]
    }
  },
  {
    "id": "09-075",
    "chapter": 9,
    "type": "fill",
    "stem": "调性和声的终极意义：调性赋予音乐__和方向",
    "answer": "结构",
    "explain": "转调知识题",
    "difficulty": 2,
    "tags": [
      "转调",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Ultimate meaning of tonal harmony: tonality gives music __ and direction",
      "answer": "structure",
      "explain": "Modulation knowledge",
      "tags": [
        "modulation",
        "fill-in"
      ]
    }
  },
  {
    "id": "09-076",
    "chapter": 9,
    "type": "analysis",
    "stem": "转调确立新调性的PAC为何是\"必要条件\"——从听众感知心理学分析。",
    "answer": "听众对调性的感知需要\"锚点\"：(1) 主音出现频率高；(2) 属→主的引力循环清晰；(3) PAC是\"循环结束\"的信号。PAC原位V→I+旋律落主音，完美满足这三点。没有PAC，听众会认为你在\"借调\"或\"跑调\"，而不是确立新调性。就像演讲必须有\"总结语\"才能让听众明白你讲完了。",
    "difficulty": 2,
    "tags": [
      "转调",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "Why is PAC for establishing new tonality a 'necessary condition' — from listener perception psychology.",
      "answer": "Listeners need 'anchors' for tonal perception: (1) tonic appears frequently; (2) dominant→tonic gravity cycle is clear; (3) PAC is the 'cycle end' signal. PAC in root position V→I + melody landing on tonic perfectly satisfies all three. Without PAC, listeners think you're 'borrowing a key' or 'out of tune', not establishing new tonality. Like a speech must have a 'concluding sentence' for listeners to understand you're done.",
      "tags": [
        "modulation",
        "analysis"
      ]
    }
  },
  {
    "id": "09-077",
    "chapter": 9,
    "type": "analysis",
    "stem": "近关系vs远关系转调的\"情感距离\"——为什么远关系更戏剧性。",
    "answer": "近关系（差0-2升降号）：根音距离近（五度、三度等），共同和弦多，听众容易跟上，效果是\"微妙的色彩变化\"。远关系（差3+升降号）：根音距离远，共同和弦极少，过渡需要技巧，效果是\"戏剧性冲击\"。情感距离和调性距离成正比：转得越远，情感跳跃越大。",
    "difficulty": 2,
    "tags": [
      "转调",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "'Emotional distance' of closely related vs distantly related modulation — why distant is more dramatic.",
      "answer": "Closely related (0-2 accidental difference): roots are close (fifths, thirds, etc.), many common chords, listeners can easily follow, effect is 'subtle color change'. Distant related (3+ accidental difference): roots are far apart, extremely few common chords, transition requires technique, effect is 'dramatic impact'. Emotional distance is proportional to tonal distance: the farther you modulate, the bigger the emotional leap.",
      "tags": [
        "modulation",
        "analysis"
      ]
    }
  },
  {
    "id": "09-078",
    "chapter": 9,
    "type": "analysis",
    "stem": "减七和弦等音转调成为\"万能钥匙\"的数学原理。",
    "answer": "减七和弦=小三+小三+小三+小三=完全对称。每3半音可以向上得到一个新根音：Cdim7→Eb→Gb→A→C。所以一个减七可以等音写成4种根音，每种都是某调的vii°7。转调时选目标调的vii°7根音位置即可。完全对称性=万能桥梁。",
    "difficulty": 2,
    "tags": [
      "转调",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "Mathematical principle: why diminished seventh enharmonic modulation is a 'master key'.",
      "answer": "Diminished seventh = minor third + minor third + minor third + minor third = fully symmetric. Every 3 semitones upward gives a new root: Cdim7 → Eb → Gb → A → C. So one dim7 can be enharmonically written as 4 different roots, each being vii°7 of some key. When modulating, choose the vii°7 root position of the target key. Full symmetry = universal bridge.",
      "tags": [
        "modulation",
        "analysis"
      ]
    }
  },
  {
    "id": "09-079",
    "chapter": 9,
    "type": "analysis",
    "stem": "意外进行（直接跳新V7）为什么特别有\"震惊\"效果。",
    "answer": "因为听众被训练成\"预期转调有过渡\"（古典传统）。当你突然跳到新调的V7，打破了预期。震惊大小取决于两调距离：C→G（近）意外进行震惊小；C→F#（远）意外进行震惊大。瓦格纳《特里斯坦》中连续使用意外进行制造\"悬而未决\"的戏剧性。",
    "difficulty": 2,
    "tags": [
      "转调",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "Why does unprepared modulation (direct leap to new V7) have such a 'shocking' effect.",
      "answer": "Because listeners are trained to 'expect transitions in modulation' (Classical tradition). When you suddenly leap to the new key's V7, you break expectations. Shock size depends on distance between keys: C→G (close) unprepared modulation has small shock; C→F# (distant) unprepared modulation has big shock. Wagner's Tristan uses continuous unprepared modulations to create 'unresolved' drama.",
      "tags": [
        "modulation",
        "analysis"
      ]
    }
  },
  {
    "id": "09-080",
    "chapter": 9,
    "type": "analysis",
    "stem": "调性心理学中\"再现部回主调\"为什么带来强烈满足。",
    "answer": "整个奏鸣曲式的调性旅程是\"离开-探索-回归\"的心理原型。发展部在多个非主调间徘徊，听众一直在\"找回家的路\"。再现部回主调，满足了\"回家\"的深层心理需求——就像奥德赛回到伊萨卡。这种\"游子归家\"的满足感是奏鸣曲式的情感核心。",
    "difficulty": 2,
    "tags": [
      "转调",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "Tonal psychology: why 'recapitulation returns to tonic' brings strong satisfaction.",
      "answer": "The entire sonata form tonal journey is the psychological archetype of 'departure-exploration-return'. The development section wanders through multiple non-tonic keys; listeners are constantly 'looking for the way home'. The recapitulation returning to tonic satisfies the deep psychological need for 'homecoming' — like Odysseus returning to Ithaca. This 'homecoming' satisfaction is the emotional core of sonata form.",
      "tags": [
        "modulation",
        "analysis"
      ]
    }
  },
  {
    "id": "09-081",
    "chapter": 9,
    "type": "analysis",
    "stem": "瓦格纳\"无终旋律\"对转调理论的革命——为什么他要消灭明确转调？",
    "answer": "传统转调：确立A调→过渡→确立B调，调性有明确边界。瓦格纳：连续转调，没有任何调性被确立超过几小节，听众始终处于\"调性滑动\"状态。这创造了\"无尽的渴望\"的情感——永远在走，永远到不了。《特里斯坦》的\"半音动机\"就是这种手法的极致，宣告了调性和声的终结开端。",
    "difficulty": 2,
    "tags": [
      "转调",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "Wagner's 'endless melody' revolution on modulation theory — why eliminate clear modulations?",
      "answer": "Traditional modulation: establish key A → transition → establish key B, tonality has clear boundaries. Wagner: continuous modulation, no tonality established for more than a few bars; listeners are always in a state of 'tonal sliding'. This creates the emotion of 'endless longing' — always walking, never arriving. The 'chromatic motif' in Tristan is the extreme of this technique, signaling the beginning of tonal harmony's end.",
      "tags": [
        "modulation",
        "analysis"
      ]
    }
  },
  {
    "id": "09-082",
    "chapter": 9,
    "type": "analysis",
    "stem": "半音体系极致必然走向无调性的数学证明。",
    "answer": "自然调式7个半音，主音/属音/下属音占高频，调性中心突出。加入变化音（副属/变和弦/借用）后，可用音增加到12个半音，主音出现频率相对降低。当所有12个半音出现频率接近相等时，调性中心消失——这就是无调性。量变（可用音数量）导致质变（调性消失）。",
    "difficulty": 2,
    "tags": [
      "转调",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "Mathematical proof: why chromaticism taken to extreme inevitably leads to atonality.",
      "answer": "Diatonic modes have 7 semitones; tonic/dominant/subdominant occupy high frequency, tonal center prominent. After adding accidentals (secondary dominant/altered chords/borrowings), available tones increase to 12 semitones; tonic frequency decreases relatively. When all 12 semitone frequencies approach equality, tonal center disappears — that is atonality. Quantitative change (number of available tones) leads to qualitative change (tonality disappears).",
      "tags": [
        "modulation",
        "analysis"
      ]
    }
  },
  {
    "id": "09-083",
    "chapter": 9,
    "type": "analysis",
    "stem": "共同和弦过渡转调的\"自然感\"——为什么两调都有的和弦是最佳桥梁。",
    "answer": "共同和弦在两调中都\"合理\"存在：听众听到它时，不会觉得它\"属于哪个调\"，而是模糊地带。这个模糊性就是过渡的必要条件——它让听众在不知不觉中从A调到B调，\"没有感觉就转了\"。如果没有共同和弦，转调就像\"硬切\"，会很突兀。",
    "difficulty": 2,
    "tags": [
      "转调",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "The 'naturalness' of common chord modulation — why chords shared by both keys are the best bridge.",
      "answer": "Common chords 'reasonably' exist in both keys: when listeners hear them, they don't feel it 'belongs to which key', but a fuzzy zone. This fuzziness is the necessary condition for transition — it lets listeners unknowingly move from key A to key B, 'modulating without feeling it'. Without common chords, modulation is like a 'hard cut', sounding abrupt.",
      "tags": [
        "modulation",
        "analysis"
      ]
    }
  },
  {
    "id": "09-084",
    "chapter": 9,
    "type": "analysis",
    "stem": "属七三全音替代转调的\"镜像对称\"原理。",
    "answer": "一个属七的三全音（如G7的B-F）是6半音；另一个属七的三全音（如D7的F#-C）也是6半音。G7→D7的根音差五度。三全音B-F和F#-C合起来是B-C-D-F-F#...实际上G7可以等音变换写成D7（把B当成C♭，F当成E#）。这种镜像对称是五度循环的内部结构。",
    "difficulty": 2,
    "tags": [
      "转调",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "'Mirror symmetry' principle of dominant seventh tritone substitution modulation.",
      "answer": "One dominant seventh's tritone (e.g., G7's B-F) is 6 semitones; another dominant seventh's tritone (e.g., D7's F#-C) is also 6 semitones. The root difference between G7→D7 is a fifth. Tritones B-F and F#-C together make B-C-D-F-F#... actually G7 can be enharmonically transformed into D7 (treat B as C♭, F as E#). This mirror symmetry is the internal structure of the circle of fifths.",
      "tags": [
        "modulation",
        "analysis"
      ]
    }
  },
  {
    "id": "09-085",
    "chapter": 9,
    "type": "analysis",
    "stem": "半音模进转调与调性和声体系的内在矛盾。",
    "answer": "半音模进每个步骤都是副属V/x→x，x比前一个根音上移/下移半音。这意味着调性在\"滑动\"：C→A7→Dm→G7→Cm→... 传统调性需要稳定的中心，但半音模进让中心不断移动。这是调性体系内部的\"自我瓦解\"——用调性的\"基本单位\"（V→I）来连续破坏调性中心。",
    "difficulty": 2,
    "tags": [
      "转调",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "Internal contradiction between chromatic sequence modulation and tonal harmony system.",
      "answer": "Each step of a chromatic sequence is secondary dominant V/x→x, with x half-step above/below the previous root. This means tonality is 'sliding': C→A7→Dm→G7→Cm→... Traditional tonality needs a stable center, but chromatic sequences make centers constantly shift. This is tonal system's 'self-destruction' — using tonality's 'basic unit' (V→I) to continuously destroy the tonal center.",
      "tags": [
        "modulation",
        "analysis"
      ]
    }
  },
  {
    "id": "09-086",
    "chapter": 9,
    "type": "analysis",
    "stem": "浪漫时期偏爱远关系转调的情感原因。",
    "answer": "古典时期追求\"平衡\"和\"清晰\"，近关系转调足够。浪漫时期追求\"对比\"和\"激情\"——就像文学中从安静描写突然跳到激烈冲突。远关系转调的震惊效果完美契合浪漫派\"情感风暴\"的表达需求。肖邦、李斯特、瓦格纳的晚期作品中远关系转调成为标配。",
    "difficulty": 2,
    "tags": [
      "转调",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "Emotional reason Romantic period favored distantly related modulation.",
      "answer": "Classical period pursued 'balance' and 'clarity'; closely related modulation was sufficient. Romantic period pursued 'contrast' and 'passion' — like literature suddenly jumping from quiet description to intense conflict. The shocking effect of distant modulation perfectly matched Romantic 'emotional storm' expression needs. Chopin, Liszt, Wagner's late works made distant modulation standard.",
      "tags": [
        "modulation",
        "analysis"
      ]
    }
  },
  {
    "id": "09-087",
    "chapter": 9,
    "type": "analysis",
    "stem": "同主音大小调转调的特殊魅力——为什么C→c比C→a更有色彩？",
    "answer": "C→a是关系调转调（调号相同，和弦几乎共用），转调几乎\"无痕迹\"，微妙柔和。C→c是同主调转调，根音相同但和弦性质差异大，V是唯一共同和弦，过渡更明显。\"同一个根音下的性格突变\"（C大→c小）带来的情感冲击比\"换了根音的同一性格\"（C大→a小）更强。",
    "difficulty": 2,
    "tags": [
      "转调",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "Special charm of parallel major-minor modulation — why C→c is more colorful than C→a?",
      "answer": "C→a is relative key modulation (same key signature, almost all chords shared), modulation is almost 'traces-less', subtle and gentle. C→c is parallel modulation: same root but chord qualities differ greatly; V is the only common chord, transition is more noticeable. 'Sudden personality change under the same root' (C major → C minor) brings stronger emotional impact than 'same personality with different root' (C major → A minor).",
      "tags": [
        "modulation",
        "analysis"
      ]
    }
  },
  {
    "id": "09-088",
    "chapter": 9,
    "type": "analysis",
    "stem": "转调技法选择的\"理性决策树\"——如何为两个调选择最佳转调方法？",
    "answer": "Step1：计算两调升降号差→判断近/远。Step2：近关系→找共同和弦（下属功能组最安全）。Step3：远关系→检查是否有减七等音可能（Bdim7→Ddim7→Fdim7→G#dim7覆盖很多调）。Step4：如果有戏剧需求→考虑意外进行。Step5：如果需要流畅→共同和弦+半音过渡。",
    "difficulty": 2,
    "tags": [
      "转调",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "'Rational decision tree' for choosing modulation technique — how to select the best method between two keys.",
      "answer": "Step 1: Calculate key signature difference → determine close/distant. Step 2: Close → find common chord (subdominant function group safest). Step 3: Distant → check dim7 enharmonic possibility (Bdim7→Ddim7→Fdim7→G#dim7 covers many keys). Step 4: If dramatic effect needed → consider unprepared modulation. Step 5: If smoothness needed → common chord + chromatic transition.",
      "tags": [
        "modulation",
        "analysis"
      ]
    }
  },
  {
    "id": "09-089",
    "chapter": 9,
    "type": "analysis",
    "stem": "调性和声理论中\"调性\"的哲学困境——它既是稳定框架又在不断解构自己。",
    "answer": "调性框架：T-S-D-T循环，提供可理解的结构。但框架内部的半音化（副属、变和弦、借用、转调）不断增加张力，最终张力大到遮蔽了框架本身。这就像\"梯子被自己拆了\"——半音化是调性和声的巅峰技法，但它最终导致了调性的瓦解（勋伯格无调性）。这是所有艺术形式的宿命。",
    "difficulty": 2,
    "tags": [
      "转调",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "Philosophical dilemma of 'tonality' in tonal harmony — stable framework yet constantly deconstructing itself.",
      "answer": "Tonal framework: T-S-D-T cycle, providing understandable structure. But internal chromaticism (secondary dominant, altered chords, borrowings, modulation) constantly adds tension, until tension obscures the framework itself. It's like 'a ladder dismantling itself' — chromaticism is tonal harmony's peak technique, but it ultimately leads to tonality's collapse (Schoenberg's atonality). This is the fate of all art forms.",
      "tags": [
        "modulation",
        "analysis"
      ]
    }
  },
  {
    "id": "09-090",
    "chapter": 9,
    "type": "analysis",
    "stem": "五度循环转调（C→G→D→A）的\"上升感\"为什么比半音模进更稳定？",
    "answer": "五度循环是根音最稳定的关系（属→主），每一步都是\"引力方向\"。半音模进每个步骤也是属→主，但根音是半音变化（更不稳定）。五度循环的上升感是\"有方向的攀升\"，半音模进的感觉是\"没有方向的漂移\"。前者导向稳定，后者导向模糊。",
    "difficulty": 2,
    "tags": [
      "转调",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "Why does circle-of-fifths modulation feel more stable than chromatic sequences?",
      "answer": "Circle of fifths is the most stable root relationship (dominant→tonic); each step is in the 'gravity direction'. Chromatic sequences are also dominant→tonic each step, but with half-step root changes (more unstable). Circle of fifths creates 'directional climbing'; chromatic sequences feel like 'directionless drifting'. The former leads to stability; the latter leads to ambiguity.",
      "tags": [
        "modulation",
        "analysis"
      ]
    }
  },
  {
    "id": "09-091",
    "chapter": 9,
    "type": "analysis",
    "stem": "调性布局与文学叙事结构的对应关系（奏鸣曲式的\"起承转合\"）。",
    "answer": "呈示部主调+属调=起（确立主调）+承（引入对比）。发展部多调转调=转（冲突展开、情节发展）。再现部回主调=合（回归、解决、收束）。调性布局就是音乐版的叙事结构，转调就是情节转折。贝多芬的奏鸣曲式最完美地体现了这种对应。",
    "difficulty": 2,
    "tags": [
      "转调",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "Correspondence between tonal plan and literary narrative structure (sonata form's four-act structure).",
      "answer": "Exposition tonic + dominant = Qi (establish tonic) + Cheng (introduce contrast). Development multiple-key modulation = Zhuan (conflict unfolding, plot development). Recapitulation back to tonic = He (return, resolution, conclusion). Tonal plan is music's version of narrative structure; modulation is the plot twist. Beethoven's sonata form perfectly embodies this correspondence.",
      "tags": [
        "modulation",
        "analysis"
      ]
    }
  },
  {
    "id": "09-092",
    "chapter": 9,
    "type": "analysis",
    "stem": "勋伯格为什么认为\"调性和声必然走向无调性\"？",
    "answer": "勋伯格是第一个明确提出的，但瓦格纳已经在实践。逻辑链：(1) 调性的核心是T→D→T循环；(2) 半音化用V/x→x增强局部引力；(3) 所有x都是临时主，每个都短暂成立调性；(4) 最后没有一个调性足够\"长\"确立自己；(5) 所有音平等——无调性。这是逻辑的必然，不是个人喜好。",
    "difficulty": 2,
    "tags": [
      "转调",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "Why did Schoenberg believe 'tonal harmony inevitably leads to atonality'?",
      "answer": "Schoenberg was the first to clearly state this, but Wagner was already practicing it. Logical chain: (1) Core of tonality is T→D→T cycle; (2) Chromaticism uses V/x→x to enhance local gravity; (3) All x are temporary tonics, each briefly establishes tonality; (4) Ultimately no tonality is 'long enough' to establish itself; (5) All tones equal — atonality. This is logical necessity, not personal preference.",
      "tags": [
        "modulation",
        "analysis"
      ]
    }
  },
  {
    "id": "09-093",
    "chapter": 9,
    "type": "analysis",
    "stem": "远关系转调\"共同和弦+半音过渡\"的具体操作（C→F#）。",
    "answer": "C→F#升降差6，远关系。操作：(1) C→V/ii（A7），A7中的G#→半音过渡→(2) 这个G#就是F#大调的VII；(3) 继续V/iii（B7）→B7中的A#→半音→(4) F#大调V/C#→PAC确立F#。每步用副属+半音滑动，绕过远关系障碍。",
    "difficulty": 2,
    "tags": [
      "转调",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "Specific operation of distant modulation 'common chord + chromatic transition' (C→F#).",
      "answer": "C→F# has 6 accidental difference, distant related. Operation: (1) C→V/ii (A7), G# in A7 → chromatic transition → (2) this G# is F# major's VII; (3) Continue V/iii (B7) → A# in B7 → chromatic → (4) F# major V/C# → PAC establishes F#. Each step uses secondary dominant + chromatic slide to bypass distant modulation obstacles.",
      "tags": [
        "modulation",
        "analysis"
      ]
    }
  },
  {
    "id": "09-094",
    "chapter": 9,
    "type": "analysis",
    "stem": "转调中的\"调性层次\"——大调性包含小调性的嵌套。",
    "answer": "例：C大调 主调→转G大调（发展部主调）→G大调中转D大调（发展部的发展部）→再回到G→再回到C。这是\"调性套娃\"——大调性包含小调性，小调性包含更小调性。就像小说有主线，主线中有支线，支线中还有插曲。调性层次让音乐结构更丰富立体。",
    "difficulty": 2,
    "tags": [
      "转调",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "'Tonal hierarchy' in modulation — major tonality containing nested minor tonalities.",
      "answer": "Example: C major tonic → modulate to G major (development section tonic) → within G major modulate to D major (development of development) → back to G → back to C. This is 'tonal matryoshka' — major containing minor, minor containing smaller. Like a novel with main plot, subplots, and episodes within subplots. Tonal hierarchy makes musical structure richer and more three-dimensional.",
      "tags": [
        "modulation",
        "analysis"
      ]
    }
  },
  {
    "id": "09-095",
    "chapter": 9,
    "type": "analysis",
    "stem": "调性心理学：为什么\"属调\"是最常用的转调目标？",
    "answer": "因为属调（C→G）与主调的关系是最核心的\"调性引力\"方向：主调中属功能（D）直接指向主（T），属调本身就是\"主调的属\"。听众听到G大调时，潜意识里知道\"这是C大调的V\"，随时\"想\"回到C大调。这种\"想回去\"的张力让属调转调特别稳定且有\"回家\"的期待。",
    "difficulty": 2,
    "tags": [
      "转调",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "Tonal psychology: why 'dominant key' is the most common modulation target?",
      "answer": "Because dominant (C→G) is the most core 'tonal gravity' direction with tonic: dominant function (D) in tonic directly points to tonic (T); dominant key itself is 'the dominant of tonic'. When listeners hear G major, they subconsciously know 'this is C major's V', and always 'want' to return to C. This 'want to go back' tension makes dominant modulation especially stable with 'homecoming' anticipation.",
      "tags": [
        "modulation",
        "analysis"
      ]
    }
  },
  {
    "id": "09-096",
    "chapter": 9,
    "type": "analysis",
    "stem": "意外进行在电影配乐中的现代用法——\"突然变调\"制造的效果。",
    "answer": "电影配乐中，意外进行（突然跳到新调）用于制造\"(发现真相)的震惊\"、\"(角色死亡)的错愕\"、\"(环境突变)的意外\"。比如《星球大战》中Darth Vader登场时的突然低音跳跃+转调，就是意外进行的效果。现代配乐继承了浪漫时期的戏剧性转调手法。",
    "difficulty": 2,
    "tags": [
      "转调",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "Modern use of unprepared modulation in film scoring — effects created by 'sudden key change'.",
      "answer": "In film scoring, unprepared modulation (sudden leap to new key) is used to create 'shock of discovery', 'astonishment at character death', 'surprise of environmental change'. For example, the sudden bass leap + modulation when Darth Vader appears in Star Wars is an unprepared modulation effect. Modern scoring inherits Romantic dramatic modulation techniques.",
      "tags": [
        "modulation",
        "analysis"
      ]
    }
  },
  {
    "id": "09-097",
    "chapter": 9,
    "type": "analysis",
    "stem": "调性模糊音乐（印象派）中，转调是否还存在？",
    "answer": "调性模糊音乐中\"确立新调性\"的PAC不再出现，但调性中心在不断漂移。这更像是\"调性的渐变\"而非传统转调。德彪西的《月光》中，调性从Db渐变到F#，过程流畅无痕迹。这种\"无边界的调性流动\"是印象派对传统转调的进化——有调性感，但没有明确的\"转\"的瞬间。",
    "difficulty": 2,
    "tags": [
      "转调",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "Does modulation still exist in tonally ambiguous music (Impressionism)?",
      "answer": "In tonally ambiguous music, PAC for 'establishing new tonality' no longer appears, but tonal centers continuously drift. This is more like 'tonal gradation' than traditional modulation. Debussy's Clair de Lune gradually shifts tonality from Db to F# — the process is smooth with no trace. This 'boundary-less tonal flow' is Impressionism's evolution of traditional modulation — with tonal color but no clear 'moment of modulation'.",
      "tags": [
        "modulation",
        "analysis"
      ]
    }
  },
  {
    "id": "09-098",
    "chapter": 9,
    "type": "analysis",
    "stem": "转调技法在爵士乐中的演变——爵士\"调式混合\"如何超越传统转调。",
    "answer": "传统爵士中\"转调\"（Change）是调性和声的延续——II-V-I循环就是功能循环的简化。现代爵士中\"调式混合\"（Modal Jazz）：(1) 不确立单一调性，用调式色彩；(2) 调式之间的切换（Dorian→Lydian）替代传统转调；(3) 所有音平等使用，类似勋伯格的理念。爵士从调性→调式的演变，比古典快得多。",
    "difficulty": 2,
    "tags": [
      "转调",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "Modulation technique evolution in jazz — how jazz 'modal mixture' surpasses traditional modulation.",
      "answer": "Traditional jazz 'modulation' is a continuation of tonal harmony — II-V-I cycle is a simplification of functional cycle. Modern jazz 'modal jazz': (1) no single tonality established, uses modal color; (2) mode switching (Dorian→Lydian) replaces traditional modulation; (3) all tones used equally, similar to Schoenberg's concept. Jazz evolved from tonality → modes much faster than classical.",
      "tags": [
        "modulation",
        "analysis"
      ]
    }
  },
  {
    "id": "09-099",
    "chapter": 9,
    "type": "analysis",
    "stem": "调性和声的\"生命周期\"——为何它从兴盛到必然衰落。",
    "answer": "诞生：巴赫时代，建立T-S-D-T框架。兴盛：古典时期，框架+丰富功能。丰富：浪漫时期，框架内填充大量半音化（副属/变和弦/借用/远关系转调）。危机：晚期浪漫，半音化程度高到框架被遮蔽。瓦解：勋伯格时代，框架彻底消失（无调性/十二音）。重建：后调性时代，调性作为\"可选工具\"重新被使用。完整的生命周期。",
    "difficulty": 2,
    "tags": [
      "转调",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "'Life cycle' of tonal harmony — why it went from flourishing to inevitable decline.",
      "answer": "Birth: Bach era, established T-S-D-T framework. Flourishing: Classical period, framework + rich functions. Enrichment: Romantic period, framework filled with extensive chromaticism (secondary dominant/altered chords/borrowings/distant modulation). Crisis: Late Romantic, chromaticism so dense the framework is obscured. Collapse: Schoenberg era, framework completely disappears (atonality/twelve-tone). Rebuilding: Post-tonal era, tonality re-used as an 'optional tool'. Complete life cycle.",
      "tags": [
        "modulation",
        "analysis"
      ]
    }
  },
  {
    "id": "09-100",
    "chapter": 9,
    "type": "analysis",
    "stem": "转调是\"结构\"还是\"装饰\"——这是调性和声的核心争议。",
    "answer": "传统观点：转调是结构（发展部的调是结构的一部分，不是随便选的）。浪漫观点：转调也可以是装饰（用转调制造色彩变化，不一定有结构意义）。后现代观点：转调可以什么都是——结构、装饰、游戏、哲学。没有标准答案，每个作曲家有自己的选择。这也是音乐的魅力所在。",
    "difficulty": 2,
    "tags": [
      "转调",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "Is modulation 'structure' or 'decoration' — the core controversy of tonal harmony.",
      "answer": "Traditional view: modulation is structure (development section keys are part of the structure, not randomly chosen). Romantic view: modulation can also be decoration (using modulation to create color change, not necessarily structural significance). Post-modern view: modulation can be anything — structure, decoration, game, philosophy. No standard answer; each composer makes their own choice. This is also where music's charm lies.",
      "tags": [
        "modulation",
        "analysis"
      ]
    }
  }
];
window.QUESTIONS_09=Q;
})();
