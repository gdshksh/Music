/* Ch04 配和声方法论 100题 */
(function(){
"use strict";
var Q=[
  {
    "type": "choice",
    "stem": "为旋律配和声第一步通常是？",
    "options": [
      "A. 选速度",
      "B. 分析调式调性",
      "C. 写低音",
      "D. 写和弦"
    ],
    "answer": "B",
    "explain": "首先必须确定调性，才能选择正确的和弦",
    "difficulty": 1,
    "tags": [
      "配和声",
      "五步法"
    ],
    "source": "原创",
    "id": "04-001",
    "chapter": 4,
    "en": {
      "stem": "What is usually the first step in harmonizing a melody?",
      "options": [
        "A. Choose tempo",
        "B. Analyze mode and key",
        "C. Write bass line",
        "D. Write chords"
      ],
      "explain": "Harmonization starts with confirming the key/tonality.",
      "tags": [
        "Harmonization"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "配和声五步法的正确顺序是？",
    "options": [
      "A. 定调→选和弦→写低音→写四部→润色",
      "B. 选和弦→定调→写低音→写四部→润色",
      "C. 写低音→定调→选和弦→写四部→润色",
      "D. 定调→写低音→选和弦→写四部→润色"
    ],
    "answer": "A",
    "explain": "定调性是前提，然后选和弦功能，再写低音",
    "difficulty": 1,
    "tags": [
      "配和声",
      "五步法"
    ],
    "source": "原创",
    "id": "04-002",
    "chapter": 4,
    "en": {
      "stem": "Correct order of the five-step harmonization method?",
      "options": [
        "A. Set key → choose chords → write bass → write four parts → polish",
        "B. Choose chords → set key → write bass → write four parts → polish",
        "C. Write bass → set key → choose chords → write four parts → polish",
        "D. Set key → write bass → choose chords → write four parts → polish"
      ],
      "explain": "Order: key → chord choice (function plan) → bass line → four-part writing → polish.",
      "tags": [
        "Harmonization"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "配和声时旋律长音应该配什么？",
    "options": [
      "A. 快速换和弦",
      "B. 保持同一和弦",
      "C. 换属七",
      "D. 一定换和弦"
    ],
    "answer": "B",
    "explain": "长音通常保持同一和弦，避免配和声频繁跳动",
    "difficulty": 1,
    "tags": [
      "配和声",
      "五步法"
    ],
    "source": "原创",
    "id": "04-003",
    "chapter": 4,
    "en": {
      "stem": "When harmonizing, what should melody long tones be paired with?",
      "options": [
        "A. Quick chord changes",
        "B. Hold same chord",
        "C. Change to dominant seventh",
        "D. Must change chord"
      ],
      "explain": "Long tones (notes held or repeated) usually keep the same harmony underneath.",
      "tags": [
        "Harmonization"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "旋律中有和弦音和外音时，应该在哪些位置配和弦？",
    "options": [
      "A. 每个音",
      "B. 重拍上的和弦音",
      "C. 轻拍上的外音",
      "D. 任意位置"
    ],
    "answer": "B",
    "explain": "在重拍/次强拍上的旋律和弦音位置配和声",
    "difficulty": 1,
    "tags": [
      "配和声",
      "五步法"
    ],
    "source": "原创",
    "id": "04-004",
    "chapter": 4,
    "en": {
      "stem": "When melody has chord tones and non-chord tones, where to place chords?",
      "options": [
        "A. Every note",
        "B. Chord tones on strong beats",
        "C. Non-chord tones on weak beats",
        "D. Any position"
      ],
      "explain": "Chords align with chord tones on strong beats; non-chord tones (passing, neighbor) don't need harmony.",
      "tags": [
        "Harmonization"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "配和声时终止式的处理应该？",
    "options": [
      "A. 每句末尾都用PAC",
      "B. 灵活用PAC/IAC/HC组织乐段结构",
      "C. 都用半终止",
      "D. 全部变格"
    ],
    "answer": "B",
    "explain": "好的和声设计用不同终止式组织乐段：上句HC/IAC，下句PAC",
    "difficulty": 1,
    "tags": [
      "配和声",
      "五步法"
    ],
    "source": "原创",
    "id": "04-005",
    "chapter": 4,
    "en": {
      "stem": "How should cadences be handled when harmonizing?",
      "options": [
        "A. PAC at end of every phrase",
        "B. Use PAC/IAC/HC flexibly to form period structure",
        "C. All half cadences",
        "D. All plagal"
      ],
      "explain": "Upper phrase typically ends with HC/IAC (incomplete), lower phrase with PAC (complete).",
      "tags": [
        "Harmonization",
        "Cadence"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "为C大调旋律配和声，以下哪个音上可以配IV级？",
    "options": [
      "A. E（三音）",
      "B. A（F的三音）",
      "C. G（V的根音）",
      "D. D（ii的根音）"
    ],
    "answer": "B",
    "explain": "IV=F-A-C，旋律中的A是IV的三音，可以配IV",
    "difficulty": 1,
    "tags": [
      "配和声",
      "五步法"
    ],
    "source": "原创",
    "id": "04-006",
    "chapter": 4,
    "en": {
      "stem": "C major melody: on which note can IV chord be placed?",
      "options": [
        "A. E (third of I)",
        "B. A (third of IV)",
        "C. G (root of V)",
        "D. D (root of ii)"
      ],
      "explain": "IV=F-A-C; A is its third — melody note A strongly suggests IV.",
      "tags": [
        "Harmonization"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "配和声时功能循环的基本原则是？",
    "options": [
      "A. 任意跳",
      "B. T→S→D→T（或省略某些），避免反向",
      "C. D→S直接连",
      "D. 只在终止式用"
    ],
    "answer": "B",
    "explain": "基本功能循环T→S→D→T，避免D→S的直接反向",
    "difficulty": 1,
    "tags": [
      "配和声",
      "五步法"
    ],
    "source": "原创",
    "id": "04-007",
    "chapter": 4,
    "en": {
      "stem": "Basic principle of functional cycle in harmonization?",
      "options": [
        "A. Jump freely",
        "B. T→S→D→T (omit some as needed), avoid reverse",
        "C. D→S direct",
        "D. Only in cadences"
      ],
      "explain": "Forward cycle T→S→D→T; reverse D→S should be avoided.",
      "tags": [
        "Harmonization",
        "Function"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "以下哪个功能连接是\"反向\"（应避免）？",
    "options": [
      "A. I→IV",
      "B. IV→V",
      "C. V→IV",
      "D. I→V"
    ],
    "answer": "C",
    "explain": "V→IV是D→S反向，调性引力断裂",
    "difficulty": 1,
    "tags": [
      "配和声",
      "五步法"
    ],
    "source": "原创",
    "id": "04-008",
    "chapter": 4,
    "en": {
      "stem": "Which functional connection is 'reverse' (should be avoided)?",
      "options": [
        "A. I→IV",
        "B. IV→V",
        "C. V→IV",
        "D. I→V"
      ],
      "explain": "Reverse functional motion = D→S (V→IV), violates tonal logic.",
      "tags": [
        "Harmonization",
        "Function"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "配和声时，如何决定一个旋律音配哪个功能？",
    "options": [
      "A. 随意选",
      "B. 看它在旋律中的位置、时值和周围音",
      "C. 只看音名",
      "D. 永远配I"
    ],
    "answer": "B",
    "explain": "位置+时值+上下文综合决定功能",
    "difficulty": 1,
    "tags": [
      "配和声",
      "五步法"
    ],
    "source": "原创",
    "id": "04-009",
    "chapter": 4,
    "en": {
      "stem": "How to determine which function a melody note should get?",
      "options": [
        "A. Random choice",
        "B. Position in melody, duration, surrounding notes",
        "C. Only by note name",
        "D. Always I"
      ],
      "explain": "Context matters: note's position (beat), duration, and surrounding harmony all influence chord choice.",
      "tags": [
        "Harmonization"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "乐段的\"上句\"和\"下句\"终止式通常是？",
    "options": [
      "A. 上句PAC，下句HC",
      "B. 上句HC/IAC（半结束），下句PAC（完全结束）",
      "C. 都用PAC",
      "D. 都用HC"
    ],
    "answer": "B",
    "explain": "上句用半终止或不完满正格造成\"未完\"感，下句完满结束",
    "difficulty": 1,
    "tags": [
      "配和声",
      "五步法"
    ],
    "source": "原创",
    "id": "04-010",
    "chapter": 4,
    "en": {
      "stem": "Upper and lower phrase cadences in a period?",
      "options": [
        "A. Upper PAC, lower HC",
        "B. Upper HC/IAC (half close), lower PAC (full close)",
        "C. Both PAC",
        "D. Both HC"
      ],
      "explain": "Binary period: upper phrase half-closes, lower fully closes with PAC.",
      "tags": [
        "Harmonization",
        "Cadence"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "为旋律配和声时，遇到连续同音重复应该？",
    "options": [
      "A. 每个重复都换和弦",
      "B. 同音位置换功能（如保留音配不同和弦）",
      "C. 保持同一和弦",
      "D. 跳过不配"
    ],
    "answer": "B",
    "explain": "同音重复可以配不同功能（如B可以配V=G-B-D或iii=Bdim）",
    "difficulty": 1,
    "tags": [
      "配和声",
      "技巧"
    ],
    "source": "原创",
    "id": "04-011",
    "chapter": 4,
    "en": {
      "stem": "When harmonizing, what to do with repeated notes?",
      "options": [
        "A. Change chord every repetition",
        "B. Change function at repeated tones (retention → different chord)",
        "C. Keep same chord",
        "D. Skip harmonization"
      ],
      "explain": "Repeated tones can move between different chord functions (passing through).",
      "tags": [
        "Harmonization"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "\"和声节奏\"指的是？",
    "options": [
      "A. 速度标记",
      "B. 和弦变化的频率和位置模式",
      "C. 和声功能",
      "D. 终止式"
    ],
    "answer": "B",
    "explain": "和声节奏是和弦更换的频率和节拍模式",
    "difficulty": 1,
    "tags": [
      "配和声",
      "技巧"
    ],
    "source": "原创",
    "id": "04-012",
    "chapter": 4,
    "en": {
      "stem": "What does 'harmonic rhythm' mean?",
      "options": [
        "A. Tempo marking",
        "B. Frequency and positional pattern of chord changes",
        "C. Harmonic function",
        "D. Cadence"
      ],
      "explain": "Harmonic rhythm = how often and where chords change relative to meter.",
      "tags": [
        "Harmonization"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "快速的快速段落，和声节奏应该？",
    "options": [
      "A. 快速换和弦",
      "B. 保持较长和弦（慢和声节奏）",
      "C. 每拍一和弦",
      "D. 与速度无关"
    ],
    "answer": "B",
    "explain": "快速段落如果和声也快速变化会太满，通常放慢和声节奏",
    "difficulty": 1,
    "tags": [
      "配和声",
      "技巧"
    ],
    "source": "原创",
    "id": "04-013",
    "chapter": 4,
    "en": {
      "stem": "Fast musical sections — harmonic rhythm should?",
      "options": [
        "A. Quick chord changes",
        "B. Longer-held chords (slow harmonic rhythm)",
        "C. One chord per beat",
        "D. Unrelated to tempo"
      ],
      "explain": "Faster tempo → slower harmonic rhythm (hold chords longer).",
      "tags": [
        "Harmonization"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "旋律中有导音（C大调B），通常暗示什么功能？",
    "options": [
      "A. I",
      "B. IV",
      "C. V或V7（属功能）",
      "D. ii"
    ],
    "answer": "C",
    "explain": "导音（B在C大调）是属七的三音，强烈指向属功能",
    "difficulty": 1,
    "tags": [
      "配和声",
      "技巧"
    ],
    "source": "原创",
    "id": "04-014",
    "chapter": 4,
    "en": {
      "stem": "Melody with leading tone (B in C major) usually suggests what function?",
      "options": [
        "A. I",
        "B. IV",
        "C. V or V7 (dominant function)",
        "D. ii"
      ],
      "explain": "Leading tone B naturally belongs to dominant function (V or V7 containing G-B-D).",
      "tags": [
        "Harmonization",
        "Function"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "旋律中有下属音（C大调F），通常暗示？",
    "options": [
      "A. 主功能",
      "B. 下属功能（IV或ii）",
      "C. 属功能",
      "D. 不稳定"
    ],
    "answer": "B",
    "explain": "下属音F是IV的根音或ii的七音，暗示下属功能",
    "difficulty": 1,
    "tags": [
      "配和声",
      "技巧"
    ],
    "source": "原创",
    "id": "04-015",
    "chapter": 4,
    "en": {
      "stem": "Melody with subdominant tone (F in C major) usually suggests?",
      "options": [
        "A. Tonic function",
        "B. Subdominant function (IV or ii)",
        "C. Dominant function",
        "D. Unstable"
      ],
      "explain": "Subdominant F belongs to IV=F-A-C or ii=Dm-D-F-A.",
      "tags": [
        "Harmonization",
        "Function"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "配和声时，低音部应该？",
    "options": [
      "A. 跟旋律一模一样",
      "B. 与旋律形成对比（跳进vs级进）",
      "C. 只写根音",
      "D. 每拍换"
    ],
    "answer": "B",
    "explain": "低音部与高音形成对比：高音级进时低音跳进，反之亦然",
    "difficulty": 1,
    "tags": [
      "配和声",
      "技巧"
    ],
    "source": "原创",
    "id": "04-016",
    "chapter": 4,
    "en": {
      "stem": "In harmonization, the bass line should?",
      "options": [
        "A. Identical to melody",
        "B. Contrast with melody (leaps vs steps)",
        "C. Only write roots",
        "D. Change every beat"
      ],
      "explain": "Bass contrasts with melody: more leaps, more directional.",
      "tags": [
        "Harmonization"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "配和声\"先写低音\"法指的是？",
    "options": [
      "A. 写完旋律就写低音线",
      "B. 先构思好完整的低音线条，再在各位置填和弦",
      "C. 用低音决定旋律",
      "D. 先写低音不写高音"
    ],
    "answer": "B",
    "explain": "先设计有逻辑的低音线（根音五度循环等），再在每个低音位置匹配和弦",
    "difficulty": 1,
    "tags": [
      "配和声",
      "技巧"
    ],
    "source": "原创",
    "id": "04-017",
    "chapter": 4,
    "en": {
      "stem": "The 'write bass first' harmonization method?",
      "options": [
        "A. Write bass immediately after melody",
        "B. Design complete bass line first, then fill chords at each position",
        "C. Bass determines melody",
        "D. Write bass before soprano"
      ],
      "explain": "First design the complete bass line, then place chords above it.",
      "tags": [
        "Harmonization"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "配和声中\"声部连接流畅\"指的是？",
    "options": [
      "A. 所有声部都级进",
      "B. 除低音外各声部尽量级进，共同音保持",
      "C. 都跳进",
      "D. 只看高音"
    ],
    "answer": "B",
    "explain": "内声部级进、共同音保持，是流畅连接的核心",
    "difficulty": 1,
    "tags": [
      "配和声",
      "技巧"
    ],
    "source": "原创",
    "id": "04-018",
    "chapter": 4,
    "en": {
      "stem": "'Smooth voice connection' in harmonization means?",
      "options": [
        "A. All voices stepwise",
        "B. Except bass, other voices as stepwise as possible, hold common tones",
        "C. All leap",
        "D. Only look at soprano"
      ],
      "explain": "Inner voices (Alto/Tenor) stepwise motion, common tones held.",
      "tags": [
        "Harmonization",
        "Voice Leading"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "C大调旋律 \"C-E-G-F-E-D-C\" 配和声的最佳方案是？",
    "options": [
      "A. I-IV-V-I-I-IV-I",
      "B. I-I-V-ii-V-I",
      "C. I-IV-V7-I-ii-V-I",
      "D. I-V-vi-IV-I"
    ],
    "answer": "C",
    "explain": "经典I-IV-V-I-ii-V-I循环，功能覆盖完整",
    "difficulty": 1,
    "tags": [
      "配和声",
      "技巧"
    ],
    "source": "原创",
    "id": "04-019",
    "chapter": 4,
    "en": {
      "stem": "Best harmonization for C major melody 'C-E-G-F-E-D-C'?",
      "options": [
        "A. I-IV-V-I-I-IV-I",
        "B. I-I-V-ii-V-I",
        "C. I-IV-V7-I-ii-V-I",
        "D. I-V-vi-IV-I"
      ],
      "explain": "I-IV-V7-I (opening), ii-V-I (closing) is the natural progression for this melody.",
      "tags": [
        "Harmonization"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "配和声时\"允许一个旋律音出现在多个和弦里\"吗？",
    "options": [
      "A. 绝对不允许",
      "B. 可以，这是灵活配和声的基础",
      "C. 只能在长音上",
      "D. 只在终止式"
    ],
    "answer": "B",
    "explain": "同一个音（如C）可以在I（主音）、IV（五音）、vi（三音）等多个和弦中",
    "difficulty": 1,
    "tags": [
      "配和声",
      "技巧"
    ],
    "source": "原创",
    "id": "04-020",
    "chapter": 4,
    "en": {
      "stem": "Can one melody note appear in multiple chords?",
      "options": [
        "A. Absolutely not",
        "B. Yes — this is the basis of flexible harmonization",
        "C. Only on long tones",
        "D. Only in cadences"
      ],
      "explain": "One melody note can be chord tone of multiple chords — flexibility of harmony.",
      "tags": [
        "Harmonization"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "配和声中\"功能张力\"从大到小排序？",
    "options": [
      "A. T > S > D",
      "B. D > S > T",
      "C. S > D > T",
      "D. T > D > S"
    ],
    "answer": "B",
    "explain": "D属最紧张（含导音和三全音），S下属次之，T主最稳定",
    "difficulty": 1,
    "tags": [
      "配和声",
      "技巧"
    ],
    "source": "原创",
    "id": "04-021",
    "chapter": 4,
    "en": {
      "stem": "Functional tension ranking (from largest to smallest)?",
      "options": [
        "A. T > S > D",
        "B. D > S > T",
        "C. S > D > T",
        "D. T > D > S"
      ],
      "explain": "Dominant (V/V7) > Subdominant (S) > Tonic (I) — dominant has the most tension.",
      "tags": [
        "Harmonization",
        "Function"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "当配和声遇到旋律音是\"经过音\"时应该？",
    "options": [
      "A. 必须为它配和声",
      "B. 通常不配，在它前后的重拍位置配",
      "C. 配七和弦",
      "D. 只配变和弦"
    ],
    "answer": "B",
    "explain": "经过音等和弦外音所在的轻拍/短音位置通常不配和声",
    "difficulty": 1,
    "tags": [
      "配和声",
      "技巧"
    ],
    "source": "原创",
    "id": "04-022",
    "chapter": 4,
    "en": {
      "stem": "When encountering a passing tone in melody while harmonizing?",
      "options": [
        "A. Must harmonize it",
        "B. Usually don't — harmonize at strong beats before/after",
        "C. Use seventh chord",
        "D. Use altered chord"
      ],
      "explain": "Passing tones are decorative — harmony changes around them on strong beats.",
      "tags": [
        "Harmonization"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "\"斜杠和弦\"在配和声中的作用是？",
    "options": [
      "A. 装饰",
      "B. 指定低音与根音不同，精确控制低音线",
      "C. 转调",
      "D. 增加不协和"
    ],
    "answer": "B",
    "explain": "斜杠和弦（如C/E）允许指定任意音作低音，精确控制低音线",
    "difficulty": 1,
    "tags": [
      "配和声",
      "技巧"
    ],
    "source": "原创",
    "id": "04-023",
    "chapter": 4,
    "en": {
      "stem": "Role of 'slash chords' in harmonization?",
      "options": [
        "A. Decorative",
        "B. Specify bass differs from root — precisely control bass line",
        "C. Modulation",
        "D. Increase dissonance"
      ],
      "explain": "Slash chord (e.g., C/E) = chord with specified bass — controls bass line precisely.",
      "tags": [
        "Harmonization",
        "Slash Chord"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "配和声时如何判断一个旋律段的\"功能终点\"？",
    "options": [
      "A. 最后一个音",
      "B. 终止式（V→I）位置",
      "C. 小节线",
      "D. 速度变化"
    ],
    "answer": "B",
    "explain": "终止式（V→I或PAC）是功能循环的自然终点",
    "difficulty": 1,
    "tags": [
      "配和声",
      "技巧"
    ],
    "source": "原创",
    "id": "04-024",
    "chapter": 4,
    "en": {
      "stem": "How to find 'functional endpoint' of a melody section?",
      "options": [
        "A. Last note",
        "B. Cadence position (V→I)",
        "C. Bar line",
        "D. Tempo change"
      ],
      "explain": "Cadence (V→I or IV→I) marks the functional endpoint of a section.",
      "tags": [
        "Harmonization",
        "Cadence"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "以下哪个不是配和声时的\"丰富手段\"？",
    "options": [
      "A. 七和弦",
      "B. 转位",
      "C. 变和弦",
      "D. 只用原位三和弦"
    ],
    "answer": "D",
    "explain": "只用原位三和弦太单调，缺乏色彩变化",
    "difficulty": 1,
    "tags": [
      "配和声",
      "技巧"
    ],
    "source": "原创",
    "id": "04-025",
    "chapter": 4,
    "en": {
      "stem": "Which is NOT an 'enrichment technique' in harmonization?",
      "options": [
        "A. Seventh chords",
        "B. Inversions",
        "C. Altered chords",
        "D. Only root position triads"
      ],
      "explain": "Only root position triads is minimal, not enrichment.",
      "tags": [
        "Harmonization"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "C大调旋律结尾是C音（主音），应该配？",
    "options": [
      "A. 必须是I原位",
      "B. 可以是I或vi，但一般是I",
      "C. 只能配IV",
      "D. 可以配任何"
    ],
    "answer": "B",
    "explain": "结尾主音最标准配I，但vi阻碍终止也是可能的特殊处理",
    "difficulty": 1,
    "tags": [
      "配和声",
      "技巧"
    ],
    "source": "原创",
    "id": "04-026",
    "chapter": 4,
    "en": {
      "stem": "C major melody ends on C (tonic) — should be harmonized with?",
      "options": [
        "A. Must be root position I",
        "B. Can be I or vi, but usually I",
        "C. Only IV",
        "D. Any chord"
      ],
      "explain": "Ends on tonic → I chord, though vi is possible (TSVI deceptive cadence).",
      "tags": [
        "Harmonization"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "配和声时\"避免单调\"的方法不包括？",
    "options": [
      "A. 交替用原位和转位",
      "B. 增加七和弦",
      "C. 改变和声节奏",
      "D. 每拍都配同一和弦"
    ],
    "answer": "D",
    "explain": "每拍同一和弦是最单调的做法",
    "difficulty": 1,
    "tags": [
      "配和声",
      "技巧"
    ],
    "source": "原创",
    "id": "04-027",
    "chapter": 4,
    "en": {
      "stem": "Methods to avoid monotony in harmonization don't include?",
      "options": [
        "A. Alternate root position and inversions",
        "B. Add seventh chords",
        "C. Vary harmonic rhythm",
        "D. Same chord on every beat"
      ],
      "explain": "Same chord on every beat is monotonous.",
      "tags": [
        "Harmonization"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "\"模进\"在配和声中的作用是？",
    "options": [
      "A. 破坏调性",
      "B. 在保持和声模式的基础上平移，增加动力",
      "C. 终止",
      "D. 转调"
    ],
    "answer": "B",
    "explain": "模进是保持固定和声模式在不同音级上重复，增强推进力",
    "difficulty": 1,
    "tags": [
      "配和声",
      "技巧"
    ],
    "source": "原创",
    "id": "04-028",
    "chapter": 4,
    "en": {
      "stem": "Role of 'sequence' in harmonization?",
      "options": [
        "A. Destroys tonality",
        "B. Transpose harmonic pattern while maintaining structure, adds momentum",
        "C. Cadence",
        "D. Modulation"
      ],
      "explain": "Sequence = repeat same harmonic pattern at different pitch level — builds momentum.",
      "tags": [
        "Harmonization",
        "Sequence"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "配和声时和声密度如何控制？",
    "options": [
      "A. 全曲一样密",
      "B. 乐段开头密，中间疏，结尾又密（呼吸感）",
      "C. 越密越好",
      "D. 越疏越好"
    ],
    "answer": "B",
    "explain": "和声密度变化能产生音乐呼吸：密→疏→密",
    "difficulty": 1,
    "tags": [
      "配和声",
      "技巧"
    ],
    "source": "原创",
    "id": "04-029",
    "chapter": 4,
    "en": {
      "stem": "How to control harmonic density in harmonization?",
      "options": [
        "A. Same density throughout",
        "B. Dense at beginning, sparse in middle, dense again at end (breathing)",
        "C. Denser is better",
        "D. Sparser is better"
      ],
      "explain": "Breathing structure: dense → sparse → dense within a section.",
      "tags": [
        "Harmonization"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "当旋律中出现\"属持续音\"（长时值G，C大调），应该？",
    "options": [
      "A. 每个G配不同和弦",
      "B. 保持G作低音，上声部换和弦（属持续音 pedal）",
      "C. 配I",
      "D. 配IV"
    ],
    "answer": "B",
    "explain": "属持续音（pedal point）是低音保持G，上方和声变化的技巧",
    "difficulty": 1,
    "tags": [
      "配和声",
      "技巧"
    ],
    "source": "原创",
    "id": "04-030",
    "chapter": 4,
    "en": {
      "stem": "Melody has dominant pedal (long G in C major) — what to do?",
      "options": [
        "A. Different chord for each G",
        "B. Keep G as bass, change upper voices (pedal point technique)",
        "C. Use I",
        "D. Use IV"
      ],
      "explain": "Dominant pedal = bass holds V while upper voices harmonize different functions.",
      "tags": [
        "Harmonization",
        "Pedal Point"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "为低音配和声的核心思路是？",
    "options": [
      "A. 低音决定一切",
      "B. 低音是根音/三音/五音之一，反推和弦类型",
      "C. 只看低音音名",
      "D. 随便选"
    ],
    "answer": "B",
    "explain": "低音位置决定和弦性质：根音位最灵活，三音位固定根音，五音位受限",
    "difficulty": 2,
    "tags": [
      "配和声",
      "低音"
    ],
    "source": "原创",
    "id": "04-031",
    "chapter": 4,
    "en": {
      "stem": "Core idea of harmonizing from bass?",
      "options": [
        "A. Bass decides everything",
        "B. Bass is root/third/fifth of some chord — reverse-engineer the chord",
        "C. Only look at bass note name",
        "D. Random choice"
      ],
      "explain": "Bass note → determine chord type from inversion (root position = root, first inv = third, etc.).",
      "tags": [
        "Harmonization"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "低音是D，C大调中可能配？",
    "options": [
      "A. 只能ii（Dm）",
      "B. 可以是ii=Dm（根音），V的二转（D在低音=G/D）",
      "C. 只能V7",
      "D. 只能IV"
    ],
    "answer": "B",
    "explain": "低音D可能是ii根音，也可能是V=G的五音",
    "difficulty": 2,
    "tags": [
      "配和声",
      "低音"
    ],
    "source": "原创",
    "id": "04-032",
    "chapter": 4,
    "en": {
      "stem": "Bass note D in C major — possible harmonizations?",
      "options": [
        "A. Only ii (Dm)",
        "B. ii=Dm (root position) or V second inversion (D bass = G/D)",
        "C. Only V7",
        "D. Only IV"
      ],
      "explain": "D = root of ii, or fifth of V (second inversion G/D).",
      "tags": [
        "Harmonization"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "低音是G，C大调中功能可能是？",
    "options": [
      "A. 只有V",
      "B. V根音 或 I二转低音",
      "C. 只有IV",
      "D. 只有ii"
    ],
    "answer": "B",
    "explain": "G是V=G的根音，也是I=C的五音（二转）",
    "difficulty": 2,
    "tags": [
      "配和声",
      "低音"
    ],
    "source": "原创",
    "id": "04-033",
    "chapter": 4,
    "en": {
      "stem": "Bass note G in C major — possible functions?",
      "options": [
        "A. Only V",
        "B. V (root position) or I second inversion (G bass = C/G)",
        "C. Only IV",
        "D. Only ii"
      ],
      "explain": "G = root of V or fifth of I (second inversion).",
      "tags": [
        "Harmonization"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "为低音配和声时\"根音五度循环\"的低音模式是？",
    "options": [
      "A. C-F-Bb-Eb...",
      "B. C-G-D-A-E...（上行五度）",
      "C. C-D-E-F-G...（上行二度）",
      "D. C-B-A-G...（下行二度）"
    ],
    "answer": "B",
    "explain": "根音五度循环是最经典的低音线：C-G-D-A...",
    "difficulty": 2,
    "tags": [
      "配和声",
      "低音"
    ],
    "source": "原创",
    "id": "04-034",
    "chapter": 4,
    "en": {
      "stem": "'Root fifth circle' bass pattern for bass harmonization?",
      "options": [
        "A. C-F-B♭-E♭...",
        "B. C-G-D-A-E... (ascending fifths)",
        "C. C-D-E-F-G... (ascending seconds)",
        "D. C-B-A-G... (descending seconds)"
      ],
      "explain": "Ascending fifth circle bass: C→G→D→A→E→... (descending fourth root motion).",
      "tags": [
        "Harmonization"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "低音保持同一音不动（pedal）的配和声技巧叫？",
    "options": [
      "A. 和弦转换",
      "B. 持续音 Pedal Point",
      "C. 转调",
      "D. 变格"
    ],
    "answer": "B",
    "explain": "持续音（Pedal Point）是低音保持，上声部变化的高级技巧",
    "difficulty": 2,
    "tags": [
      "配和声",
      "低音"
    ],
    "source": "原创",
    "id": "04-035",
    "chapter": 4,
    "en": {
      "stem": "Harmonization technique where bass stays on same note?",
      "options": [
        "A. Chord exchange",
        "B. Pedal Point",
        "C. Modulation",
        "D. Plagal"
      ],
      "explain": "Pedal Point = bass stays on one note while upper voices change harmony.",
      "tags": [
        "Harmonization",
        "Pedal Point"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "持续音如果保持主音（如C），上方和声可以？",
    "options": [
      "A. 只能配I",
      "B. 配任何和弦（上方和声正常功能循环）",
      "C. 只能配属",
      "D. 只能配下属"
    ],
    "answer": "B",
    "explain": "主持续音很灵活，上方可以跑完整的功能循环",
    "difficulty": 2,
    "tags": [
      "配和声",
      "低音"
    ],
    "source": "原创",
    "id": "04-036",
    "chapter": 4,
    "en": {
      "stem": "Pedal on tonic (C) — upper voices can harmonize?",
      "options": [
        "A. Only I",
        "B. Any chord (upper voices follow normal functional cycle)",
        "C. Only dominant",
        "D. Only subdominant"
      ],
      "explain": "Tonic pedal = bass holds I, upper voices cycle freely through functions.",
      "tags": [
        "Harmonization",
        "Pedal Point"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "持续音如果保持属音（如G，C大调），上方和声应该？",
    "options": [
      "A. 只能配V",
      "B. 配I-IV-ii等非属功能，形成不稳定感",
      "C. 只能配I",
      "D. 只能配vi"
    ],
    "answer": "B",
    "explain": "属持续音让上声部配非属和弦，营造\"属→主\"的持续张力",
    "difficulty": 2,
    "tags": [
      "配和声",
      "低音"
    ],
    "source": "原创",
    "id": "04-037",
    "chapter": 4,
    "en": {
      "stem": "Pedal on dominant (G in C major) — upper voices should?",
      "options": [
        "A. Only V",
        "B. Harmonize I, IV, ii etc. (non-dominant) — creates instability",
        "C. Only I",
        "D. Only vi"
      ],
      "explain": "Dominant pedal = upper voices harmonize non-dominant chords (creates tension towards resolution).",
      "tags": [
        "Harmonization",
        "Pedal Point"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "低音部写\"五度循环\"的好处？",
    "options": [
      "A. 听起来很单调",
      "B. 符合调性引力（根音五度），自然流畅",
      "C. 容易写",
      "D. 增加不协和"
    ],
    "answer": "B",
    "explain": "五度循环是调性和声最核心的进行，自然流畅",
    "difficulty": 2,
    "tags": [
      "配和声",
      "低音"
    ],
    "source": "原创",
    "id": "04-038",
    "chapter": 4,
    "en": {
      "stem": "Benefit of writing 'fifth circle' bass?",
      "options": [
        "A. Sounds monotonous",
        "B. Follows tonal gravity (root fifths), naturally flows",
        "C. Easy to write",
        "D. Increases dissonance"
      ],
      "explain": "Fifth circle bass follows the strongest tonal pull — V→I root motion.",
      "tags": [
        "Harmonization"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "为低音配和声时，如果低音是三音位置（第一转位），和弦根音？",
    "options": [
      "A. 不固定",
      "B. 可以推出：低音是三音→减四度/小三度到根音",
      "C. 一定是I",
      "D. 一定是V"
    ],
    "answer": "B",
    "explain": "低音是三音（如C/E的E），根音是E下方小三度C",
    "difficulty": 2,
    "tags": [
      "配和声",
      "低音"
    ],
    "source": "原创",
    "id": "04-039",
    "chapter": 4,
    "en": {
      "stem": "When bass is third position (first inversion), chord root?",
      "options": [
        "A. Not fixed",
        "B. Can be derived: bass = third → subtract minor/augmented third up to root",
        "C. Must be I",
        "D. Must be V"
      ],
      "explain": "First inversion: bass is the chord's third → find root from that interval.",
      "tags": [
        "Harmonization"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "\"低音线条设计\"的核心原则不包括？",
    "options": [
      "A. 连接性（首尾呼应）",
      "B. 对比性（跳进vs级进）",
      "C. 调性逻辑（五度循环等）",
      "D. 随便写"
    ],
    "answer": "D",
    "explain": "好的低音线需要有连接性、对比性和调性逻辑",
    "difficulty": 2,
    "tags": [
      "配和声",
      "低音"
    ],
    "source": "原创",
    "id": "04-040",
    "chapter": 4,
    "en": {
      "stem": "Core principles of 'bass line design' do NOT include?",
      "options": [
        "A. Connectivity (end ↔ beginning)",
        "B. Contrast (leaps vs steps)",
        "C. Tonal logic (fifth circle, etc.)",
        "D. Random writing"
      ],
      "explain": "Bass line must have connectivity, contrast, and tonal logic.",
      "tags": [
        "Harmonization"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "配和声五步法：__调性→选功能→写__→写四部→润色",
    "answer": "确定 低音",
    "explain": "配和声步骤",
    "difficulty": "1",
    "tags": [
      "配和声",
      "填空"
    ],
    "source": "原创",
    "id": "04-041",
    "chapter": 4,
    "en": {
      "stem": "Five-step harmonization: __ tonality → choose function → write __ → write four parts → polish",
      "answer": "Determine; bass line",
      "explain": "Step 1: determine tonality; step 2: functional plan; step 3: bass line.",
      "tags": [
        "Harmonization",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "配和声的核心功能循环是 T→S→__→__",
    "answer": "D T",
    "explain": "T-S-D-T功能循环",
    "difficulty": "2",
    "tags": [
      "配和声",
      "填空"
    ],
    "source": "原创",
    "id": "04-042",
    "chapter": 4,
    "en": {
      "stem": "Core functional cycle in harmonization: T→S→__→__",
      "answer": "D; T",
      "explain": "Forward functional cycle: T→S→D→T.",
      "tags": [
        "Harmonization",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "乐段上句一般用__终止，下句用__终止",
    "answer": "半/不完满正格 完满正格PAC",
    "explain": "乐段结构",
    "difficulty": "2",
    "tags": [
      "配和声",
      "填空"
    ],
    "source": "原创",
    "id": "04-043",
    "chapter": 4,
    "en": {
      "stem": "Upper phrase of period usually ends with __ cadence, lower phrase with __",
      "answer": "Half/Imperfect Authentic; Perfect Authentic (PAC)",
      "explain": "Upper phrase half-closes, lower phrase fully closes.",
      "tags": [
        "Harmonization",
        "Fill-in",
        "Cadence"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "和声节奏指和弦__的频率和模式",
    "answer": "变化 或 更换",
    "explain": "和声节奏定义",
    "difficulty": "2",
    "tags": [
      "配和声",
      "填空"
    ],
    "source": "原创",
    "id": "04-044",
    "chapter": 4,
    "en": {
      "stem": "'Harmonic rhythm' refers to the __ frequency and pattern of chords",
      "answer": "change",
      "explain": "Harmonic rhythm = frequency of chord changes.",
      "tags": [
        "Harmonization",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "配和声中，重拍上的旋律__音位置配和声",
    "answer": "和弦",
    "explain": "配和声位置原则",
    "difficulty": "2",
    "tags": [
      "配和声",
      "填空"
    ],
    "source": "原创",
    "id": "04-045",
    "chapter": 4,
    "en": {
      "stem": "In harmonization, place harmony on melody __ tone positions on strong beats",
      "answer": "chord",
      "explain": "Harmony changes on chord tones at strong beats.",
      "tags": [
        "Harmonization",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "导音（C大调B）出现时通常配__功能和弦",
    "answer": "属 V 或 V7",
    "explain": "导音暗示属功能",
    "difficulty": "2",
    "tags": [
      "配和声",
      "填空"
    ],
    "source": "原创",
    "id": "04-046",
    "chapter": 4,
    "en": {
      "stem": "When leading tone (B in C major) appears, usually harmonize with __ function chord",
      "answer": "Dominant (V or V7)",
      "explain": "Leading tone strongly implies dominant function.",
      "tags": [
        "Harmonization",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "斜杠和弦 C/E 中 C是__，E是__",
    "answer": "根音 低音",
    "explain": "斜杠和弦结构",
    "difficulty": "2",
    "tags": [
      "配和声",
      "填空"
    ],
    "source": "原创",
    "id": "04-047",
    "chapter": 4,
    "en": {
      "stem": "In slash chord C/E, C is the __ and E is the __",
      "answer": "root; bass",
      "explain": "Slash chord: root / bass.",
      "tags": [
        "Harmonization",
        "Fill-in",
        "Slash Chord"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "根音五度循环的典型低音序列：C→G→__→__",
    "answer": "D A",
    "explain": "五度循环上",
    "difficulty": "2",
    "tags": [
      "配和声",
      "填空"
    ],
    "source": "原创",
    "id": "04-048",
    "chapter": 4,
    "en": {
      "stem": "Typical fifth circle bass sequence: C→G→__→__",
      "answer": "D→A",
      "explain": "C→G→D→A→E (descending fourth / ascending fifth).",
      "tags": [
        "Harmonization",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "配和声时 D→S 的连接应__（避免/鼓励）",
    "answer": "避免",
    "explain": "功能反向避免",
    "difficulty": "2",
    "tags": [
      "配和声",
      "填空"
    ],
    "source": "原创",
    "id": "04-049",
    "chapter": 4,
    "en": {
      "stem": "In harmonization, D→S connection should be __ (avoid/encourage)",
      "answer": "avoided",
      "explain": "Reverse functional motion (D→S) breaks tonal logic.",
      "tags": [
        "Harmonization",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "持续音 Pedal Point 是__部保持不动，上声部变化",
    "answer": "低 或 Bass",
    "explain": "持续音定义",
    "difficulty": "2",
    "tags": [
      "配和声",
      "填空"
    ],
    "source": "原创",
    "id": "04-050",
    "chapter": 4,
    "en": {
      "stem": "Pedal Point technique: __ voice stays still, upper voices change",
      "answer": "Bass",
      "explain": "Bass holds, upper voices cycle through harmonies.",
      "tags": [
        "Harmonization",
        "Fill-in",
        "Pedal Point"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "配和声时同一旋律音可以出现在__个不同和弦里",
    "answer": "多",
    "explain": "灵活配和声",
    "difficulty": "2",
    "tags": [
      "配和声",
      "填空"
    ],
    "source": "原创",
    "id": "04-051",
    "chapter": 4,
    "en": {
      "stem": "One melody note can appear in __ different chords in harmonization",
      "answer": "multiple",
      "explain": "Flexibility: one note = chord tone of several chords.",
      "tags": [
        "Harmonization",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "旋律结尾主音一般配__级和弦",
    "answer": "I",
    "explain": "终止配I",
    "difficulty": "2",
    "tags": [
      "配和声",
      "填空"
    ],
    "source": "原创",
    "id": "04-052",
    "chapter": 4,
    "en": {
      "stem": "Melody ending on tonic is usually harmonized with scale degree __ chord",
      "answer": "I",
      "explain": "Tonic ending → I chord.",
      "tags": [
        "Harmonization",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "和声张力大小排序（大调功能）：__>__>__",
    "answer": "D S T",
    "explain": "功能张力排序",
    "difficulty": "2",
    "tags": [
      "配和声",
      "填空"
    ],
    "source": "原创",
    "id": "04-053",
    "chapter": 4,
    "en": {
      "stem": "Harmonic tension ranking (major functions): __>__>__",
      "answer": "D > S > T",
      "explain": "Dominant highest tension, tonic lowest (most stable).",
      "tags": [
        "Harmonization",
        "Fill-in",
        "Function"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "经过音、辅助音等和弦__音位置通常不配和声",
    "answer": "外",
    "explain": "外音不配和声",
    "difficulty": "2",
    "tags": [
      "配和声",
      "填空"
    ],
    "source": "原创",
    "id": "04-054",
    "chapter": 4,
    "en": {
      "stem": "Passing tones, neighbor tones etc. — __ tone positions usually not harmonized",
      "answer": "non-chord",
      "explain": "Non-chord tones (passing, neighbor, suspension) don't need their own harmony.",
      "tags": [
        "Harmonization",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "配和声时内声部应尽量__进，共同音要__",
    "answer": "级 保持",
    "explain": "声部流畅",
    "difficulty": "2",
    "tags": [
      "配和声",
      "填空"
    ],
    "source": "原创",
    "id": "04-055",
    "chapter": 4,
    "en": {
      "stem": "Inner voices in harmonization should move as __ as possible, hold common tones",
      "answer": "stepwise",
      "explain": "Alto/Tenor: mostly stepwise, hold common tones.",
      "tags": [
        "Harmonization",
        "Fill-in",
        "Voice Leading"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "\"和声功能循环\"中，__功能必须回到__功能才能结束",
    "answer": "D属 T主",
    "explain": "D-T引力",
    "difficulty": "2",
    "tags": [
      "配和声",
      "填空"
    ],
    "source": "原创",
    "id": "04-056",
    "chapter": 4,
    "en": {
      "stem": "In 'harmonic function cycle', __ function must return to __ function to end",
      "answer": "D (Dominant); T (Tonic)",
      "explain": "Dominant's natural resolution is to tonic — completes the phrase.",
      "tags": [
        "Harmonization",
        "Fill-in",
        "Function"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "为低音配和声时，低音是三音位置说明和弦是__转位",
    "answer": "第一",
    "explain": "一转低音=三音",
    "difficulty": "2",
    "tags": [
      "配和声",
      "填空"
    ],
    "source": "原创",
    "id": "04-057",
    "chapter": 4,
    "en": {
      "stem": "When bass is third position in bass harmonization, chord is in __ inversion",
      "answer": "first",
      "explain": "First inversion = bass is the chord's third.",
      "tags": [
        "Harmonization",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "配和声\"丰富手段\"包括：用七和弦、__、__、变和弦等",
    "answer": "转位 模进",
    "explain": "丰富手段",
    "difficulty": "2",
    "tags": [
      "配和声",
      "填空"
    ],
    "source": "原创",
    "id": "04-058",
    "chapter": 4,
    "en": {
      "stem": "Harmonization 'enrichment techniques' include: seventh chords, __, __, altered chords etc.",
      "answer": "inversions; sequences",
      "explain": "Enrichment: seventh chords, inversions, sequences, altered chords.",
      "tags": [
        "Harmonization",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "C大调持续低音G（属持续音），上方和声可以是I、IV、ii等__功能",
    "answer": "主和下属",
    "explain": "属持续音上方用非属",
    "difficulty": "2",
    "tags": [
      "配和声",
      "填空"
    ],
    "source": "原创",
    "id": "04-059",
    "chapter": 4,
    "en": {
      "stem": "C major with dominant pedal bass G — upper voices can harmonize I, IV, ii etc. __ functions",
      "answer": "tonic and subdominant",
      "explain": "Dominant pedal + non-dominant upper harmony = tension.",
      "tags": [
        "Harmonization",
        "Fill-in",
        "Pedal Point"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "配和声时，快速段落的和声节奏应该__（慢/快）",
    "answer": "慢",
    "explain": "快速段放慢和声",
    "difficulty": "2",
    "tags": [
      "配和声",
      "填空"
    ],
    "source": "原创",
    "id": "04-060",
    "chapter": 4,
    "en": {
      "stem": "In fast musical sections, harmonic rhythm should be __ (slow/fast)",
      "answer": "slow",
      "explain": "Faster tempo → slower harmonic rhythm.",
      "tags": [
        "Harmonization",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "低音线设计核心：连接性、对比性、__逻辑",
    "answer": "调性",
    "explain": "低音线三原则",
    "difficulty": "2",
    "tags": [
      "配和声",
      "填空"
    ],
    "source": "原创",
    "id": "04-061",
    "chapter": 4,
    "en": {
      "stem": "Core of bass line design: connectivity, contrast, __ logic",
      "answer": "tonal",
      "explain": "Tonal logic = fifth circle, functional resolution, etc.",
      "tags": [
        "Harmonization",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "配和声的\"先写低音\"法：先设计__，再在各位置填和弦",
    "answer": "完整低音线",
    "explain": "先写低音法",
    "difficulty": "2",
    "tags": [
      "配和声",
      "填空"
    ],
    "source": "原创",
    "id": "04-062",
    "chapter": 4,
    "en": {
      "stem": "The 'write bass first' harmonization method: design __ first, then fill chords",
      "answer": "complete bass line",
      "explain": "Complete bass line design precedes chord filling.",
      "tags": [
        "Harmonization",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "同一乐段内和声节奏应保持一致或逐渐变化，避免__",
    "answer": "突然跳变",
    "explain": "和声节奏的一致性",
    "difficulty": "2",
    "tags": [
      "配和声",
      "填空"
    ],
    "source": "原创",
    "id": "04-063",
    "chapter": 4,
    "en": {
      "stem": "Harmonic rhythm within a period should stay consistent or gradually change, avoid __",
      "answer": "abrupt jumps",
      "explain": "Sudden harmonic rhythm jumps are jarring.",
      "tags": [
        "Harmonization",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "功能连接中 S→D→T 是__，T→D→S 是__",
    "answer": "正常 反向/应避免",
    "explain": "功能循环方向",
    "difficulty": "2",
    "tags": [
      "配和声",
      "填空"
    ],
    "source": "原创",
    "id": "04-064",
    "chapter": 4,
    "en": {
      "stem": "In function connections, S→D→T is __, T→D→S is __",
      "answer": "normal; reverse (should be avoided)",
      "explain": "Forward vs reverse functional motion.",
      "tags": [
        "Harmonization",
        "Fill-in",
        "Function"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "C大调配和声，旋律中出现F（下属音）可以配__或__功能",
    "answer": "IV ii",
    "explain": "下属音暗示S功能",
    "difficulty": "2",
    "tags": [
      "配和声",
      "填空"
    ],
    "source": "原创",
    "id": "04-065",
    "chapter": 4,
    "en": {
      "stem": "C major harmonization, melody has F (subdominant) — can harmonize __ or __ function",
      "answer": "IV or ii",
      "explain": "F is chord tone of both IV=F-A-C and ii=Dm-D-F-A.",
      "tags": [
        "Harmonization",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "\"终止式密度\"指的是在一个乐段内出现多少__",
    "answer": "终止式/句读",
    "explain": "终止式密度",
    "difficulty": "2",
    "tags": [
      "配和声",
      "填空"
    ],
    "source": "原创",
    "id": "04-066",
    "chapter": 4,
    "en": {
      "stem": "'Cadence density' = how many __ appear within one period",
      "answer": "cadences",
      "explain": "Number of cadences per section.",
      "tags": [
        "Harmonization",
        "Fill-in",
        "Cadence"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "配和声时\"副属和弦\"的使用可以__和声色彩",
    "answer": "丰富",
    "explain": "副属增加色彩",
    "difficulty": "2",
    "tags": [
      "配和声",
      "填空"
    ],
    "source": "原创",
    "id": "04-067",
    "chapter": 4,
    "en": {
      "stem": "Using secondary dominant chords in harmonization can __ harmonic color",
      "answer": "enrich",
      "explain": "Secondary dominants add chromatic color and direction.",
      "tags": [
        "Harmonization",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "为低音D（C大调）配和声，可以是ii=Dm或__=G/D",
    "answer": "V",
    "explain": "D作V的五音",
    "difficulty": "2",
    "tags": [
      "配和声",
      "填空"
    ],
    "source": "原创",
    "id": "04-068",
    "chapter": 4,
    "en": {
      "stem": "Harmonizing bass D (C major) — can be ii=Dm or __ = G/D",
      "answer": "V",
      "explain": "V second inversion with D in bass = G/D.",
      "tags": [
        "Harmonization",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "持续音与上方和声会产生__音程（必须解决）",
    "answer": "不协和",
    "explain": "持续音制造的不协和",
    "difficulty": "2",
    "tags": [
      "配和声",
      "填空"
    ],
    "source": "原创",
    "id": "04-069",
    "chapter": 4,
    "en": {
      "stem": "Pedal point + upper harmony produces __ intervals that must resolve",
      "answer": "dissonant",
      "explain": "Bass stays still, upper voices move → dissonances between bass and moving parts.",
      "tags": [
        "Harmonization",
        "Fill-in",
        "Pedal Point"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "配和声时，和声与旋律的\"同步性\"指__",
    "answer": "和声变化与旋律重拍/结构对应",
    "explain": "同步性概念",
    "difficulty": "2",
    "tags": [
      "配和声",
      "填空"
    ],
    "source": "原创",
    "id": "04-070",
    "chapter": 4,
    "en": {
      "stem": "'Synchronicity' of harmony and melody in harmonization means __",
      "answer": "harmony changes align with melodic strong beats/structure",
      "explain": "Harmony changes should correspond to melodic structural points.",
      "tags": [
        "Harmonization",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "\"模进\"是保持固定和声__在不同音级上重复",
    "answer": "模式 或 功能序列",
    "explain": "模进定义",
    "difficulty": "2",
    "tags": [
      "配和声",
      "填空"
    ],
    "source": "原创",
    "id": "04-071",
    "chapter": 4,
    "en": {
      "stem": "'Sequence' = repeat fixed harmonic __ at different scale degrees",
      "answer": "pattern (functional sequence)",
      "explain": "Same harmonic pattern transposed up/down.",
      "tags": [
        "Harmonization",
        "Fill-in",
        "Sequence"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "配和声中\"声部交叉\"的概念：高音部__中音部",
    "answer": "低于",
    "explain": "声部交叉定义",
    "difficulty": "2",
    "tags": [
      "配和声",
      "填空"
    ],
    "source": "原创",
    "id": "04-072",
    "chapter": 4,
    "en": {
      "stem": "'Voice crossing' in harmonization: soprano __ alto",
      "answer": "goes below",
      "explain": "Voice crossing = higher voice below lower voice.",
      "tags": [
        "Harmonization",
        "Fill-in",
        "Voice Leading"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "终止式PAC中旋律必须落在__音",
    "answer": "主",
    "explain": "PAC必要条件",
    "difficulty": "2",
    "tags": [
      "配和声",
      "填空"
    ],
    "source": "原创",
    "id": "04-073",
    "chapter": 4,
    "en": {
      "stem": "In PAC cadence, melody must land on __ tone",
      "answer": "tonic",
      "explain": "PAC requires melody on tonic.",
      "tags": [
        "Harmonization",
        "Fill-in",
        "Cadence"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "配和声时\"和声填空\"的定义：指定低音/高音后填写__和声",
    "answer": "内部",
    "explain": "和声填空概念",
    "difficulty": "2",
    "tags": [
      "配和声",
      "填空"
    ],
    "source": "原创",
    "id": "04-074",
    "chapter": 4,
    "en": {
      "stem": "Definition of 'harmonic fill-in': specify bass/soprano then write __ harmony",
      "answer": "inner",
      "explain": "Given outer voices (soprano + bass), fill in inner voices.",
      "tags": [
        "Harmonization",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "好的配和声应该做到：功能清晰、声部流畅、__合理",
    "answer": "和声节奏 或 低音线",
    "explain": "配和声三重要求",
    "difficulty": "2",
    "tags": [
      "配和声",
      "填空"
    ],
    "source": "原创",
    "id": "04-075",
    "chapter": 4,
    "en": {
      "stem": "Good harmonization should achieve: clear function, smooth voice leading, reasonable __",
      "answer": "harmonic rhythm (or bass line)",
      "explain": "Functional clarity, voice leading, and rhythmic control.",
      "tags": [
        "Harmonization",
        "Fill-in"
      ]
    }
  },
  {
    "type": "analysis",
    "stem": "分析 C大调 旋律 C-E-G-F-E-D-C 的最佳配和声方案及理由。",
    "answer": "I-IV-V7-I-ii-V-I。功能覆盖完整（T-S-D-T-S-D-T），每个重拍音都对应合理功能，低音线可以是C-F-G-C-D-G-C（五度循环基础+灵活调整）",
    "explain": "经典配和声分析",
    "difficulty": 2,
    "tags": [
      "配和声",
      "分析"
    ],
    "source": "原创",
    "id": "04-076",
    "chapter": 4,
    "en": {
      "stem": "Analyze best harmonization for C major melody C-E-G-F-E-D-C and why.",
      "explain": "I-IV-V7-I-ii-V-I is the most natural: opens with tonic, cadences with ii→V→I. This follows the functional cycle T→S→D→T, creates forward momentum to the final PAC.",
      "tags": [
        "Harmonization",
        "Analysis"
      ]
    }
  },
  {
    "type": "analysis",
    "stem": "比较\"先写和弦\"和\"先写低音\"两种配和声方法的优劣。",
    "answer": "先写和弦：直观、适合初学者，但低音可能缺乏逻辑。先写低音：低音线有调性逻辑（五度循环等），整体结构好，但需要更多经验。建议结合使用",
    "explain": "两种配和声方法对比",
    "difficulty": 2,
    "tags": [
      "配和声",
      "分析"
    ],
    "source": "原创",
    "id": "04-077",
    "chapter": 4,
    "en": {
      "stem": "Compare advantages/disadvantages of 'write chords first' vs 'write bass first' harmonization.",
      "explain": "'Write chords first': fast but bass may lack melodic interest; 'write bass first': designs bass line melodically, ensures good voice leading, but requires more planning.",
      "tags": [
        "Harmonization",
        "Analysis"
      ]
    }
  },
  {
    "type": "analysis",
    "stem": "分析配和声中\"和声节奏\"与\"旋律节奏\"的配合原则。",
    "answer": "(1) 和声节奏应与旋律节奏保持一定的同步性（重拍对应）；(2) 快速旋律用慢和声，慢速旋律用快和声形成对比；(3) 避免和声节奏完全追着旋律的每一个音",
    "explain": "和声节奏与旋律节奏的配合",
    "difficulty": 2,
    "tags": [
      "配和声",
      "分析"
    ],
    "source": "原创",
    "id": "04-078",
    "chapter": 4,
    "en": {
      "stem": "Analyze coordination principles between 'harmonic rhythm' and 'melodic rhythm' in harmonization.",
      "explain": "Harmonic rhythm should be at least as slow as melodic rhythm; in fast passages, harmonic rhythm slows; in slow passages, harmonic rhythm can be denser. Avoid one change per note when melody moves fast.",
      "tags": [
        "Harmonization",
        "Analysis"
      ]
    }
  },
  {
    "type": "analysis",
    "stem": "为什么配和声中\"导音位置一定配属功能\"的说法是错误的？",
    "answer": "通常导音暗示属功能，但在经过音、辅助音或变化音的情况下，导音可以出现在其他功能中。例如C大调B音可以出现在iii=Bdim、vi中（作为经过音）。不过绝大多数情况还是配属",
    "explain": "导音与属功能的关系",
    "difficulty": 2,
    "tags": [
      "配和声",
      "分析"
    ],
    "source": "原创",
    "id": "04-079",
    "chapter": 4,
    "en": {
      "stem": "Why is 'leading tone must harmonize with dominant function' incorrect?",
      "explain": "While leading tone strongly implies V/V7, it can also belong to vii° (leading-tone triad/seventh), or secondary dominants (V/ii, etc.). Also in deceptive cadences V→vi the leading tone resolution is subverted.",
      "tags": [
        "Harmonization",
        "Analysis"
      ]
    }
  },
  {
    "type": "analysis",
    "stem": "分析持续音（Pedal Point）的和声机制和艺术效果。",
    "answer": "机制：低音固定一个音（主或属），上方和声正常进行，低音与上方产生暂时不协和（必须解决或被吸收）。效果：主持续音=稳定性增强；属持续音=持续张力，\"悬挂\"的感觉。常见于贝多芬等",
    "explain": "持续音的和声机制",
    "difficulty": 2,
    "tags": [
      "配和声",
      "分析"
    ],
    "source": "原创",
    "id": "04-080",
    "chapter": 4,
    "en": {
      "stem": "Analyze harmonic mechanism and artistic effect of pedal point.",
      "explain": "Pedal point = bass stays on tonic or dominant while upper voices cycle through functional harmony. Creates tension-release: tonic pedal = stability with moving upper parts; dominant pedal = unstable tension towards resolution. Common at section beginnings/endings.",
      "tags": [
        "Harmonization",
        "Analysis",
        "Pedal Point"
      ]
    }
  },
  {
    "type": "analysis",
    "stem": "解释为什么配和声中\"反向功能\"（D→S）要避免。",
    "answer": "调性和声的引力方向是T→S→D→T（D必须解决到T），D→S破坏这个逻辑：属功能的紧张感无法被下属功能释放，调性会变得模糊。除非是特殊风格（爵士）或经过性连接",
    "explain": "反向功能避免的原因",
    "difficulty": 2,
    "tags": [
      "配和声",
      "分析"
    ],
    "source": "原创",
    "id": "04-081",
    "chapter": 4,
    "en": {
      "stem": "Explain why 'reverse function' (D→S) should be avoided in harmonization.",
      "explain": "Functional theory holds T→S→D→T as the natural cycle because dominant's resolution pulls directly to tonic. D→S breaks this — it goes 'against' the tonal current. It doesn't build momentum properly and feels backwards.",
      "tags": [
        "Harmonization",
        "Analysis",
        "Function"
      ]
    }
  },
  {
    "type": "analysis",
    "stem": "为低音配和声时\"五度循环低音线\"的美学来源。",
    "answer": "五度是自然音程中仅次于八度的\"纯\"音程，根音五度下行（C→G→D→A）正是调性引力的方向（V→I），所以五度循环的低音线听起来最\"顺\"，最有调性感",
    "explain": "五度循环的美学",
    "difficulty": 2,
    "tags": [
      "配和声",
      "分析"
    ],
    "source": "原创",
    "id": "04-082",
    "chapter": 4,
    "en": {
      "stem": "Aesthetic source of 'fifth circle bass line' in bass harmonization.",
      "explain": "Root descending fifth (C→F is exception; G→C, D→G, A→D all fifth circle) follows the strongest tonal pull — dominant to tonic (V→I root motion). This creates a natural sense of momentum and resolution that the ear finds deeply satisfying.",
      "tags": [
        "Harmonization",
        "Analysis"
      ]
    }
  },
  {
    "type": "analysis",
    "stem": "分析配和声中如何体现\"乐段\"的结构感。",
    "answer": "(1) 上句结尾用HC/IAC→未完感；下句结尾用PAC→完成感；(2) 两句和声节奏可以呼应但不相同；(3) 上句低音线半终止前停在属，下句低音线从属回主",
    "explain": "乐段结构的和声体现",
    "difficulty": 2,
    "tags": [
      "配和声",
      "分析"
    ],
    "source": "原创",
    "id": "04-083",
    "chapter": 4,
    "en": {
      "stem": "Analyze how harmonization reflects 'period' structure.",
      "explain": "Period = upper phrase (half close with HC/IAC) + lower phrase (full close with PAC). Harmony mirrors this: upper phrase typically harmonizes to HC/IAC, lower phrase expands harmonically and cadences with PAC. The harmonic 'breathing' from dense→sparse→dense also reflects period phrasing.",
      "tags": [
        "Harmonization",
        "Analysis",
        "Cadence"
      ]
    }
  },
  {
    "type": "analysis",
    "stem": "配和声中\"变化和弦\"（如副属、变和弦）与\"基础和弦\"的关系。",
    "answer": "基础和弦（I-IV-V-ii-vi）构成骨架；变化和弦是骨架的\"装饰\"：副属强化临时引力，变和弦增加色彩但不改变基本功能框架。配和声先搭骨架再填装饰",
    "explain": "变化与基础的关系",
    "difficulty": 2,
    "tags": [
      "配和声",
      "分析"
    ],
    "source": "原创",
    "id": "04-084",
    "chapter": 4,
    "en": {
      "stem": "Relationship between 'altered chords' (secondary dominants, chromatic chords) and 'basic chords' in harmonization.",
      "explain": "Basic diatonic chords form the foundation (I, ii, iii, IV, V, vi, vii°). Altered/secondary dominant chords (V/x, ♭VI, augmented sixths) embellish the basic structure — they add chromatic color, create temporary tonicization, and enrich harmonic movement without undermining the underlying diatonic framework.",
      "tags": [
        "Harmonization",
        "Analysis"
      ]
    }
  },
  {
    "type": "analysis",
    "stem": "分析配和声时遇到旋律中\"跳跃\"应该如何处理和声。",
    "answer": "高音跳跃通常意味着(1) 换和弦（跳跃点是新和弦的特征音）；(2) 跳跃后需要反向返回（声部写作规则）。和声在跳跃位置通常换功能以配合旋律的戏剧性",
    "explain": "旋律跳跃的和声处理",
    "difficulty": 2,
    "tags": [
      "配和声",
      "分析"
    ],
    "source": "原创",
    "id": "04-085",
    "chapter": 4,
    "en": {
      "stem": "Analyze how to handle 'leaps' in melody when harmonizing.",
      "explain": "After a large leap (>6th), the melody should return in contrary motion; harmony should be stable (often V→I or ii→V→I). Small leaps (within 6th) can be harmonized with continuing function. The leap itself creates tension that the harmony can support or resolve.",
      "tags": [
        "Harmonization",
        "Analysis"
      ]
    }
  },
  {
    "type": "analysis",
    "stem": "\"配和声五步法\"中各步骤的先后逻辑关系。",
    "answer": "(1) 定调：一切和弦选择的前提；(2) 选功能：框架，先定骨架；(3) 写低音：功能的线性呈现，是最重要的中间环节；(4) 写四部：填充声部细节；(5) 润色：丰富化（七和弦、转位、变化）",
    "explain": "五步法的逻辑",
    "difficulty": 2,
    "tags": [
      "配和声",
      "分析"
    ],
    "source": "原创",
    "id": "04-086",
    "chapter": 4,
    "en": {
      "stem": "Analyze the logical ordering of steps in the 'five-step harmonization method'.",
      "explain": "1. Set key: foundation for all choices. 2. Plan functions: decide the functional arc (what section harmonies, cadences). 3. Write bass: first realize the most distinctive voice. 4. Write four parts: fill in inner voices following voice leading rules. 5. Polish: check for parallels, smooth voice leading, vary inversions.",
      "tags": [
        "Harmonization",
        "Analysis"
      ]
    }
  },
  {
    "type": "analysis",
    "stem": "分析：配和声时为什么说\"旋律的第一个音和最后一个音最重要\"。",
    "answer": "第一个音：决定起始功能（通常I或V起），给调性定基调；最后一个音：决定终止功能（通常I），给整个乐段\"收尾\"。中间的音都在这两个锚点之间流动",
    "explain": "首尾音的重要性",
    "difficulty": 2,
    "tags": [
      "配和声",
      "分析"
    ],
    "source": "原创",
    "id": "04-087",
    "chapter": 4,
    "en": {
      "stem": "Why are the 'first and last notes of a melody' most important in harmonization?",
      "explain": "First note: establishes tonality immediately — should clearly suggest I (or dominant pickup leading to I). Last note: marks cadence point — must land on tonic (PAC) or dominant (HC) to confirm the section ending. These two notes anchor the entire harmonic interpretation.",
      "tags": [
        "Harmonization",
        "Analysis"
      ]
    }
  },
  {
    "type": "analysis",
    "stem": "\"斜杠和弦\"（C/E, C/G等）在配和声中的使用策略。",
    "answer": "(1) 用于精确控制低音线走向（如C/G让低音G→F平滑）；(2) 用于K46（C/G）；(3) 用于经过性低音；(4) 斜杠和弦的根音功能不变，只是低音位置改变",
    "explain": "斜杠和弦的策略",
    "difficulty": 2,
    "tags": [
      "配和声",
      "分析"
    ],
    "source": "原创",
    "id": "04-088",
    "chapter": 4,
    "en": {
      "stem": "Strategy for using 'slash chords' (C/E, C/G, etc.) in harmonization.",
      "explain": "Slash chords precisely control the bass line: C/E = first inversion C major, good for smooth bass (E→F→G). C/G = second inversion, often K46 before V. Use when a desired bass line doesn't match root position of the intended harmony, but bass note belongs to the chord.",
      "tags": [
        "Harmonization",
        "Analysis",
        "Slash Chord"
      ]
    }
  },
  {
    "type": "analysis",
    "stem": "比较\"密集配和声\"与\"稀疏配和声\"的听感差异。",
    "answer": "密集（每个重拍都换和弦）：紧张、活动感强，适合推进段落；稀疏（长时间不换和弦）：平静、稳定，适合抒情或持续段落。好的作品在两者间交替使用",
    "explain": "配和声密度",
    "difficulty": 2,
    "tags": [
      "配和声",
      "分析"
    ],
    "source": "原创",
    "id": "04-089",
    "chapter": 4,
    "en": {
      "stem": "Compare auditory differences between 'dense' vs 'sparse' harmonization.",
      "explain": "Dense (fast chord changes): active, excited, urgent — suitable for fast sections, climaxes. Sparse (slow changes): calm, contemplative — suitable for slow sections, introductions. The contrast between dense and sparse creates musical interest and breathing space.",
      "tags": [
        "Harmonization",
        "Analysis"
      ]
    }
  },
  {
    "type": "analysis",
    "stem": "配和声中为什么\"属七和弦必须四音齐全\"？",
    "answer": "属七和弦包含三全音（如C大调G7的F-B），三全音是和声中最不稳定的音程，需要四个音完整呈现它的全部张力，并正确解决。省略任何音都会削弱三全音的不协和效果",
    "explain": "属七必须齐全的原因",
    "difficulty": 2,
    "tags": [
      "配和声",
      "分析"
    ],
    "source": "原创",
    "id": "04-090",
    "chapter": 4,
    "en": {
      "stem": "Why must dominant seventh have all four tones in harmonization?",
      "explain": "V7 without the seventh loses its dominant tension — it becomes a plain V triad. The seventh (F in G7) creates dissonance that pulls downward (F→E), giving V7 its essential 'forward drive'. Omitting the seventh removes V7's most distinctive feature.",
      "tags": [
        "Harmonization",
        "Analysis"
      ]
    }
  },
  {
    "type": "analysis",
    "stem": "分析配和声中\"变格终止\"（IV→I）的适用场景。",
    "answer": "(1) 教堂音乐/宗教氛围（\"宗教终止\"）；(2) 主调歌曲的\"流行变格\"（IV→I柔和）；(3) 主调大调中作为PAC的替代，避免过于强烈的结束感；(4) 小调中作为iv→i的柔和终止",
    "explain": "变格终止的场景",
    "difficulty": 2,
    "tags": [
      "配和声",
      "分析"
    ],
    "source": "原创",
    "id": "04-091",
    "chapter": 4,
    "en": {
      "stem": "Analyze applicable scenarios of 'plagal cadence' (IV→I) in harmonization.",
      "explain": "Plagal cadence has a soft, religious quality — common in church music, hymns, and endings that want a gentler close than PAC. Also used after deceptive cadences (V→vi→IV→I) to complete the phrase, or in minor keys (iv→i) for color contrast.",
      "tags": [
        "Harmonization",
        "Analysis",
        "Cadence"
      ]
    }
  },
  {
    "type": "analysis",
    "stem": "配和声中如何处理\"旋律中的临时变化音\"？",
    "answer": "(1) 变化音通常配变化和弦（如#F配V/vi或It⁺⁶）；(2) 如果是经过性变音，可配前后不变的基础和弦；(3) 变化音的功能决定于它解决的方向",
    "explain": "变化音的和声处理",
    "difficulty": 2,
    "tags": [
      "配和声",
      "分析"
    ],
    "source": "原创",
    "id": "04-092",
    "chapter": 4,
    "en": {
      "stem": "How to handle 'melodic accidentals' in harmonization?",
      "explain": "Melodic accidentals (♯, ♭ not in key signature) often suggest secondary dominants: B♯ in C major → V/vi (E7), F♯ → V/V (A7). Or they're chromatic passing tones — don't need special harmony, just harmonize surrounding strong beats. Analyze context to decide.",
      "tags": [
        "Harmonization",
        "Analysis"
      ]
    }
  },
  {
    "type": "analysis",
    "stem": "配和声中\"和声填空\"（给定高音写下面三部）的难点在哪里？",
    "answer": "(1) 高音部可能是和弦外音，不确定在哪个和弦里；(2) 低音线逻辑需要同时满足根音关系和声部连接；(3) 三部内声部不能有平行，声部独立性要保持",
    "explain": "和声填空的难点",
    "difficulty": 2,
    "tags": [
      "配和声",
      "分析"
    ],
    "source": "原创",
    "id": "04-093",
    "chapter": 4,
    "en": {
      "stem": "Difficulties of 'harmonic fill-in' (given soprano, write three lower voices).",
      "explain": "Key challenge: ensure the bass line works melodically (not just functional), avoid parallels between outer voices, ensure inner voices don't cross, and maintain proper voice leading (common tones held, contrary motion where needed). Multiple valid solutions exist, each with different qualities.",
      "tags": [
        "Harmonization",
        "Analysis"
      ]
    }
  },
  {
    "type": "analysis",
    "stem": "分析：主大调配和声时，vi级（如Am）的多功能性如何灵活利用。",
    "answer": "vi兼具T（含主音C）和S（平行大调的下属），所以可以用在：(1) I→vi→IV→V（经典流行进行）；(2) ii→vi→V→I（阻碍变体）；(3) 半终止的\"假PAC\"替代I",
    "explain": "vi的多功能性",
    "difficulty": 2,
    "tags": [
      "配和声",
      "分析"
    ],
    "source": "原创",
    "id": "04-094",
    "chapter": 4,
    "en": {
      "stem": "Analyze flexibility of scale degree vi (Am in C major) in major key harmonization.",
      "explain": "vi has dual function: tonic parallel (contains tonic C as third) → T, and mediant connecting to V → can lead to V. This allows deceptive cadence (V→vi), modulations to relative minor, and flexible bridging between sections. vi is one of the most versatile chords in major harmony.",
      "tags": [
        "Harmonization",
        "Analysis",
        "TSVI"
      ]
    }
  },
  {
    "type": "analysis",
    "stem": "配和声\"失败\"的典型表现有哪些？",
    "answer": "(1) 功能循环断裂（D→S反向）；(2) 和声节奏完全追旋律，每个音都换和弦；(3) 声部写作有平行五八度；(4) 终止感混乱，没有清晰的乐段结构；(5) 全部原位三和弦，单调无色彩",
    "explain": "配和声失败的表现",
    "difficulty": 2,
    "tags": [
      "配和声",
      "分析"
    ],
    "source": "原创",
    "id": "04-095",
    "chapter": 4,
    "en": {
      "stem": "Typical signs of 'failed' harmonization.",
      "explain": "Forbidden parallels (5/8), voice crossing, monotonous harmony (same chord/inversion repeated), unclear cadences (section doesn't feel like ending), reverse functions (D→S), bass line without contour, V7 without all four tones, harmonic rhythm mismatched to melody.",
      "tags": [
        "Harmonization",
        "Analysis"
      ]
    }
  },
  {
    "type": "analysis",
    "stem": "配和声中\"和声与旋律\"冲突时的处理优先级。",
    "answer": "旋律是表层，和声是骨架。优先级：(1) 声部写作规范>和声功能>旋律细节。即：不能为了配和声而牺牲声部规范；可以为了好的和声功能而让旋律短暂\"外音化\"",
    "explain": "冲突处理优先级",
    "difficulty": 2,
    "tags": [
      "配和声",
      "分析"
    ],
    "source": "原创",
    "id": "04-096",
    "chapter": 4,
    "en": {
      "stem": "Priority when 'harmony conflicts with melody' in harmonization.",
      "explain": "Melody is primary — the harmony exists to support it, not fight it. If a harmony choice creates forbidden parallels, voice crossing, or violates melody's implied function, change the harmony (inversion, chord choice) while preserving melody. The melody's tonal cues (leading tone, subdominant) guide the correct harmony.",
      "tags": [
        "Harmonization",
        "Analysis"
      ]
    }
  },
  {
    "type": "analysis",
    "stem": "分析\"根音五度循环\"为什么是配和声的\"万能模板\"。",
    "answer": "因为五度循环完美贴合调性引力：C→G→D→A→E→B→F→C，每步都是V→I的关系。任何调都能套入，天然流畅。但也是\"俗套\"，高级配和声会在此基础上增加变化",
    "explain": "五度循环的双面性",
    "difficulty": 2,
    "tags": [
      "配和声",
      "分析"
    ],
    "source": "原创",
    "id": "04-097",
    "chapter": 4,
    "en": {
      "stem": "Analyze why the 'circle of fifths' root progression is considered an 'all-purpose template' for harmonization.",
      "answer": "The circle of fifths (I→IV→VII°→III→VI→II→V→I) encompasses all standard diatonic triads in tonal order. It covers every functional role: I (tonic), IV (subdominant), V (dominant), and all secondary functions. It naturally creates tension-release cycles through dominant→tonic gravity. For beginners, it is the most complete single exercise for mastering diatonic harmony and voice leading simultaneously.",
      "tags": [
        "harmonization",
        "analysis"
      ]
    }
  },
  {
    "type": "analysis",
    "stem": "为小调配和声时，和声小调的七级升半音对配和声有什么影响？",
    "answer": "(1) V从小三和弦变成大三和弦（a小调E→E）；(2) V7从m7变成M7（E7比Em7张力大）；(3) VII级变成减七和弦；(4) 整体属功能张力增强，小调不再\"温柔\"而变得更能推动解决",
    "explain": "和声小调七级变化的影响",
    "difficulty": 2,
    "tags": [
      "配和声",
      "分析"
    ],
    "source": "原创",
    "id": "04-098",
    "chapter": 4,
    "en": {
      "stem": "When harmonizing in minor keys, how does the raised 7th scale degree (harmonic minor) affect the harmonization process?",
      "answer": "Raising the 7th degree in harmonic minor creates a major V chord (V) instead of v. This restores the dominant→tonic gravity (V→i) essential for tonal closure. The raised 7th also creates an augmented 6th interval with the minor 3rd (e.g., in A minor: F→G#), which must resolve properly. This alteration must be applied consistently whenever the V or vii° chord appears, but the raised note itself requires careful voice leading (typically resolves upward by semitone).",
      "tags": [
        "harmonization",
        "minor key",
        "analysis"
      ]
    }
  },
  {
    "type": "analysis",
    "stem": "配和声时\"前奏\"和\"尾声\"的和声设计原则。",
    "answer": "前奏：(1) 快速的可以是V持续或V→I循环，引导进入主调；(2) 慢的可以是I持续或调式暗示。尾声：(1) PAC完满结束；(2) 可加变格终止补充（IV→I）让收尾更柔和；(3) 主持续音持续到最后",
    "explain": "前奏尾声的和声设计",
    "difficulty": 2,
    "tags": [
      "配和声",
      "分析"
    ],
    "source": "原创",
    "id": "04-099",
    "chapter": 4,
    "en": {
      "stem": "Principles of harmonic design for introductions and codas when harmonizing music.",
      "answer": "Introductions (preludes): Generally establish the tonic key clearly, often using simple I or I→V progression. They may use dominant pedal points or tonic prolongation to set the key before the main theme enters. Codas (endings): Confirm the tonic with a strong PAC, possibly with added cadential 6/4 chords or multiple V→I repetitions to create a sense of closure. Both sections prioritize tonal clarity over harmonic complexity.",
      "tags": [
        "harmonization",
        "analysis"
      ]
    }
  },
  {
    "type": "analysis",
    "stem": "比较配和声中\"和声功能\"和\"声部连接\"的主次关系。",
    "answer": "声部连接是技术规范（平行禁、跳进规则等），和声功能是艺术意图。理想状态下两者融合。冲突时：(1) 局部可以为了好的声部连接而稍微牺牲功能纯粹性；(2) 但不能为了声部流畅而完全破坏功能循环逻辑",
    "explain": "功能与声部的主次",
    "difficulty": 2,
    "tags": [
      "配和声",
      "分析"
    ],
    "source": "原创",
    "id": "04-100",
    "chapter": 4,
    "en": {
      "stem": "Compare the priority of 'harmonic function' vs 'voice leading' in harmonization.",
      "answer": "Traditional pedagogy: harmonic function comes first — choose the right chord (I, IV, V, etc.) for each beat, then ensure correct voice leading. Some modern approaches: they are equal partners, with voice leading sometimes suggesting function choices. In practice: for simple homophonic music, function dominates; for polyphonic or contrapuntal music, voice leading may override strict function. The ideal is synthesis: good function + good voice leading. For beginners, prioritize function first, then fix voice leading — this is the most effective learning path.",
      "tags": [
        "harmonization",
        "analysis"
      ]
    }
  }
];
window.QUESTIONS_04=Q;
})();
