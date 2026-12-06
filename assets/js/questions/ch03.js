/* Ch03 声部写作 100题 */
(function(){
"use strict";
var Q=[
  {
    "type": "choice",
    "stem": "和声连接法的核心特征是？",
    "options": [
      "A. 所有声部都级进",
      "B. 共同音保持在一个声部",
      "C. 没有共同音",
      "D. 所有声部都跳进"
    ],
    "answer": "B",
    "explain": "共同音保持是和声连接法的标志性特征",
    "difficulty": 1,
    "tags": [
      "声部写作",
      "连接法"
    ],
    "source": "原创",
    "id": "03-001",
    "chapter": 3,
    "en": {
      "stem": "What is the core characteristic of harmonic connection?",
      "options": [
        "A. All voices stepwise motion",
        "B. Common tone held in one voice",
        "C. No common tones",
        "D. All voices leap"
      ],
      "explain": "Holding a common tone is the defining feature of harmonic connection.",
      "tags": [
        "Voice Leading",
        "Connection"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "旋律连接法的核心特征是？",
    "options": [
      "A. 有共同音保持",
      "B. 两个和弦有共同音但都不保持",
      "C. 所有声部同向",
      "D. 只有低音移动"
    ],
    "answer": "B",
    "explain": "旋律连接法=两和弦有共同音但所有声部都离开它，无保持",
    "difficulty": 1,
    "tags": [
      "声部写作",
      "连接法"
    ],
    "source": "原创",
    "id": "03-002",
    "chapter": 3,
    "en": {
      "stem": "What is the core characteristic of melodic connection?",
      "options": [
        "A. Common tone held",
        "B. Two chords have common tones but none are held",
        "C. All voices move in similar motion",
        "D. Only bass moves"
      ],
      "explain": "Melodic connection = two chords share common tones but all voices leave them — nothing is held.",
      "tags": [
        "Voice Leading",
        "Connection"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "四部和声中，和声连接法通常保持哪个声部的共同音？",
    "options": [
      "A. 高音部",
      "B. 中音部",
      "C. 次中音部（Tenor）",
      "D. 低音部"
    ],
    "answer": "C",
    "explain": "次中音部（Tenor）最常保持共同音，高音部最自由",
    "difficulty": 1,
    "tags": [
      "声部写作",
      "连接法"
    ],
    "source": "原创",
    "id": "03-003",
    "chapter": 3,
    "en": {
      "stem": "In four-part harmony, which voice typically holds the common tone in harmonic connection?",
      "options": [
        "A. Soprano",
        "B. Alto",
        "C. Tenor",
        "D. Bass"
      ],
      "explain": "The Tenor most often holds common tones; Soprano has the most freedom.",
      "tags": [
        "Voice Leading",
        "Connection"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "IV→V 连接中，如果用和声连接法，哪个音应保持？（C大调IV=F-A-C, V=G-B-D）",
    "options": [
      "A. F",
      "B. A",
      "C. C",
      "D. G"
    ],
    "answer": "C",
    "explain": "C是两和弦的共同音，应保持在次中音部",
    "difficulty": 1,
    "tags": [
      "声部写作",
      "连接法"
    ],
    "source": "原创",
    "id": "03-004",
    "chapter": 3,
    "en": {
      "stem": "IV→V connection, using harmonic connection — which tone should be held? (C major IV=F-A-C, V=G-B-D)",
      "options": [
        "A. F",
        "B. A",
        "C. C",
        "D. G"
      ],
      "explain": "C is the common tone between the two chords and should be held in the Tenor voice.",
      "tags": [
        "Voice Leading",
        "Connection"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "ii→V 连接（C大调Dm→G），两和弦共同音是？",
    "options": [
      "A. D",
      "B. F",
      "C. A",
      "D. 没有共同音"
    ],
    "answer": "D",
    "explain": "Dm=D-F-A，G=G-B-D，共同音是D",
    "difficulty": 1,
    "tags": [
      "声部写作",
      "连接法"
    ],
    "source": "原创",
    "id": "03-005",
    "chapter": 3,
    "en": {
      "stem": "ii→V connection (C major Dm→G), what common tone do the two chords share?",
      "options": [
        "A. D",
        "B. F",
        "C. A",
        "D. No common tone"
      ],
      "explain": "Dm=D-F-A, G=G-B-D — the common tone is D.",
      "tags": [
        "Voice Leading",
        "Connection"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "I→IV 连接（C→F），和声连接法保持的共同音是？",
    "options": [
      "A. C",
      "B. E",
      "C. G",
      "D. F"
    ],
    "answer": "A",
    "explain": "C是C和F的共同音（F-A-C），保持在次中音部",
    "difficulty": 1,
    "tags": [
      "声部写作",
      "连接法"
    ],
    "source": "原创",
    "id": "03-006",
    "chapter": 3,
    "en": {
      "stem": "I→IV connection (C→F), which common tone does harmonic connection hold?",
      "options": [
        "A. C",
        "B. E",
        "C. G",
        "D. F"
      ],
      "explain": "C is the common tone between C and F (F-A-C), held in the Tenor.",
      "tags": [
        "Voice Leading",
        "Connection"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "和声连接法的听感特点？",
    "options": [
      "A. 生硬、跳跃",
      "B. 平滑、连贯",
      "C. 紧张",
      "D. 完全无连接"
    ],
    "answer": "B",
    "explain": "共同音保持使和声连接法听起来平滑连贯",
    "difficulty": 1,
    "tags": [
      "声部写作",
      "连接法"
    ],
    "source": "原创",
    "id": "03-007",
    "chapter": 3,
    "en": {
      "stem": "What is the auditory characteristic of harmonic connection?",
      "options": [
        "A. Stiff, leaping",
        "B. Smooth, connected",
        "C. Tense",
        "D. Completely disconnected"
      ],
      "explain": "Harmonic connection creates a smooth, flowing sensation.",
      "tags": [
        "Voice Leading",
        "Connection"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "旋律连接法的听感特点？",
    "options": [
      "A. 过于平滑",
      "B. 紧凑、导向性强",
      "C. 不稳定",
      "D. 松散"
    ],
    "answer": "B",
    "explain": "旋律连接法所有声部都移动，有更强的导向性",
    "difficulty": 1,
    "tags": [
      "声部写作",
      "连接法"
    ],
    "source": "原创",
    "id": "03-008",
    "chapter": 3,
    "en": {
      "stem": "What is the auditory characteristic of melodic connection?",
      "options": [
        "A. Too smooth",
        "B. Tight, directional",
        "C. Unstable",
        "D. Loose"
      ],
      "explain": "Melodic connection sounds tight and has strong forward momentum.",
      "tags": [
        "Voice Leading",
        "Connection"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "V→I 连接中通常使用哪种连接法？",
    "options": [
      "A. 和声连接法（保持共同音）",
      "B. 旋律连接法（无保持）",
      "C. 都可以，视情况而定",
      "D. 只能和声连接法"
    ],
    "answer": "C",
    "explain": "V→I可以用两种，但PAC中常用和声连接法",
    "difficulty": 1,
    "tags": [
      "声部写作",
      "连接法"
    ],
    "source": "原创",
    "id": "03-009",
    "chapter": 3,
    "en": {
      "stem": "V→I connection typically uses which connection method?",
      "options": [
        "A. Harmonic connection (hold common tone)",
        "B. Melodic connection (no hold)",
        "C. Either depending on context",
        "D. Only harmonic connection"
      ],
      "explain": "V→I (G→C) shares the common tone G, usually handled by harmonic connection.",
      "tags": [
        "Voice Leading",
        "Connection"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "I→V 连接用旋律连接法时，声部运动方向是？",
    "options": [
      "A. 都上行",
      "B. 都下行",
      "C. 反向（高音上行则中音下行）",
      "D. 都保持"
    ],
    "answer": "C",
    "explain": "无共同音时，声部应反向进行避免平行",
    "difficulty": 1,
    "tags": [
      "声部写作",
      "连接法"
    ],
    "source": "原创",
    "id": "03-010",
    "chapter": 3,
    "en": {
      "stem": "I→V connection with melodic connection — what is the voice motion direction?",
      "options": [
        "A. All ascend",
        "B. All descend",
        "C. Contrary (if soprano ascends, alto descends)",
        "D. All held"
      ],
      "explain": "I→V has no common tones; melodic connection typically uses contrary motion for balance.",
      "tags": [
        "Voice Leading",
        "Connection"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "和声连接法中，除保持音外其他声部通常怎样？",
    "options": [
      "A. 跳进",
      "B. 平稳级进或小跳",
      "C. 同向",
      "D. 不动"
    ],
    "answer": "B",
    "explain": "保持音以外的声部通常平稳级进或小三度内小跳",
    "difficulty": 1,
    "tags": [
      "声部写作",
      "连接法"
    ],
    "source": "原创",
    "id": "03-011",
    "chapter": 3,
    "en": {
      "stem": "In harmonic connection, what do the other voices (besides the held tone) usually do?",
      "options": [
        "A. Leap",
        "B. Smooth stepwise or small leap",
        "C. Similar motion",
        "D. Stay still"
      ],
      "explain": "Besides the held tone, other voices move stepwise or with small leaps (within third).",
      "tags": [
        "Voice Leading",
        "Connection"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "平行五度和平行八度的定义？",
    "options": [
      "A. 两个声部同向移动后仍保持五度或八度",
      "B. 两个声部反向",
      "C. 一个声部跳五度",
      "D. 根音五度关系"
    ],
    "answer": "A",
    "explain": "平行=两个声部同向运动后音程不变",
    "difficulty": 1,
    "tags": [
      "声部写作",
      "连接法"
    ],
    "source": "原创",
    "id": "03-012",
    "chapter": 3,
    "en": {
      "stem": "Definition of parallel fifth and parallel octave?",
      "options": [
        "A. Two voices move similarly and remain a fifth/octave apart",
        "B. Two voices move contrarily",
        "C. One voice leaps a fifth",
        "D. Root relationship of fifth"
      ],
      "explain": "Parallel 5/8 = two voices move in similar motion and retain the fifth or octave interval.",
      "tags": [
        "Voice Leading",
        "Connection"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "下列哪种不是禁止的平行？",
    "options": [
      "A. 平行纯五度",
      "B. 平行纯八度",
      "C. 平行大三度",
      "D. 平行增五度"
    ],
    "answer": "C",
    "explain": "平行纯五/八度/增五度是禁止的，平行大小三度允许",
    "difficulty": 1,
    "tags": [
      "声部写作",
      "连接法"
    ],
    "source": "原创",
    "id": "03-013",
    "chapter": 3,
    "en": {
      "stem": "Which of the following is NOT a forbidden parallel?",
      "options": [
        "A. Parallel perfect fifth",
        "B. Parallel perfect octave",
        "C. Parallel major third",
        "D. Parallel augmented fifth"
      ],
      "explain": "Parallel thirds are allowed; parallel 5, 8, and augmented 5 are forbidden.",
      "tags": [
        "Voice Leading",
        "Connection"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "反平行八度是否允许？",
    "options": [
      "A. 绝对不允许",
      "B. 允许（反向运动的八度不是平行）",
      "C. 仅在终止式允许",
      "D. 仅在小调允许"
    ],
    "answer": "B",
    "explain": "反平行（反向）八度/五度是允许的",
    "difficulty": 1,
    "tags": [
      "声部写作",
      "连接法"
    ],
    "source": "原创",
    "id": "03-014",
    "chapter": 3,
    "en": {
      "stem": "Is contrary parallel octave allowed?",
      "options": [
        "A. Absolutely forbidden",
        "B. Allowed (octaves in contrary motion are not 'parallel')",
        "C. Only in cadences",
        "D. Only in minor keys"
      ],
      "explain": "Contrary motion preserves octaves without creating 'parallel' forbidden motion.",
      "tags": [
        "Voice Leading",
        "Connection"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "四部和声写作中，高音部音域通常控制在？",
    "options": [
      "A. 中央C到G4",
      "B. C4到C5或D5",
      "C. C3到G3",
      "D. 不限"
    ],
    "answer": "B",
    "explain": "高音部一般一个八度左右，C4到D5是常见范围",
    "difficulty": 1,
    "tags": [
      "声部写作",
      "连接法"
    ],
    "source": "原创",
    "id": "03-015",
    "chapter": 3,
    "en": {
      "stem": "In four-part harmony writing, the Soprano range is typically controlled within?",
      "options": [
        "A. Middle C to G4",
        "B. C4 to C5 or D5",
        "C. C3 to G3",
        "D. No limit"
      ],
      "explain": "Soprano range: C4 to C5 (about one octave above middle C).",
      "tags": [
        "Voice Leading",
        "Spacing"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "次中音部（Tenor）音域控制在？",
    "options": [
      "A. 与高音部相同",
      "B. C3到A3（约一个八度以下）",
      "C. C2到G2",
      "D. 不限"
    ],
    "answer": "B",
    "explain": "Tenor通常比中音部低三四度，C3-A3区域",
    "difficulty": 1,
    "tags": [
      "声部写作",
      "连接法"
    ],
    "source": "原创",
    "id": "03-016",
    "chapter": 3,
    "en": {
      "stem": "Tenor voice range control?",
      "options": [
        "A. Same as Soprano",
        "B. C3 to A3 (about an octave below Soprano)",
        "C. C2 to G2",
        "D. No limit"
      ],
      "explain": "Tenor range: C3 to A3, one octave below Soprano.",
      "tags": [
        "Voice Leading",
        "Spacing"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "四部和声中音部（Alto）应避免？",
    "options": [
      "A. 长时值",
      "B. 比高音部低",
      "C. 与高音部交叉",
      "D. 平稳连接"
    ],
    "answer": "C",
    "explain": "声部交叉（高音<中音或Tenor>中音）一般应避免",
    "difficulty": 1,
    "tags": [
      "声部写作",
      "连接法"
    ],
    "source": "原创",
    "id": "03-017",
    "chapter": 3,
    "en": {
      "stem": "In four-part harmony, Alto voice should avoid?",
      "options": [
        "A. Long note values",
        "B. Being lower than Soprano",
        "C. Voice crossing with Soprano",
        "D. Smooth connection"
      ],
      "explain": "Voice crossing (Alto above Soprano) is forbidden in standard four-part harmony.",
      "tags": [
        "Voice Leading",
        "Connection"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "低音部与次中音部（Tenor）应避免？",
    "options": [
      "A. 距离过近（小于纯五度）",
      "B. 距离过远",
      "C. 反方向",
      "D. 平稳连接"
    ],
    "answer": "A",
    "explain": "低音部与Tenor之间应保持至少纯五度距离，否则听起来浑浊",
    "difficulty": 1,
    "tags": [
      "声部写作",
      "连接法"
    ],
    "source": "原创",
    "id": "03-018",
    "chapter": 3,
    "en": {
      "stem": "Bass and Tenor voices should avoid?",
      "options": [
        "A. Being too close (less than perfect fifth)",
        "B. Being too far apart",
        "C. Contrary motion",
        "D. Smooth connection"
      ],
      "explain": "Minimum distance between Bass and Tenor should be perfect fifth to keep registers distinct.",
      "tags": [
        "Voice Leading",
        "Spacing"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "和声连接法的主要适用场景？",
    "options": [
      "A. 所有连接",
      "B. 功能组内连接（如I-IV-V）",
      "C. 远距离转调",
      "D. 终止式"
    ],
    "answer": "B",
    "explain": "功能组内连接常用和声连接法，有共同音可保持",
    "difficulty": 1,
    "tags": [
      "声部写作",
      "连接法"
    ],
    "source": "原创",
    "id": "03-019",
    "chapter": 3,
    "en": {
      "stem": "Main application scenario of harmonic connection?",
      "options": [
        "A. All connections",
        "B. Within function groups (e.g., I-IV-V)",
        "C. Distant modulation",
        "D. Cadences"
      ],
      "explain": "Harmonic connection is especially common within the same function group.",
      "tags": [
        "Voice Leading",
        "Connection"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "旋律连接法的主要适用场景？",
    "options": [
      "A. 任何场景",
      "B. 没有共同音的连接（如I-V, IV-vi）",
      "C. 终止式",
      "D. 延长记号"
    ],
    "answer": "B",
    "explain": "没有共同音时只能用旋律连接法，声部需反向",
    "difficulty": 1,
    "tags": [
      "声部写作",
      "连接法"
    ],
    "source": "原创",
    "id": "03-020",
    "chapter": 3,
    "en": {
      "stem": "Main application scenario of melodic connection?",
      "options": [
        "A. Any scenario",
        "B. Connections without common tones (e.g., I-V, IV-vi)",
        "C. Cadences",
        "D. Feratas"
      ],
      "explain": "Melodic connection is essential for chords without common tones (I-V, IV-vi, etc.).",
      "tags": [
        "Voice Leading",
        "Connection"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "四部和声四个声部从高到低是？",
    "options": [
      "A. 高音、中音、次中音、低音",
      "B. 高音、次中音、中音、低音",
      "C. 中音、高音、次中音、低音",
      "D. 高音、低音、中音、次中音"
    ],
    "answer": "A",
    "explain": "高音部Soprano、中音部Alto、次中音部Tenor、低音部Bass",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "规范"
    ],
    "source": "原创",
    "id": "03-021",
    "chapter": 3,
    "en": {
      "stem": "In four-part harmony, what are the four voices from high to low?",
      "options": [
        "A. Soprano, Alto, Tenor, Bass",
        "B. Soprano, Tenor, Alto, Bass",
        "C. Alto, Soprano, Tenor, Bass",
        "D. Bass, Tenor, Alto, Soprano"
      ],
      "explain": "The standard four-part voicing from highest to lowest is: Soprano (high voice), Alto (middle-high), Tenor (middle-low), Bass (lowest). Abbreviated SATB.",
      "tags": [
        "voicing",
        "four-part harmony"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "禁止哪些平行？（选最完整的）",
    "options": [
      "A. 仅平行五度",
      "B. 平行五度和平行八度",
      "C. 平行纯五度、纯八度、增五度",
      "D. 所有平行"
    ],
    "answer": "C",
    "explain": "禁纯五/纯八/增五的平行，大小三、六、七度的平行一般允许",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "规范"
    ],
    "source": "原创",
    "id": "03-022",
    "chapter": 3,
    "en": {
      "stem": "Which parallels are forbidden? (Choose the most complete)",
      "options": [
        "A. Only parallel fifths",
        "B. Parallel fifths and parallel octaves",
        "C. Parallel perfect fifths, perfect octaves, augmented fifths",
        "D. All parallels"
      ],
      "explain": "Forbidden: parallel perfect 5, perfect 8, augmented 5. Perfect 5/8 most strictly forbidden.",
      "tags": [
        "Voice Leading",
        "Connection"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "隐伏八度的定义？",
    "options": [
      "A. 两个声部跳进后成八度",
      "B. 一个声部跳进+一个声部级进，同向运动后成五或八度",
      "C. 两个声部同向跳进",
      "D. 两个声部反向成八度"
    ],
    "answer": "B",
    "explain": "隐伏=一声部跳、一声部平，同向运动后得到隐五/隐八",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "规范"
    ],
    "source": "原创",
    "id": "03-023",
    "chapter": 3,
    "en": {
      "stem": "Definition of hidden octave?",
      "options": [
        "A. Two voices leap to form octave",
        "B. One voice leaps + one voice steps, similar motion, forming fifth or octave",
        "C. Two voices leap similarly",
        "D. Two voices contrarily form octave"
      ],
      "explain": "Hidden 5/8 = leap in one voice + step in another, similar motion, arriving at 5/8.",
      "tags": [
        "Voice Leading",
        "Connection"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "隐伏五度/八度在什么情况下允许？",
    "options": [
      "A. 任何情况都不允许",
      "B. 只有高音部与低音部之间",
      "C. 只有中音声部之间",
      "D. 仅在终止式"
    ],
    "answer": "B",
    "explain": "隐五/隐八只在高-低声部之间被严格限制，内声部之间较宽松",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "规范"
    ],
    "source": "原创",
    "id": "03-024",
    "chapter": 3,
    "en": {
      "stem": "When are hidden fifth/octave allowed?",
      "options": [
        "A. Never allowed",
        "B. Only between Soprano and Bass",
        "C. Only between middle voices",
        "D. Only in cadences"
      ],
      "explain": "Hidden 5/8 are only allowed between the outer voices (Soprano and Bass), not inner voices.",
      "tags": [
        "Voice Leading",
        "Connection"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "高音部的跳进规则？",
    "options": [
      "A. 任何跳进都可以",
      "B. 避免大于六度的跳进；跳进后通常返回",
      "C. 只能级进",
      "D. 只能小跳（三度内）"
    ],
    "answer": "B",
    "explain": "高音部避免大于六度跳进；跳进后应反方向返回",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "规范"
    ],
    "source": "原创",
    "id": "03-025",
    "chapter": 3,
    "en": {
      "stem": "Soprano leap rules?",
      "options": [
        "A. Any leap allowed",
        "B. Avoid leaps larger than sixth; leap usually returns",
        "C. Only stepwise motion",
        "D. Only small leaps (within third)"
      ],
      "explain": "Soprano avoids leaps > sixth; after a large leap, usually returns in contrary motion.",
      "tags": [
        "Voice Leading",
        "Connection"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "中声部和次中音部的跳进规则？",
    "options": [
      "A. 比高音部宽松",
      "B. 比高音部更严格",
      "C. 和高音部一样严格",
      "D. 完全没有限制"
    ],
    "answer": "A",
    "explain": "内声部跳进限制比高音部宽松，但也避免大跳",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "规范"
    ],
    "source": "原创",
    "id": "03-026",
    "chapter": 3,
    "en": {
      "stem": "Inner voices (Alto and Tenor) leap rules?",
      "options": [
        "A. More flexible than Soprano",
        "B. More strict than Soprano",
        "C. Same strictness as Soprano",
        "D. No restrictions"
      ],
      "explain": "Inner voices have more flexibility with leaps than Soprano — they can handle larger leaps.",
      "tags": [
        "Voice Leading",
        "Connection"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "低音部的跳进规则？",
    "options": [
      "A. 比其他声部严格",
      "B. 比高音部宽松，常用五度/四度跳进",
      "C. 只能级进",
      "D. 禁止任何跳进"
    ],
    "answer": "B",
    "explain": "低音部常用五/四度跳进（如I→V），比其他声部更灵活",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "规范"
    ],
    "source": "原创",
    "id": "03-027",
    "chapter": 3,
    "en": {
      "stem": "Bass voice leap rules?",
      "options": [
        "A. Stricter than other voices",
        "B. More flexible than Soprano, commonly uses fifth/fourth leaps",
        "C. Only stepwise motion",
        "D. No leaps allowed"
      ],
      "explain": "Bass is the most flexible — fifth/fourth leaps are characteristic and common.",
      "tags": [
        "Voice Leading",
        "Connection"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "四部和声中，每个和弦必须有？",
    "options": [
      "A. 四个不同的音",
      "B. 至少三和弦的三个音，根音必须有",
      "C. 可以省略任何音",
      "D. 必须是七和弦"
    ],
    "answer": "B",
    "explain": "三和弦可省略五音（重复根音），七和弦一般不省略音",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "规范"
    ],
    "source": "原创",
    "id": "03-028",
    "chapter": 3,
    "en": {
      "stem": "In four-part harmony, every chord must have?",
      "options": [
        "A. Four different notes",
        "B. At least the three triad tones, root must be present",
        "C. Any tone can be omitted",
        "D. Must be a seventh chord"
      ],
      "explain": "Triads must have at least root + third + fifth; root must always be present.",
      "tags": [
        "Voice Leading",
        "Spacing"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "三和弦的重复音规则？",
    "options": [
      "A. 优先重复三音",
      "B. 优先重复根音，其次五音",
      "C. 只能重复三音",
      "D. 可以重复任何"
    ],
    "answer": "B",
    "explain": "三和弦优先重复根音（最稳定），其次五音，一般不重复三音",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "规范"
    ],
    "source": "原创",
    "id": "03-029",
    "chapter": 3,
    "en": {
      "stem": "Doubling rules for triads?",
      "options": [
        "A. Prefer doubling third",
        "B. Prefer doubling root, then fifth",
        "C. Only double third",
        "D. Can double any"
      ],
      "explain": "Priority: root (most common) → fifth → third (rare). Third is rarely doubled.",
      "tags": [
        "Voice Leading",
        "Spacing"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "属七和弦的重复音规则？",
    "options": [
      "A. 必须四个音齐全",
      "B. 可以省略三音",
      "C. 可以省略七音",
      "D. 可以省略根音"
    ],
    "answer": "A",
    "explain": "属七和弦包含不稳定的三全音，四个音必须齐全，不能省略",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "规范"
    ],
    "source": "原创",
    "id": "03-030",
    "chapter": 3,
    "en": {
      "stem": "Doubling rules for dominant seventh?",
      "options": [
        "A. Must have all four tones",
        "B. Can omit third",
        "C. Can omit seventh",
        "D. Can omit root"
      ],
      "explain": "V7 ideally has all four tones; may omit root and double fifth in four-part.",
      "tags": [
        "Voice Leading",
        "Spacing"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "导七和弦能否省略音？",
    "options": [
      "A. 可以省略根音",
      "B. 可以省略三音",
      "C. 一般四个音齐全（减七和弦）",
      "D. 可以省略五音"
    ],
    "answer": "C",
    "explain": "减七/半减七也有三全音，四个音必须齐全",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "规范"
    ],
    "source": "原创",
    "id": "03-031",
    "chapter": 3,
    "en": {
      "stem": "Can leading-tone seventh omit tones?",
      "options": [
        "A. Can omit root",
        "B. Can omit third",
        "C. Usually all four present (diminished seventh)",
        "D. Can omit fifth"
      ],
      "explain": "Leading-tone seventh (especially diminished seventh) usually has all four tones present.",
      "tags": [
        "Voice Leading",
        "Spacing"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "四部和声中声部交叉是否绝对禁止？",
    "options": [
      "A. 是，绝对禁止",
      "B. 基本禁止，但七和弦可能暂时允许",
      "C. 完全允许",
      "D. 仅在终止式禁止"
    ],
    "answer": "B",
    "explain": "声部交叉（高音低于中音等）基本禁止，但短暂经过性交叉偶见",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "规范"
    ],
    "source": "原创",
    "id": "03-032",
    "chapter": 3,
    "en": {
      "stem": "Is voice crossing absolutely forbidden in four-part harmony?",
      "options": [
        "A. Yes, absolutely forbidden",
        "B. Generally forbidden, but seventh chords may temporarily allow it",
        "C. Completely allowed",
        "D. Only forbidden in cadences"
      ],
      "explain": "Voice crossing is generally forbidden, but seventh chord resolution may temporarily allow it.",
      "tags": [
        "Voice Leading",
        "Connection"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "为什么低音部和Tenor不能靠太近？",
    "options": [
      "A. 听起来浑浊",
      "B. 音程太近不协和",
      "C. 和声功能不清楚",
      "D. 声部不稳定"
    ],
    "answer": "A",
    "explain": "低音部低频，如果跟Tenor太近会产生浑浊的音响",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "规范"
    ],
    "source": "原创",
    "id": "03-033",
    "chapter": 3,
    "en": {
      "stem": "Why can't Bass and Tenor be too close?",
      "options": [
        "A. Sounds muddy",
        "B. Intervals too close are dissonant",
        "C. Harmonic function unclear",
        "D. Voice unstable"
      ],
      "explain": "Bass and Tenor too close (< perfect fifth) sounds muddy and obscures the register.",
      "tags": [
        "Voice Leading",
        "Spacing"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "四部和声高音部跳进后返回的原因？",
    "options": [
      "A. 美学需要",
      "B. 大跳产生的张力需要通过反向返回释放",
      "C. 避免平行",
      "D. 保持声部平稳"
    ],
    "answer": "B",
    "explain": "大跳产生不稳定感，反向返回能让声部重新稳定下来",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "规范"
    ],
    "source": "原创",
    "id": "03-034",
    "chapter": 3,
    "en": {
      "stem": "Why should Soprano return after a leap?",
      "options": [
        "A. Aesthetic need",
        "B. Tension from large leap requires contrary return to resolve",
        "C. Avoid parallels",
        "D. Keep voices smooth"
      ],
      "explain": "Large leaps create tension; contrary return releases this tension and maintains balance.",
      "tags": [
        "Voice Leading",
        "Connection"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "四部和声中\"省略五音、重复根音\"最常见于？",
    "options": [
      "A. 任何和弦",
      "B. 三和弦的第二转位",
      "C. 七和弦",
      "D. 只有I级和弦"
    ],
    "answer": "B",
    "explain": "四六和弦（二转位）常省略五音重复根音以加强和弦结构",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "规范"
    ],
    "source": "原创",
    "id": "03-035",
    "chapter": 3,
    "en": {
      "stem": "In four-part harmony, 'omit fifth, double root' is most common in?",
      "options": [
        "A. Any chord",
        "B. Second inversion triads",
        "C. Seventh chords",
        "D. Only I chords"
      ],
      "explain": "Second inversion triads (6/4 chords) often omit the fifth (which is in bass) and double the root.",
      "tags": [
        "Voice Leading",
        "Spacing"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "三音跳进规则指的是？",
    "options": [
      "A. 三音可以跳进",
      "B. 当从三音在低音位置的和弦（一转）时，次中音部的三音可跳进",
      "C. 只有三音能跳进",
      "D. 跳进后必须到三音"
    ],
    "answer": "B",
    "explain": "三音跳进是专门的声部写作技巧，限于特定条件下Tenor的三音",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "三音跳进"
    ],
    "source": "原创",
    "id": "03-036",
    "chapter": 3,
    "en": {
      "stem": "What does 'third leap rule' refer to?",
      "options": [
        "A. Third can leap",
        "B. When from a first-inversion chord (third in bass), the Tenor's third can leap",
        "C. Only thirds can leap",
        "D. After leap must land on third"
      ],
      "explain": "Third leap: Tenor's third leaps when previous chord is first inversion (third in bass).",
      "tags": [
        "Voice Leading",
        "Third Leap"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "三音跳进通常发生在哪个声部？",
    "options": [
      "A. 高音部",
      "B. 中音部",
      "C. 次中音部（Tenor）",
      "D. 低音部"
    ],
    "answer": "C",
    "explain": "三音跳进特指Tenor声部的跳进",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "三音跳进"
    ],
    "source": "原创",
    "id": "03-037",
    "chapter": 3,
    "en": {
      "stem": "Which voice does third leap usually occur in?",
      "options": [
        "A. Soprano",
        "B. Alto",
        "C. Tenor",
        "D. Bass"
      ],
      "explain": "Third leap occurs in the Tenor voice specifically.",
      "tags": [
        "Voice Leading",
        "Third Leap"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "触发三音跳进的条件之一是？",
    "options": [
      "A. 前一和弦是根音位置",
      "B. 前一和弦是三音在低音的第一转位",
      "C. 后一和弦是转位",
      "D. 两和弦距离远"
    ],
    "answer": "B",
    "explain": "前一和弦三音在低音（一转），Tenor的三音可以有跳进",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "三音跳进"
    ],
    "source": "原创",
    "id": "03-038",
    "chapter": 3,
    "en": {
      "stem": "One condition triggering third leap?",
      "options": [
        "A. Previous chord is root position",
        "B. Previous chord is first inversion (third in bass)",
        "C. Next chord is inversion",
        "D. Two chords are distant"
      ],
      "explain": "Trigger: previous chord = first inversion (third in bass).",
      "tags": [
        "Voice Leading",
        "Third Leap"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "三音跳进后，次中音部应该？",
    "options": [
      "A. 保持不动",
      "B. 反向返回",
      "C. 继续同向",
      "D. 跳进到根音"
    ],
    "answer": "B",
    "explain": "三音跳进后Tenor应反向返回，与高音部形成呼应",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "三音跳进"
    ],
    "source": "原创",
    "id": "03-039",
    "chapter": 3,
    "en": {
      "stem": "After third leap, Tenor should?",
      "options": [
        "A. Stay still",
        "B. Return in contrary motion",
        "C. Continue similar motion",
        "D. Leap to root"
      ],
      "explain": "After the leap, Tenor returns in contrary motion.",
      "tags": [
        "Voice Leading",
        "Third Leap"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "三音跳进的方向通常与高音部？",
    "options": [
      "A. 同向",
      "B. 反向",
      "C. 无关",
      "D. 一致"
    ],
    "answer": "B",
    "explain": "三音跳进方向与高音部反向，避免平行",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "三音跳进"
    ],
    "source": "原创",
    "id": "03-040",
    "chapter": 3,
    "en": {
      "stem": "Third leap direction usually vs. Soprano?",
      "options": [
        "A. Similar",
        "B. Contrary",
        "C. Unrelated",
        "D. Same"
      ],
      "explain": "Tenor's third leap is usually in contrary motion to Soprano.",
      "tags": [
        "Voice Leading",
        "Third Leap"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "三音跳进的典型应用场景？",
    "options": [
      "A. I-IV 连接",
      "B. I-V 连接",
      "C. I⁶-IV 连接（前和弦一转）",
      "D. ii-V 连接"
    ],
    "answer": "C",
    "explain": "I⁶（三音E在低音）后接IV，Tenor的E可以三音跳进",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "三音跳进"
    ],
    "source": "原创",
    "id": "03-041",
    "chapter": 3,
    "en": {
      "stem": "Typical application scenario of third leap?",
      "options": [
        "A. I-IV connection",
        "B. I-V connection",
        "C. I⁶-IV connection (previous chord is first inversion)",
        "D. ii-V connection"
      ],
      "explain": "I⁶-IV: I⁶ is first inversion (third E in bass); Tenor holds E, leaps.",
      "tags": [
        "Voice Leading",
        "Third Leap"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "三音跳进是否会产生平行五度？",
    "options": [
      "A. 一定会",
      "B. 不会，因为与高音部反向",
      "C. 可能，需要小心",
      "D. 一定会产生平行"
    ],
    "answer": "B",
    "explain": "反向运动避免了平行五/八度",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "三音跳进"
    ],
    "source": "原创",
    "id": "03-042",
    "chapter": 3,
    "en": {
      "stem": "Will third leap produce parallel fifths?",
      "options": [
        "A. Always",
        "B. No, because contrary motion with Soprano",
        "C. Possibly, need caution",
        "D. Always produces parallels"
      ],
      "explain": "By moving contrary to Soprano, third leap avoids parallel fifths/octaves.",
      "tags": [
        "Voice Leading",
        "Third Leap"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "三音跳进是四部和声中的？",
    "options": [
      "A. 错误",
      "B. 可选技巧",
      "C. 强制规则",
      "D. 仅古典时期使用"
    ],
    "answer": "B",
    "explain": "三音跳进是一种可选的声部写作技巧，用于丰富织体",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "三音跳进"
    ],
    "source": "原创",
    "id": "03-043",
    "chapter": 3,
    "en": {
      "stem": "Third leap is what in four-part harmony?",
      "options": [
        "A. Error",
        "B. Optional technique",
        "C. Mandatory rule",
        "D. Only Classical period"
      ],
      "explain": "Third leap is an optional technique for specific situations.",
      "tags": [
        "Voice Leading",
        "Third Leap"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "三音跳进后Tenor应落回什么位置？",
    "options": [
      "A. 前和弦三音的高八度",
      "B. 后和弦的根音或五音",
      "C. 任意音",
      "D. 后和弦的七音"
    ],
    "answer": "B",
    "explain": "三音跳进后Tenor落在后和弦的根音或五音上",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "三音跳进"
    ],
    "source": "原创",
    "id": "03-044",
    "chapter": 3,
    "en": {
      "stem": "After third leap, where should Tenor land?",
      "options": [
        "A. Upper octave of previous chord's third",
        "B. Root or fifth of following chord",
        "C. Any tone",
        "D. Seventh of following chord"
      ],
      "explain": "After leap, Tenor lands on root or fifth of the following chord.",
      "tags": [
        "Voice Leading",
        "Third Leap"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "三音跳进的跳进距离通常是？",
    "options": [
      "A. 三度",
      "B. 五度或六度",
      "C. 七度",
      "D. 八度"
    ],
    "answer": "B",
    "explain": "三音跳进通常是五度或六度，比一般跳进大",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "三音跳进"
    ],
    "source": "原创",
    "id": "03-045",
    "chapter": 3,
    "en": {
      "stem": "Third leap distance is usually?",
      "options": [
        "A. Third",
        "B. Fifth or sixth",
        "C. Seventh",
        "D. Octave"
      ],
      "explain": "Third leap is typically a fifth or sixth (moving from third to root/fifth).",
      "tags": [
        "Voice Leading",
        "Third Leap"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "和弦转换的定义？",
    "options": [
      "A. 和弦根音改变但低音不变",
      "B. 同一根音和弦改变低音位置（转位之间的切换）",
      "C. 根音和低音都变",
      "D. 低音保持根音不变"
    ],
    "answer": "B",
    "explain": "和弦转换=同一根音和弦在不同转位之间切换，低音改变",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "四六和弦"
    ],
    "source": "原创",
    "id": "03-046",
    "chapter": 3,
    "en": {
      "stem": "Definition of chord exchange?",
      "options": [
        "A. Chord root changes but bass stays same",
        "B. Same root chord changes bass position (switching between inversions)",
        "C. Both root and bass change",
        "D. Bass stays on root"
      ],
      "explain": "Chord exchange = same root, different inversion (bass position changes).",
      "tags": [
        "Voice Leading",
        "Chord Exchange"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "和弦转换的典型例子？",
    "options": [
      "A. C → F",
      "B. C → C/E",
      "C. C/E → F",
      "D. C → G"
    ],
    "answer": "B",
    "explain": "C到C/E是同根音C和弦从原位到一转的转换",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "四六和弦"
    ],
    "source": "原创",
    "id": "03-047",
    "chapter": 3,
    "en": {
      "stem": "Typical example of chord exchange?",
      "options": [
        "A. C → F",
        "B. C → C/E",
        "C. C/E → F",
        "D. C → G"
      ],
      "explain": "C (root pos.) → C/E (first inversion) = chord exchange (same root, different bass).",
      "tags": [
        "Voice Leading",
        "Chord Exchange"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "和弦转换主要用来？",
    "options": [
      "A. 改变和声功能",
      "B. 让低音线流畅（根音→三音→五音的平稳）",
      "C. 增加不协和",
      "D. 终止"
    ],
    "answer": "B",
    "explain": "和弦转换使低音线在同一根音的不同音级间平稳移动",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "四六和弦"
    ],
    "source": "原创",
    "id": "03-048",
    "chapter": 3,
    "en": {
      "stem": "Chord exchange mainly used to?",
      "options": [
        "A. Change harmonic function",
        "B. Make bass line flow smoothly (root→third→fifth progression)",
        "C. Increase dissonance",
        "D. Cadence"
      ],
      "explain": "Chord exchange's main purpose: smooth bass line without changing function.",
      "tags": [
        "Voice Leading",
        "Chord Exchange"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "辅助四六和弦的结构？",
    "options": [
      "A. I-IV之间的IV二转",
      "B. V与I之间的I二转（I-V⁶⁴-I的中间）",
      "C. 任何二转",
      "D. 终止式的K46"
    ],
    "answer": "B",
    "explain": "辅助四六=V和I之间的I⁶⁴，装饰V→I的进行",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "四六和弦"
    ],
    "source": "原创",
    "id": "03-049",
    "chapter": 3,
    "en": {
      "stem": "Structure of auxiliary 6/4 chord?",
      "options": [
        "A. Second inversion of IV between I and IV",
        "B. Second inversion of I between V and I (middle of I-V⁶⁴-I)",
        "C. Any second inversion",
        "D. Cadential K46"
      ],
      "explain": "Auxiliary 6/4 = I⁶⁴ between V and I, with same bass before and after.",
      "tags": [
        "Voice Leading",
        "6/4 Chord"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "经过四六和弦的位置？",
    "options": [
      "A. 强拍",
      "B. 弱拍，在两个不同根音的六和弦之间",
      "C. 终止式",
      "D. 乐句开头"
    ],
    "answer": "B",
    "explain": "经过四六在弱拍、低音级进、连接两个不同根音的六和弦",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "四六和弦"
    ],
    "source": "原创",
    "id": "03-050",
    "chapter": 3,
    "en": {
      "stem": "Position of passing 6/4 chord?",
      "options": [
        "A. Strong beat",
        "B. Weak beat, between two different-root first-inversion chords",
        "C. Cadence",
        "D. Phrase beginning"
      ],
      "explain": "Passing 6/4 is on a weak beat, connecting two first inversion chords of different roots.",
      "tags": [
        "Voice Leading",
        "6/4 Chord"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "K₄⁶ 和 辅助四六 的区别？",
    "options": [
      "A. 都是I⁶⁴，功能不同",
      "B. K46在终止V前，辅助四六在V→I之间",
      "C. K46在弱拍",
      "D. 没有区别"
    ],
    "answer": "B",
    "explain": "K46=I⁶⁴在V前（终止用），辅助四六=I⁶⁴在V→I之间（装饰用）",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "四六和弦"
    ],
    "source": "原创",
    "id": "03-051",
    "chapter": 3,
    "en": {
      "stem": "Difference between K₄⁶ and auxiliary 6/4?",
      "options": [
        "A. Both are I⁶⁴, different function",
        "B. K46 before cadential V, auxiliary 6/4 between V and I",
        "C. K46 on weak beat",
        "D. No difference"
      ],
      "explain": "K46 = cadential I⁶⁴ before V; auxiliary = decorative I⁶⁴ between V and I.",
      "tags": [
        "Voice Leading",
        "6/4 Chord"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "经过四六和弦（passing 6/4）的低音线特征？",
    "options": [
      "A. 保持",
      "B. 级进上行或下行",
      "C. 跳进",
      "D. 不确定"
    ],
    "answer": "B",
    "explain": "经过四六的低音是级进的（如C→D→E经过D的二转G/D）",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "四六和弦"
    ],
    "source": "原创",
    "id": "03-052",
    "chapter": 3,
    "en": {
      "stem": "Bass line characteristic of passing 6/4?",
      "options": [
        "A. Held",
        "B. Stepwise ascending or descending",
        "C. Leap",
        "D. Uncertain"
      ],
      "explain": "Passing 6/4 bass moves stepwise (ascending or descending).",
      "tags": [
        "Voice Leading",
        "6/4 Chord"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "辅助四六和弦（auxiliary 6/4）的低音线特征？",
    "options": [
      "A. 保持（前后低音相同）",
      "B. 级进",
      "C. 跳进",
      "D. 不确定"
    ],
    "answer": "A",
    "explain": "辅助四六前后低音相同，中间插入二转（如C→C/G→C）",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "四六和弦"
    ],
    "source": "原创",
    "id": "03-053",
    "chapter": 3,
    "en": {
      "stem": "Bass line characteristic of auxiliary 6/4?",
      "options": [
        "A. Held (same bass before and after)",
        "B. Stepwise",
        "C. Leap",
        "D. Uncertain"
      ],
      "explain": "Auxiliary 6/4 has the same bass note before and after (the dominant).",
      "tags": [
        "Voice Leading",
        "6/4 Chord"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "下列哪个不是\"不稳定四六\"？",
    "options": [
      "A. K₄⁶",
      "B. 经过四六",
      "C. 辅助四六",
      "D. I⁶（第一转位）"
    ],
    "answer": "D",
    "explain": "I⁶是第一转位，不是四六；三类四六都是二转",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "四六和弦"
    ],
    "source": "原创",
    "id": "03-054",
    "chapter": 3,
    "en": {
      "stem": "Which is NOT an 'unstable 6/4'?",
      "options": [
        "A. K₄⁶",
        "B. Passing 6/4",
        "C. Auxiliary 6/4",
        "D. I⁶ (first inversion)"
      ],
      "explain": "I⁶ is a first inversion — not a 6/4 chord. All others are decorative 6/4 chords.",
      "tags": [
        "Voice Leading",
        "6/4 Chord"
      ]
    }
  },
  {
    "type": "choice",
    "stem": "四类四六和弦的正确分类？",
    "options": [
      "A. K46、经过四六、辅助四六、琶音四六",
      "B. K46、装饰四六、经过四六、终止四六",
      "C. 只有前三种",
      "D. 有六种"
    ],
    "answer": "A",
    "explain": "常见分类：K46(终止)、经过四六、辅助四六、琶音(arpeggiated)四六",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "四六和弦"
    ],
    "source": "原创",
    "id": "03-055",
    "chapter": 3,
    "en": {
      "stem": "Correct classification of four types of 6/4 chords?",
      "options": [
        "A. K46, passing 6/4, auxiliary 6/4, arpeggiated 6/4",
        "B. K46, decorative 6/4, passing 6/4, cadential 6/4",
        "C. Only the first three",
        "D. There are six types"
      ],
      "explain": "Four 6/4 types: cadential (K46), passing, auxiliary, and arpeggiated.",
      "tags": [
        "Voice Leading",
        "6/4 Chord"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "C大调 I→IV 和声连接法保持的共同音是__（音名）",
    "answer": "C",
    "explain": "I=C-E-G, IV=F-A-C，共同音C",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "填空"
    ],
    "source": "原创",
    "id": "03-056",
    "chapter": 3,
    "en": {
      "stem": "In C major I→IV harmonic connection, what is the held common tone (note name)?",
      "answer": "C",
      "explain": "C is common to both I=C-E-G and IV=F-A-C.",
      "tags": [
        "Voice Leading",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "和声连接法：共同音保持在__声部（声部名称）",
    "answer": "次中音 Tenor",
    "explain": "Tenor最常保持共同音",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "填空"
    ],
    "source": "原创",
    "id": "03-057",
    "chapter": 3,
    "en": {
      "stem": "Harmonic connection: common tone held in which voice?",
      "answer": "Tenor",
      "explain": "The Tenor voice most often holds the common tone between chords.",
      "tags": [
        "voice leading",
        "harmonic connection"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "四部和声从高到低四个声部：高音Soprano、__、__、低音Bass",
    "answer": "中音Alto 次中音Tenor",
    "explain": "四部和声名称",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "填空"
    ],
    "source": "原创",
    "id": "03-058",
    "chapter": 3,
    "en": {
      "stem": "Four voices from high to low: Soprano, __, __, Bass",
      "answer": "Alto, Tenor",
      "explain": "Soprano→Alto→Tenor→Bass.",
      "tags": [
        "Voice Leading",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "平行__和平行__是和声写作中严格禁止的",
    "answer": "纯五度 纯八度",
    "explain": "禁平行五/八/增五",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "填空"
    ],
    "source": "原创",
    "id": "03-059",
    "chapter": 3,
    "en": {
      "stem": "Parallel __ and parallel __ are strictly forbidden in harmony writing",
      "answer": "perfect fifth; perfect octave",
      "explain": "Parallel perfect 5 and perfect 8 are the most strictly forbidden.",
      "tags": [
        "Voice Leading",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "高音部一般避免大于__度的跳进，且跳进后应__",
    "answer": "六 反方向返回",
    "explain": "高音部跳进规则",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "填空"
    ],
    "source": "原创",
    "id": "03-060",
    "chapter": 3,
    "en": {
      "stem": "Soprano generally avoids leaps larger than __ and should __ after leaping",
      "answer": "six; return in contrary motion",
      "explain": "Soprano avoids leaps > sixth and returns in contrary motion.",
      "tags": [
        "Voice Leading",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "I→V 没有共同音，应使用__连接法",
    "answer": "旋律",
    "explain": "无共同音时用旋律连接法，声部反向",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "填空"
    ],
    "source": "原创",
    "id": "03-061",
    "chapter": 3,
    "en": {
      "stem": "I→V has no common tones, should use __ connection",
      "answer": "melodic",
      "explain": "No common tones → melodic connection.",
      "tags": [
        "Voice Leading",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "三音跳进特指__声部的跳进",
    "answer": "次中音 Tenor",
    "explain": "三音跳进在Tenor",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "填空"
    ],
    "source": "原创",
    "id": "03-062",
    "chapter": 3,
    "en": {
      "stem": "Third leap specifically refers to leaps in the __ voice",
      "answer": "Tenor",
      "explain": "Third leap exclusively occurs in Tenor.",
      "tags": [
        "Voice Leading",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "和弦转换是__根音、__低音位置",
    "answer": "同 改",
    "explain": "同根音和弦换低音位置（转位切换）",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "填空"
    ],
    "source": "原创",
    "id": "03-063",
    "chapter": 3,
    "en": {
      "stem": "Chord exchange is __ root, __ bass position",
      "answer": "same; changed",
      "explain": "Same root, different bass position (different inversion).",
      "tags": [
        "Voice Leading",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "辅助四六和弦位于__和__之间",
    "answer": "V I",
    "explain": "辅助四六=V-I之间的I⁶⁴",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "填空"
    ],
    "source": "原创",
    "id": "03-064",
    "chapter": 3,
    "en": {
      "stem": "Auxiliary 6/4 chord lies between __ and __",
      "answer": "V; I",
      "explain": "Auxiliary 6/4 = decorative I⁶⁴ between V and I.",
      "tags": [
        "Voice Leading",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "经过四六和弦位于__拍，低音__进行",
    "answer": "弱 级进",
    "explain": "经过四六的节拍和低音特征",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "填空"
    ],
    "source": "原创",
    "id": "03-065",
    "chapter": 3,
    "en": {
      "stem": "Passing 6/4 chord is on __ beat, with __ bass motion",
      "answer": "weak; stepwise",
      "explain": "On weak beat, bass moves stepwise.",
      "tags": [
        "Voice Leading",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "C大调 II→V（Dm→G）两和弦的共同音是__",
    "answer": "D",
    "explain": "Dm=D-F-A, G=G-B-D，共同音D",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "填空"
    ],
    "source": "原创",
    "id": "03-066",
    "chapter": 3,
    "en": {
      "stem": "In C major ii→V (Dm→G), common tone is __",
      "answer": "D",
      "explain": "Dm=D-F-A, G=G-B-D; common tone = D.",
      "tags": [
        "Voice Leading",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "属七和弦必须有__个音齐全，不能省略",
    "answer": "4",
    "explain": "属七含三全音，必须四音齐全",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "填空"
    ],
    "source": "原创",
    "id": "03-067",
    "chapter": 3,
    "en": {
      "stem": "Dominant seventh must have all __ tones present, cannot be omitted",
      "answer": "4",
      "explain": "V7 ideally has all four tones (root, third, fifth, seventh).",
      "tags": [
        "Voice Leading",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "三和弦一般优先重复__音，其次__音，不重复三音",
    "answer": "根 五",
    "explain": "三和弦重复规则",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "填空"
    ],
    "source": "原创",
    "id": "03-068",
    "chapter": 3,
    "en": {
      "stem": "Triads generally prefer doubling __ tone, then __ tone, avoid doubling third",
      "answer": "root; fifth",
      "explain": "Priority: root → fifth → rarely third.",
      "tags": [
        "Voice Leading",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "隐伏五度=一声部__+一声部__，同向运动后成五度",
    "answer": "跳进 级进",
    "explain": "隐伏五度的定义",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "填空"
    ],
    "source": "原创",
    "id": "03-069",
    "chapter": 3,
    "en": {
      "stem": "Hidden fifth = one voice __ + one voice __, similar motion to fifth",
      "answer": "leaps; steps",
      "explain": "Hidden 5: leap + step, similar motion, arriving at 5.",
      "tags": [
        "Voice Leading",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "低音部与Tenor之间至少保持__度距离",
    "answer": "纯五",
    "explain": "避免浑浊音响",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "填空"
    ],
    "source": "原创",
    "id": "03-070",
    "chapter": 3,
    "en": {
      "stem": "Bass and Tenor should maintain at least __ interval distance",
      "answer": "perfect fifth",
      "explain": "Minimum distance: perfect fifth.",
      "tags": [
        "Voice Leading",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "反平行五度是__的（允许/禁止）",
    "answer": "允许",
    "explain": "反向运动不是平行，允许",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "填空"
    ],
    "source": "原创",
    "id": "03-071",
    "chapter": 3,
    "en": {
      "stem": "Contrary parallel fifths are __ (allowed/forbidden)",
      "answer": "allowed",
      "explain": "Contrary motion preserves interval without creating 'parallel' motion.",
      "tags": [
        "Voice Leading",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "C大调 I⁶→IV 连接中，如果用三音跳进，Tenor声部跳的是音__",
    "answer": "E（三音）",
    "explain": "I⁶是三音E在低音，Tenor可能有E的跳进",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "填空"
    ],
    "source": "原创",
    "id": "03-072",
    "chapter": 3,
    "en": {
      "stem": "In C major I⁶→IV with third leap, Tenor leaps from tone __",
      "answer": "E (the third)",
      "explain": "I⁶ first inversion = E in bass; Tenor holds E (third) then leaps.",
      "tags": [
        "Voice Leading",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "K₄⁶是__的第二转位（哪个和弦）",
    "answer": "I 主和弦",
    "explain": "K46=I⁶⁴",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "填空"
    ],
    "source": "原创",
    "id": "03-073",
    "chapter": 3,
    "en": {
      "stem": "K₄⁶ is the second inversion of which chord?",
      "answer": "I (tonic)",
      "explain": "K46 = I⁶⁴, second inversion of the tonic.",
      "tags": [
        "Voice Leading",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "K₄⁶在终止式中的位置是__之前",
    "answer": "V 或 V7 属和弦",
    "explain": "K46必须在V前",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "填空"
    ],
    "source": "原创",
    "id": "03-074",
    "chapter": 3,
    "en": {
      "stem": "Position of K₄⁶ in cadence: before __",
      "answer": "V (or V7, dominant chord)",
      "explain": "K46 appears before V in the cadence progression.",
      "tags": [
        "Voice Leading",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "C大调辅助四六和弦（I⁶⁴）前后的低音都是__",
    "answer": "C（或G？V=G时低音是G，I=C时低音是C...辅助四六是V→I之间的I⁶⁴，所以前后低音是G和C？不对）",
    "explain": "辅助四六前后低音通常是V的低音和I的低音？其实辅助四六的低音是I的五音G，前后V也是G，所以保持G",
    "difficulty": 3,
    "tags": [
      "声部写作",
      "填空"
    ],
    "source": "原创",
    "id": "03-075",
    "chapter": 3,
    "en": {
      "stem": "C major auxiliary 6/4 (I⁶⁴) — bass notes before and after are both __",
      "answer": "G",
      "explain": "Auxiliary 6/4 = I⁶⁴ between V and I, V's bass = G, so both before and after are G.",
      "tags": [
        "Voice Leading",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "声部交叉指高音部低于__部或__部高于中音部",
    "answer": "中音 次中音",
    "explain": "声部交叉定义",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "填空"
    ],
    "source": "原创",
    "id": "03-076",
    "chapter": 3,
    "en": {
      "stem": "Voice crossing = Soprano lower than __ or __ higher than Alto",
      "answer": "Alto; Tenor",
      "explain": "Soprano < Alto, or Tenor > Alto — both are crossing.",
      "tags": [
        "Voice Leading",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "根音五度下行连接的功能感强于五度上行，因为__的引力",
    "answer": "调性 或 属到主",
    "explain": "五度下行是调性和声的核心引力方向",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "填空"
    ],
    "source": "原创",
    "id": "03-077",
    "chapter": 3,
    "en": {
      "stem": "Root descending fifth connection has stronger functional sense than ascending fifth, due to __ attraction",
      "answer": "tonal (dominant-to-tonic)",
      "explain": "Tonic attraction — V→I root motion is the strongest tonal pull.",
      "tags": [
        "Voice Leading",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "四部和声中高音部是主要旋律线，其进行应该__",
    "answer": "流畅 有起伏",
    "explain": "高音部=旋律线的要求",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "填空"
    ],
    "source": "原创",
    "id": "03-078",
    "chapter": 3,
    "en": {
      "stem": "In four-part harmony, Soprano is the main melodic line — its motion should be __",
      "answer": "smooth with contour",
      "explain": "Soprano must be melodic: smooth motion with interesting contour.",
      "tags": [
        "Voice Leading",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "和弦转换的目的是让__线更流畅，而不改变__",
    "answer": "低音 和声功能",
    "explain": "和弦转换的本质",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "填空"
    ],
    "source": "原创",
    "id": "03-079",
    "chapter": 3,
    "en": {
      "stem": "Purpose of chord exchange: make __ line smoother without changing __",
      "answer": "bass; harmonic function",
      "explain": "Smooth bass line while preserving functional identity.",
      "tags": [
        "Voice Leading",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "琶音四六是指低音__四个音的四六和弦用法",
    "answer": "依次演奏 或 琶音式",
    "explain": "琶音四六的含义",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "填空"
    ],
    "source": "原创",
    "id": "03-080",
    "chapter": 3,
    "en": {
      "stem": "Arpeggiated 6/4 = __ playing four tones of 6/4 chord",
      "answer": "bass sequentially (arpeggiated)",
      "explain": "Arpeggiated 6/4 = bass arpeggiates through the chord tones.",
      "tags": [
        "Voice Leading",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "内声部（Alto/Tenor）的跳进限制比高音部__（宽松/严格）",
    "answer": "宽松",
    "explain": "内声部跳进更自由",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "填空"
    ],
    "source": "原创",
    "id": "03-081",
    "chapter": 3,
    "en": {
      "stem": "Inner voices (Alto/Tenor) have __ leap restrictions than Soprano",
      "answer": "more flexible",
      "explain": "Inner voices are more flexible with leaps.",
      "tags": [
        "Voice Leading",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "和声连接法使和声进行听起来__，旋律连接法使和声进行__",
    "answer": "平滑 紧凑",
    "explain": "两种连接法的听感对比",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "填空"
    ],
    "source": "原创",
    "id": "03-082",
    "chapter": 3,
    "en": {
      "stem": "Harmonic connection makes harmony sound __; melodic connection makes it __",
      "answer": "smooth; tight/directional",
      "explain": "Harmonic = smooth, melodic = tight and directional.",
      "tags": [
        "Voice Leading",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "平行增五度是严格__的",
    "answer": "禁止",
    "explain": "平行增五度禁",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "填空"
    ],
    "source": "原创",
    "id": "03-083",
    "chapter": 3,
    "en": {
      "stem": "Parallel augmented fifths are strictly __",
      "answer": "forbidden",
      "explain": "Parallel augmented 5 is a special case of forbidden parallel.",
      "tags": [
        "Voice Leading",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "四部和声写作的核心目标之一是声部__",
    "answer": "独立 或 清晰",
    "explain": "四部和声的声部独立性要求",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "填空"
    ],
    "source": "原创",
    "id": "03-084",
    "chapter": 3,
    "en": {
      "stem": "One core goal of four-part harmony writing: voice __",
      "answer": "independence (clarity)",
      "explain": "Each voice must be melodically independent yet harmonically integrated.",
      "tags": [
        "Voice Leading",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "低音部常使用__度或__度跳进，这是它的特色",
    "answer": "五 四",
    "explain": "低音部的典型跳进",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "填空"
    ],
    "source": "原创",
    "id": "03-085",
    "chapter": 3,
    "en": {
      "stem": "Bass commonly uses __ and __ leaps — its characteristic feature",
      "answer": "fifth; fourth",
      "explain": "Fifth and fourth leaps define the bass voice.",
      "tags": [
        "Voice Leading",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "三音跳进后次中音部应__，与高音部__",
    "answer": "反向返回 呼应",
    "explain": "三音跳进的后续要求",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "填空"
    ],
    "source": "原创",
    "id": "03-086",
    "chapter": 3,
    "en": {
      "stem": "After third leap, Tenor should __, in __ motion with Soprano",
      "answer": "return in contrary motion; contrary",
      "explain": "Contrary motion between Tenor and Soprano after third leap.",
      "tags": [
        "Voice Leading",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "和声连接法中除保持音外其他声部通常__（运动方式）",
    "answer": "级进或小三度内小跳",
    "explain": "非保持声部的运动规则",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "填空"
    ],
    "source": "原创",
    "id": "03-087",
    "chapter": 3,
    "en": {
      "stem": "In harmonic connection, besides held tone, other voices usually __ (motion style)",
      "answer": "stepwise or small leaps (within minor third)",
      "explain": "Stepwise motion or leaps within minor third.",
      "tags": [
        "Voice Leading",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "V→I 连接中如果用和声连接法，保持的共同音是（C大调）__",
    "answer": "G",
    "explain": "V=G-B-D, I=C-E-G，共同音G",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "填空"
    ],
    "source": "原创",
    "id": "03-088",
    "chapter": 3,
    "en": {
      "stem": "V→I in C major with harmonic connection — held common tone is __",
      "answer": "G",
      "explain": "V=G-B-D, I=C-E-G; common tone G held in Tenor.",
      "tags": [
        "Voice Leading",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "经过四六和弦连接的是两个__和弦的__转位",
    "answer": "不同根音 第一",
    "explain": "经过四六在两个不同根音的一转之间",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "填空"
    ],
    "source": "原创",
    "id": "03-089",
    "chapter": 3,
    "en": {
      "stem": "Passing 6/4 connects two __ chords' __ inversion",
      "answer": "different-root; first",
      "explain": "Passing 6/4 between two first inversion chords of different roots.",
      "tags": [
        "Voice Leading",
        "Fill-in"
      ]
    }
  },
  {
    "type": "fill",
    "stem": "四部和声中根音位置的三和弦重复根音，二转位置通常重复__",
    "answer": "根音（或五音？二转五音在低音，省略五音重复根音）",
    "explain": "二转位的重复音策略",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "填空"
    ],
    "source": "原创",
    "id": "03-090",
    "chapter": 3,
    "en": {
      "stem": "In root position triads, root is doubled; second inversion usually doubles __",
      "answer": "root",
      "explain": "Second inversion omits fifth (in bass), doubles root.",
      "tags": [
        "Voice Leading",
        "Fill-in"
      ]
    }
  },
  {
    "type": "analysis",
    "stem": "分析 C大调 I→IV→V→I 的四部和声连接法中，哪些音保持、哪些音移动。",
    "answer": "I=C-E-G-C → IV=F-A-C-F（保持C在Tenor）→ V=G-B-D-G（共同音？C到G无共同音，所以IV→V用旋律连接法）→ I=C-E-G-C（保持G在Tenor）",
    "explain": "注意IV→V无共同音，需换旋律连接法",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "分析"
    ],
    "source": "原创",
    "id": "03-091",
    "chapter": 3,
    "en": {
      "stem": "Analyze in C major I→IV→V→I four-part harmonic connection: which tones are held, which move.",
      "explain": "C→IV: C held (common tone in Tenor); IV→V: no common tones, all move (contrary motion recommended); V→I: G held (common tone in Tenor). Each connection follows harmonic connection principles.",
      "tags": [
        "Voice Leading",
        "Analysis"
      ]
    }
  },
  {
    "type": "analysis",
    "stem": "分析：四部和声中为什么V→vi（阻碍终止）的七音仍正常下行解决？",
    "answer": "七音下行是和弦连接的普遍声部连接规则，根音功能改变（V→vi代替V→I）不影响声部连接的基本规律。阻碍只改变功能，不改变声部连接",
    "explain": "区分功能和声部连接两个层面",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "分析"
    ],
    "source": "原创",
    "id": "03-092",
    "chapter": 3,
    "en": {
      "stem": "Analyze: why in four-part harmony the seventh still resolves downward normally in V→vi (deceptive cadence).",
      "explain": "Deception is only at the root resolution level (V→vi instead of V→I). The seventh downward resolution is a chordal structural rule of V7 that applies regardless of what chord follows.",
      "tags": [
        "Voice Leading",
        "Analysis",
        "Deceptive Cadence"
      ]
    }
  },
  {
    "type": "analysis",
    "stem": "比较和声连接法和旋律连接法在C大调 I→IV→V→I 中的具体应用。",
    "answer": "I→IV有共同音C，用和声连接法；IV→V无共同音，用旋律连接法；V→I有共同音G，用和声连接法",
    "explain": "根据共同音决定用哪种",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "分析"
    ],
    "source": "原创",
    "id": "03-093",
    "chapter": 3,
    "en": {
      "stem": "Compare specific application of harmonic vs melodic connection in C major I→IV→V→I.",
      "explain": "I→IV: harmonic connection — common tone C held in Tenor. IV→V: melodic connection — no common tones, use contrary motion. V→I: harmonic connection — G held, or melodic depending on context.",
      "tags": [
        "Voice Leading",
        "Analysis"
      ]
    }
  },
  {
    "type": "analysis",
    "stem": "解释平行五度的音响为什么\"不好\"（禁止的原因）。",
    "answer": "平行纯五度使两个声部失去独立性——它们听起来像一个声部在移动，破坏了多声部的层次。而且纯五度是空洞音响，平行更强调这种空洞感",
    "explain": "禁平行的音响本质",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "分析"
    ],
    "source": "原创",
    "id": "03-094",
    "chapter": 3,
    "en": {
      "stem": "Explain why parallel fifths sound 'bad' (reason for prohibition).",
      "explain": "Parallel perfect fifths create a hollow, empty sound. They blend two voices into one sonic layer, destroying the independence of voice leading. Maintaining distinct voice lines is fundamental to counterpoint and harmony.",
      "tags": [
        "Voice Leading",
        "Analysis"
      ]
    }
  },
  {
    "type": "analysis",
    "stem": "分析三音跳进的完整适用条件和执行规则。",
    "answer": "条件：(1)前一和弦为第一转位（三音在低音）；(2)Tenor声部正好在该三音上；(3)高音部在相对位置。规则：Tenor三音→跳进到后和弦的根/五音；跳进方向与高音部反向；跳进后通常继续或返回",
    "explain": "三音跳进的完整规则",
    "difficulty": 3,
    "tags": [
      "声部写作",
      "分析"
    ],
    "source": "原创",
    "id": "03-095",
    "chapter": 3,
    "en": {
      "stem": "Analyze complete applicable conditions and execution rules of third leap.",
      "explain": "Condition: previous chord is first inversion (third in bass); Tenor holds that third, then leaps (5th or 6th) to root/fifth of following chord. After leap, returns in contrary motion. Purpose: prevents parallel 5/8 while maintaining voice independence.",
      "tags": [
        "Voice Leading",
        "Analysis",
        "Third Leap"
      ]
    }
  },
  {
    "type": "analysis",
    "stem": "分析 K₄⁶ 与 经过四六 在以下方面的不同：功能、节拍位置、前后和弦。",
    "answer": "K46：终止用、强拍/次强拍、在V前、前后是IV或装饰；经过四六：弱拍、低音级进、连接两个不同根音的六和弦、无终止功能",
    "explain": "两类四六的系统对比",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "分析"
    ],
    "source": "原创",
    "id": "03-096",
    "chapter": 3,
    "en": {
      "stem": "Analyze differences between K46 and passing 6/4: function, metric position, surrounding chords.",
      "explain": "1. Function: K46 = decorative subdominant before V; passing 6/4 = decorative passing structure. 2. Metric: K46 on strong/secondary strong beat; passing on weak beat. 3. Surrounding: K46 appears before cadential V; passing connects two first-inversion chords with stepwise bass.",
      "tags": [
        "Voice Leading",
        "Analysis",
        "6/4 Chord"
      ]
    }
  },
  {
    "type": "analysis",
    "stem": "四部和声写作中，\"声部独立\"的含义和实现手段是什么？",
    "answer": "含义：四个声部各有自己的线，不混成一团。手段：(1)各声部音域分开；(2)避免声部交叉；(3)避免内声部过于密集；(4)合理运用跳进",
    "explain": "声部独立性的本质",
    "difficulty": 3,
    "tags": [
      "声部写作",
      "分析"
    ],
    "source": "原创",
    "id": "03-097",
    "chapter": 3,
    "en": {
      "stem": "In four-part harmony, what does 'voice independence' mean and how to achieve it?",
      "explain": "Voice independence = each of the four voices maintains its own melodic line, rhythmic pattern, and registral space without merging. Achieve by: no voice crossing, adequate Tenor-Bass distance, contrary motion where possible, distinctive melodic contour per voice.",
      "tags": [
        "Voice Leading",
        "Analysis"
      ]
    }
  },
  {
    "type": "analysis",
    "stem": "分析和弦转换的典型用法及其在音乐实例中的效果。",
    "answer": "用法：同一根音在不同转位间切换使低音流畅，如I→I⁶→I⁶⁴→I。效果：避免低音长时间保持根音的单调，同时不改变和声功能，使和声有律动但功能稳定",
    "explain": "和弦转换的艺术效果",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "分析"
    ],
    "source": "原创",
    "id": "03-098",
    "chapter": 3,
    "en": {
      "stem": "Analyze typical usage of chord exchange and its effect in musical examples.",
      "explain": "Chord exchange = same root, different inversion. Used to create smooth bass lines: C → C/E → F → F/A → G → G/B → C. Maintains functional identity while making the bass line more linear and melodic. Common in classical sonata bass patterns.",
      "tags": [
        "Voice Leading",
        "Analysis",
        "Chord Exchange"
      ]
    }
  },
  {
    "type": "analysis",
    "stem": "为什么三和弦优先重复根音而非三音或五音？",
    "answer": "根音是和弦\"身份\"的标记，重复根音可以强化和弦的调式中心感。三音和五音不如根音\"确定\"：三音决定大小性，重复太多会模糊；五音稳定性不如根音",
    "explain": "重复音规则的理论依据",
    "difficulty": 3,
    "tags": [
      "声部写作",
      "分析"
    ],
    "source": "原创",
    "id": "03-099",
    "chapter": 3,
    "en": {
      "stem": "Which chord is the most expressive chromatic chord in a key, commonly used for distinctive color and dramatic impact?",
      "answer": "Neapolitan sixth (♭VI⁶)",
      "explain": "Neapolitan sixth = ♭VI⁶ is one of the most expressive chromatic chords — distinctive dark color and dramatic effect.",
      "tags": [
        "Chromatic",
        "Theory"
      ]
    }
  },
  {
    "type": "analysis",
    "stem": "分析：C大调四部和声写作中，辅助四六和弦（I⁶⁴）放在V→I之间的装饰效果。",
    "answer": "V=G-B-D-G → 插入 I⁶⁴=C-G-C-E（低音仍保持G）→ I=C-E-G-C。效果：在V到I的紧张→解决之间插入一个\"缓冲\"，使解决更有层次、更优雅",
    "explain": "辅助四六的装饰效果",
    "difficulty": 2,
    "tags": [
      "声部写作",
      "分析"
    ],
    "source": "原创",
    "id": "03-100",
    "chapter": 3,
    "en": {
      "stem": "Name the chord symbol for chromatic mediant and explain.",
      "answer": "♭III / ♭VI",
      "explain": "Chromatic mediants = chords of the same quality but roots a major third apart (♭III, ♭VI).",
      "tags": [
        "Chromatic",
        "Theory"
      ]
    }
  }
];
window.QUESTIONS_03=Q;
})();
