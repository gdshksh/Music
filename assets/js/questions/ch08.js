/* Ch08 和弦外音 100题 */
(function(){
"use strict";
var Q=[
  {
    "id": "08-001",
    "chapter": 8,
    "type": "choice",
    "stem": "和弦外音（Non-Chord Tone）是？",
    "answer": "B",
    "explain": "NCT=不属于当前和弦纵向的音",
    "difficulty": 1,
    "tags": [
      "外音"
    ],
    "source": "原创",
    "options": [
      "A. 不在调内",
      "B. 不在当前和弦纵向结构内的音",
      "C. 装饰音",
      "D. 转调引入的音"
    ],
    "en": {
      "stem": "What is a Non-Chord Tone (NCT)?",
      "options": [
        "A. A tone not in the key",
        "B. A tone outside the current chord's vertical structure",
        "C. An ornamentation",
        "D. A tone introduced by modulation"
      ],
      "explain": "An NCT is any tone that does not belong to the current chord's vertical structure.",
      "tags": [
        "non-chord tone"
      ]
    }
  },
  {
    "id": "08-002",
    "chapter": 8,
    "type": "choice",
    "stem": "延留音的核心特征是？",
    "answer": "B",
    "explain": "延留=前和弦→当前和弦延迟→解决",
    "difficulty": 1,
    "tags": [
      "外音"
    ],
    "source": "原创",
    "options": [
      "A. 和声变化后保持的和弦音",
      "B. 前和弦带过来、不属于当前和弦、然后解决",
      "C. 任意长音",
      "D. 装饰"
    ],
    "en": {
      "stem": "What is the core characteristic of a suspension?",
      "options": [
        "A. A chord tone held after harmony changes",
        "B. Carried over from the previous chord, not belonging to the current chord, then resolved",
        "C. Any long note",
        "D. Decoration"
      ],
      "explain": "Suspension = previous chord → held into current chord → delayed resolution",
      "tags": [
        "non-chord tone"
      ]
    }
  },
  {
    "id": "08-003",
    "chapter": 8,
    "type": "choice",
    "stem": "延留音最关键的节拍特征？",
    "answer": "B",
    "explain": "延留必须在强拍，这是它与其他NCT的核心区别",
    "difficulty": 1,
    "tags": [
      "外音"
    ],
    "source": "原创",
    "options": [
      "A. 弱拍",
      "B. 强拍/重拍",
      "C. 任何位置",
      "D. 小节线"
    ],
    "en": {
      "stem": "What is the key rhythmic feature of a suspension?",
      "options": [
        "A. Weak beat",
        "B. Strong beat / accented beat",
        "C. Any position",
        "D. Bar line"
      ],
      "explain": "Suspensions must land on strong beats — this is what distinguishes them from other NCTs.",
      "tags": [
        "non-chord tone"
      ]
    }
  },
  {
    "id": "08-004",
    "chapter": 8,
    "type": "choice",
    "stem": "延留音最常见的解决方向？",
    "answer": "B",
    "explain": "延留通常下行，上行延留是少数例外",
    "difficulty": 1,
    "tags": [
      "外音"
    ],
    "source": "原创",
    "options": [
      "A. 上行",
      "B. 通常下行级进",
      "C. 跳",
      "D. 保持"
    ],
    "en": {
      "stem": "What is the most common resolution direction of a suspension?",
      "options": [
        "A. Ascending",
        "B. Usually descending stepwise",
        "C. Leaping",
        "D. Stationary"
      ],
      "explain": "Suspensions usually resolve downward; upward suspensions are rare exceptions.",
      "tags": [
        "non-chord tone"
      ]
    }
  },
  {
    "id": "08-005",
    "chapter": 8,
    "type": "choice",
    "stem": "经过音（Passing Tone）是？",
    "answer": "B",
    "explain": "经过音在两个和弦音之间级进",
    "difficulty": 1,
    "tags": [
      "外音"
    ],
    "source": "原创",
    "options": [
      "A. 跳跃的外音",
      "B. 两个不同和弦音之间、级进经过的外音",
      "C. 延留的一种",
      "D. 装饰"
    ],
    "en": {
      "stem": "What is a Passing Tone (PT)?",
      "options": [
        "A. A leaping non-chord tone",
        "B. A non-chord tone that steps between two different chord tones",
        "C. A type of suspension",
        "D. Decoration"
      ],
      "explain": "A passing tone steps between two chord tones.",
      "tags": [
        "non-chord tone"
      ]
    }
  },
  {
    "id": "08-006",
    "chapter": 8,
    "type": "choice",
    "stem": "经过音的节拍位置？",
    "answer": "B",
    "explain": "经过音在弱拍，这是它的核心特征",
    "difficulty": 1,
    "tags": [
      "外音"
    ],
    "source": "原创",
    "options": [
      "A. 强拍",
      "B. 弱拍/非重拍",
      "C. 小节线",
      "D. 任何位置"
    ],
    "en": {
      "stem": "What rhythmic position does a passing tone occupy?",
      "options": [
        "A. Strong beat",
        "B. Weak beat / off-beat",
        "C. Bar line",
        "D. Any position"
      ],
      "explain": "Passing tones occur on weak beats — this is their defining rhythmic feature.",
      "tags": [
        "non-chord tone"
      ]
    }
  },
  {
    "id": "08-007",
    "chapter": 8,
    "type": "choice",
    "stem": "辅助音（邻音）是？",
    "answer": "B",
    "explain": "辅助=围绕一个和弦音上下波动",
    "difficulty": 1,
    "tags": [
      "外音"
    ],
    "source": "原创",
    "options": [
      "A. 跳上又跳下",
      "B. 和弦音→外音→回到原和弦音",
      "C. 装饰音",
      "D. 经过音"
    ],
    "en": {
      "stem": "What is an Auxiliary Tone (Neighboring Tone)?",
      "options": [
        "A. Leaps up then down",
        "B. Chord tone → non-chord tone → back to the original chord tone",
        "C. Ornamentation",
        "D. Passing tone"
      ],
      "explain": "An auxiliary tone oscillates around a single chord tone.",
      "tags": [
        "non-chord tone"
      ]
    }
  },
  {
    "id": "08-008",
    "chapter": 8,
    "type": "choice",
    "stem": "先现音（Anticipation）是？",
    "answer": "A",
    "explain": "先现=下一个和弦的音提前出现在当前和弦中",
    "difficulty": 1,
    "tags": [
      "外音"
    ],
    "source": "原创",
    "options": [
      "A. 当前和弦中提前出现下一个和弦的音",
      "B. 延留的反向",
      "C. 装饰",
      "D. 经过"
    ],
    "en": {
      "stem": "What is an Anticipation?",
      "options": [
        "A. A tone of the next chord appearing early in the current chord",
        "B. The reverse of a suspension",
        "C. Decoration",
        "D. Passing"
      ],
      "explain": "Anticipation = a tone from the next chord appears prematurely in the current chord.",
      "tags": [
        "non-chord tone"
      ]
    }
  },
  {
    "id": "08-009",
    "chapter": 8,
    "type": "choice",
    "stem": "先现音通常出现在？",
    "answer": "B",
    "explain": "先现通常在弱拍或小节末尾",
    "difficulty": 1,
    "tags": [
      "外音"
    ],
    "source": "原创",
    "options": [
      "A. 强拍",
      "B. 弱拍/小节末尾",
      "C. 小节开头",
      "D. 任何位置"
    ],
    "en": {
      "stem": "Where does an anticipation usually appear?",
      "options": [
        "A. Strong beat",
        "B. Weak beat / end of bar",
        "C. Beginning of bar",
        "D. Any position"
      ],
      "explain": "Anticipations typically appear on weak beats or at bar endings.",
      "tags": [
        "non-chord tone"
      ]
    }
  },
  {
    "id": "08-010",
    "chapter": 8,
    "type": "choice",
    "stem": "和弦外音解决的基本原则？",
    "answer": "B",
    "explain": "所有外音解决基本要求是级进（半音或全音）",
    "difficulty": 1,
    "tags": [
      "外音"
    ],
    "source": "原创",
    "options": [
      "A. 必须跳",
      "B. 必须级进",
      "C. 可以不动",
      "D. 可以保持"
    ],
    "en": {
      "stem": "What is the basic principle of NCT resolution?",
      "options": [
        "A. Must leap",
        "B. Must move stepwise",
        "C. Can stay still",
        "D. Can hold"
      ],
      "explain": "All NCTs resolve stepwise (semitone or whole tone).",
      "tags": [
        "non-chord tone"
      ]
    }
  },
  {
    "id": "08-011",
    "chapter": 8,
    "type": "choice",
    "stem": "多重外音指？",
    "answer": "B",
    "explain": "多声部同时外音=多重外音，增加织体密度",
    "difficulty": 2,
    "tags": [
      "外音"
    ],
    "source": "原创",
    "options": [
      "A. 一个外音多次解决",
      "B. 多个声部同时出现外音",
      "C. 延迟解决",
      "D. 装饰"
    ],
    "en": {
      "stem": "What are multiple simultaneous NCTs?",
      "options": [
        "A. One NCT resolving multiple times",
        "B. NCTs appearing in multiple voices at once",
        "C. Delayed resolution",
        "D. Decoration"
      ],
      "explain": "Multiple voices having NCTs simultaneously = denser texture.",
      "tags": [
        "non-chord tone"
      ]
    }
  },
  {
    "id": "08-012",
    "chapter": 8,
    "type": "choice",
    "stem": "延迟解决的延留是指？",
    "answer": "B",
    "explain": "延迟解决=延留音在多个和弦中\"游弋\"后才解决",
    "difficulty": 2,
    "tags": [
      "外音"
    ],
    "source": "原创",
    "options": [
      "A. 延留音迟迟不解决",
      "B. 经过多个和弦后才解决",
      "C. 延留音跳着解决",
      "D. 不解决"
    ],
    "en": {
      "stem": "What is a suspension with delayed resolution?",
      "options": [
        "A. A suspension that never resolves",
        "B. Resolves only after passing through multiple chords",
        "C. Leaping resolution",
        "D. No resolution"
      ],
      "explain": "Delayed resolution = suspension 'lingers' through several chords before resolving.",
      "tags": [
        "non-chord tone"
      ]
    }
  },
  {
    "id": "08-013",
    "chapter": 8,
    "type": "choice",
    "stem": "9-8延留标记的含义？",
    "answer": "B",
    "explain": "延留标记：9-8、4-3、7-6都是\"距根音X度→解决到Y度\"",
    "difficulty": 2,
    "tags": [
      "外音"
    ],
    "source": "原创",
    "options": [
      "A. 三音跳进",
      "B. 延留音距根音九度→解决到八度",
      "C. 转位",
      "D. 装饰"
    ],
    "en": {
      "stem": "What does the 9-8 suspension marking mean?",
      "options": [
        "A. Third leap",
        "B. Suspension is a ninth above the root → resolves to an octave",
        "C. Inversion",
        "D. Decoration"
      ],
      "explain": "Suspension markings 9-8, 4-3, 7-6 all mean 'X interval above root → resolves to Y interval'.",
      "tags": [
        "non-chord tone"
      ]
    }
  },
  {
    "id": "08-014",
    "chapter": 8,
    "type": "choice",
    "stem": "4-3延留标记的含义？",
    "answer": "B",
    "explain": "4-3是另一常见延留标记",
    "difficulty": 2,
    "tags": [
      "外音"
    ],
    "source": "原创",
    "options": [
      "A. 四度跳进",
      "B. 延留音距根音四度→解决到三度",
      "C. 转位",
      "D. 装饰"
    ],
    "en": {
      "stem": "What does the 4-3 suspension marking mean?",
      "options": [
        "A. Fourth leap",
        "B. Suspension is a fourth above the root → resolves to a third",
        "C. Inversion",
        "D. Decoration"
      ],
      "explain": "4-3 is another common suspension marking.",
      "tags": [
        "non-chord tone"
      ]
    }
  },
  {
    "id": "08-015",
    "chapter": 8,
    "type": "choice",
    "stem": "低音部能有和弦外音吗？",
    "answer": "B",
    "explain": "低音部也有外音，但因为低频浑浊，频率比高音部少",
    "difficulty": 2,
    "tags": [
      "外音"
    ],
    "source": "原创",
    "options": [
      "A. 绝对不能",
      "B. 可以（低音延留、经过音），但频率低",
      "C. 只能延留",
      "D. 只能辅助"
    ],
    "en": {
      "stem": "Can the bass voice have non-chord tones?",
      "options": [
        "A. Absolutely never",
        "B. Yes (bass suspension, passing tone), but less frequently",
        "C. Only suspensions",
        "D. Only auxiliaries"
      ],
      "explain": "The bass can have NCTs, but because low frequencies muddy harmony, they appear less often than in upper voices.",
      "tags": [
        "non-chord tone"
      ]
    }
  },
  {
    "id": "08-016",
    "chapter": 8,
    "type": "choice",
    "stem": "装饰音（Grace Note）与和弦外音的关系？",
    "answer": "B",
    "explain": "装饰音是外音的\"子集\"——短时值、快速的外音",
    "difficulty": 2,
    "tags": [
      "外音"
    ],
    "source": "原创",
    "options": [
      "A. 完全不同",
      "B. 装饰音是短时值的和弦外音",
      "C. 装饰=调性",
      "D. 外音=和声"
    ],
    "en": {
      "stem": "Relationship between Grace Notes and Non-Chord Tones?",
      "options": [
        "A. Completely different",
        "B. Grace notes are short-duration non-chord tones",
        "C. Grace = tonality",
        "D. NCT = harmony"
      ],
      "explain": "Grace notes are a 'subset' of NCTs — short, fast non-chord tones.",
      "tags": [
        "non-chord tone"
      ]
    }
  },
  {
    "id": "08-017",
    "chapter": 8,
    "type": "choice",
    "stem": "为什么延留音的张力最大？",
    "answer": "B",
    "explain": "强拍+临时不协和=最大张力",
    "difficulty": 1,
    "tags": [
      "外音"
    ],
    "source": "原创",
    "options": [
      "A. 它最不稳定",
      "B. 它在强拍上制造的临时不协和必须解决",
      "C. 它最难",
      "D. 它音程不好听"
    ],
    "en": {
      "stem": "Why do suspensions create the most tension?",
      "options": [
        "A. They are the most unstable",
        "B. Temporary dissonance on a strong beat that must resolve",
        "C. They are hardest",
        "D. Their intervals sound bad"
      ],
      "explain": "Strong beat + temporary dissonance = maximum tension.",
      "tags": [
        "non-chord tone"
      ]
    }
  },
  {
    "id": "08-018",
    "chapter": 8,
    "type": "choice",
    "stem": "经过音的主要功能？",
    "answer": "B",
    "explain": "经过音的\"过渡性\"让旋律流畅",
    "difficulty": 1,
    "tags": [
      "外音"
    ],
    "source": "原创",
    "options": [
      "A. 增加不协和",
      "B. 让旋律在两个和弦音之间流畅连接",
      "C. 装饰",
      "D. 转调"
    ],
    "en": {
      "stem": "Main function of a passing tone?",
      "options": [
        "A. Add dissonance",
        "B. Create smooth melodic connection between two chord tones",
        "C. Decoration",
        "D. Modulation"
      ],
      "explain": "The 'transitional' nature of passing tones creates melodic fluency.",
      "tags": [
        "non-chord tone"
      ]
    }
  },
  {
    "id": "08-019",
    "chapter": 8,
    "type": "choice",
    "stem": "辅助音（邻音）的音乐效果？",
    "answer": "B",
    "explain": "辅助音围绕主音波动，创造抒情旋律线",
    "difficulty": 1,
    "tags": [
      "外音"
    ],
    "source": "原创",
    "options": [
      "A. 紧张",
      "B. 歌唱性、抒情性",
      "C. 中性",
      "D. 不稳定"
    ],
    "en": {
      "stem": "Musical effect of auxiliary tones?",
      "options": [
        "A. Tense",
        "B. Lyrical, expressive",
        "C. Neutral",
        "D. Unstable"
      ],
      "explain": "Auxiliary tones fluctuate around chord tones, creating lyrical melodic lines.",
      "tags": [
        "non-chord tone"
      ]
    }
  },
  {
    "id": "08-020",
    "chapter": 8,
    "type": "choice",
    "stem": "先现音的音乐效果？",
    "answer": "B",
    "explain": "先现音在弱拍短暂出现，有\"预告\"的轻盈感",
    "difficulty": 1,
    "tags": [
      "外音"
    ],
    "source": "原创",
    "options": [
      "A. 沉重",
      "B. 轻盈、期待感",
      "C. 紧张",
      "D. 不稳定"
    ],
    "en": {
      "stem": "Musical effect of anticipations?",
      "options": [
        "A. Heavy",
        "B. Light, anticipatory",
        "C. Tense",
        "D. Unstable"
      ],
      "explain": "Anticipations briefly appear on weak beats, with a 'previewing' lightness.",
      "tags": [
        "non-chord tone"
      ]
    }
  },
  {
    "id": "08-021",
    "chapter": 8,
    "type": "choice",
    "stem": "属七的七音下行算不算延留？",
    "answer": "B",
    "explain": "属七七音下行是正常功能声部连接，不是延留（延留需要跨和弦的延迟）",
    "difficulty": 2,
    "tags": [
      "外音"
    ],
    "source": "原创",
    "options": [
      "A. 算",
      "B. 不算——这是属七的正常声部连接",
      "C. 有时算",
      "D. 看情况"
    ],
    "en": {
      "stem": "Is a dominant seventh's seventh falling a suspension?",
      "options": [
        "A. Yes",
        "B. No — this is normal voice leading of the dominant seventh",
        "C. Sometimes yes",
        "D. Depends"
      ],
      "explain": "The seventh of V7 falling is normal functional voice leading, not a suspension (which requires cross-chord delay).",
      "tags": [
        "non-chord tone"
      ]
    }
  },
  {
    "id": "08-022",
    "chapter": 8,
    "type": "choice",
    "stem": "\"和声两层结构\"指的是？",
    "answer": "B",
    "explain": "外音是装饰层，不改变功能骨架",
    "difficulty": 2,
    "tags": [
      "外音"
    ],
    "source": "原创",
    "options": [
      "A. 高音+低音",
      "B. 功能层（T-S-D-T）+装饰层（和弦外音）",
      "C. 大调+小调",
      "D. 主调+离调"
    ],
    "en": {
      "stem": "What does 'two-layer harmony structure' refer to?",
      "options": [
        "A. Soprano + bass",
        "B. Functional layer (T-S-D-T) + decorative layer (non-chord tones)",
        "C. Major + minor",
        "D. Tonicization + modulation"
      ],
      "explain": "NCTs belong to the decorative layer and do not change the functional skeleton.",
      "tags": [
        "non-chord tone"
      ]
    }
  },
  {
    "id": "08-023",
    "chapter": 8,
    "type": "choice",
    "stem": "巴洛克时期延留音常用在什么位置？",
    "answer": "B",
    "explain": "巴洛克的终止前延留增加了PAC的戏剧性",
    "difficulty": 2,
    "tags": [
      "外音"
    ],
    "source": "原创",
    "options": [
      "A. 乐句开头",
      "B. 终止式前（增加戏剧性）",
      "C. 中间",
      "D. 引子"
    ],
    "en": {
      "stem": "Where were Baroque suspensions commonly placed?",
      "options": [
        "A. Phrase opening",
        "B. Before cadences (to add drama)",
        "C. Middle",
        "D. Introduction"
      ],
      "explain": "Baroque pre-cadential suspensions added dramatic effect to perfect authentic cadences.",
      "tags": [
        "non-chord tone"
      ]
    }
  },
  {
    "id": "08-024",
    "chapter": 8,
    "type": "choice",
    "stem": "浪漫时期和弦外音的特点？",
    "answer": "B",
    "explain": "浪漫时期打破外音规则限制",
    "difficulty": 2,
    "tags": [
      "外音"
    ],
    "source": "原创",
    "options": [
      "A. 严格按规则",
      "B. 更自由（延迟解决、多重外音常见）",
      "C. 几乎不用",
      "D. 只用一种"
    ],
    "en": {
      "stem": "Characteristics of non-chord tones in the Romantic period?",
      "options": [
        "A. Strict rule-following",
        "B. More freedom (delayed resolution and multiple NCTs common)",
        "C. Almost never used",
        "D. Only one type"
      ],
      "explain": "The Romantic period broke away from strict NCT rules.",
      "tags": [
        "non-chord tone"
      ]
    }
  },
  {
    "id": "08-025",
    "chapter": 8,
    "type": "choice",
    "stem": "勋伯格\"解放了的不协和\"与和弦外音的关系？",
    "answer": "B",
    "explain": "勋伯格的不协和不需要准备和解决，等于取消了外音和和弦音的区别",
    "difficulty": 2,
    "tags": [
      "外音"
    ],
    "source": "原创",
    "options": [
      "A. 无关",
      "B. 所有音都可以是\"和弦音\"（不需要准备和解决）",
      "C. 外音消失",
      "D. 外音变成功能"
    ],
    "en": {
      "stem": "Schoenberg's 'emancipated dissonance' and its relation to non-chord tones?",
      "options": [
        "A. Unrelated",
        "B. Any tone can be a 'chord tone' (no preparation or resolution needed)",
        "C. NCTs disappeared",
        "D. NCTs became functional"
      ],
      "explain": "Schoenberg's dissonances need no preparation or resolution — effectively abolishing the NCT/chord tone distinction.",
      "tags": [
        "non-chord tone"
      ]
    }
  },
  {
    "id": "08-026",
    "chapter": 8,
    "type": "choice",
    "stem": "艺术性使用延留音的原则？",
    "answer": "B",
    "explain": "延留音的价值在于\"少而精\"，太密集反而失效",
    "difficulty": 2,
    "tags": [
      "外音"
    ],
    "source": "原创",
    "options": [
      "A. 每拍都加",
      "B. 只在有\"张力需求\"的位置（终止前、乐句转折）",
      "C. 随机使用",
      "D. 只用一种"
    ],
    "en": {
      "stem": "Principles for artistic use of suspensions?",
      "options": [
        "A. Add them on every beat",
        "B. Only at positions that need tension (pre-cadential, phrase turns)",
        "C. Random use",
        "D. Only one type"
      ],
      "explain": "The value of suspensions lies in 'less is more' — too many lose their effect.",
      "tags": [
        "non-chord tone"
      ]
    }
  },
  {
    "id": "08-027",
    "chapter": 8,
    "type": "choice",
    "stem": "和弦外音最常出现在哪个声部？",
    "answer": "B",
    "explain": "高音部是主要旋律线，外音最多",
    "difficulty": 1,
    "tags": [
      "外音"
    ],
    "source": "原创",
    "options": [
      "A. 低音部",
      "B. 高音部（旋律声部）",
      "C. 中音部",
      "D. Tenor"
    ],
    "en": {
      "stem": "Which voice has the most non-chord tones?",
      "options": [
        "A. Bass",
        "B. Soprano (melody voice)",
        "C. Alto",
        "D. Tenor"
      ],
      "explain": "The soprano carries the main melodic line, so it has the most NCTs.",
      "tags": [
        "non-chord tone"
      ]
    }
  },
  {
    "id": "08-028",
    "chapter": 8,
    "type": "choice",
    "stem": "和弦外音会不会导致声部交叉？",
    "answer": "B",
    "explain": "延迟解决期间声部可能暂时交叉",
    "difficulty": 2,
    "tags": [
      "外音"
    ],
    "source": "原创",
    "options": [
      "A. 不会",
      "B. 延迟解决的延留可能暂时让声部交叉",
      "C. 必然会",
      "D. 绝不会"
    ],
    "en": {
      "stem": "Can non-chord tones cause voice crossing?",
      "options": [
        "A. Never",
        "B. Delayed-resolution suspensions may temporarily cross voices",
        "C. Inevitable",
        "D. Absolutely never"
      ],
      "explain": "During delayed resolution, voices may temporarily cross.",
      "tags": [
        "non-chord tone"
      ]
    }
  },
  {
    "id": "08-029",
    "chapter": 8,
    "type": "choice",
    "stem": "哪种和弦外音最容易犯声部连接错误？",
    "answer": "B",
    "explain": "延留音跨越和弦，声部连接最复杂",
    "difficulty": 2,
    "tags": [
      "外音"
    ],
    "source": "原创",
    "options": [
      "A. 经过音",
      "B. 延留音（特别是延迟解决的）",
      "C. 辅助音",
      "D. 先现音"
    ],
    "en": {
      "stem": "Which non-chord tone type most easily causes voice leading errors?",
      "options": [
        "A. Passing tone",
        "B. Suspension (especially delayed-resolution)",
        "C. Auxiliary tone",
        "D. Anticipation"
      ],
      "explain": "Suspensions span chords, making their voice leading the most complex.",
      "tags": [
        "non-chord tone"
      ]
    }
  },
  {
    "id": "08-030",
    "chapter": 8,
    "type": "choice",
    "stem": "多重外音同时解决的效果？",
    "answer": "B",
    "explain": "同时多声部解决有强烈的释放效果",
    "difficulty": 2,
    "tags": [
      "外音"
    ],
    "source": "原创",
    "options": [
      "A. 难听",
      "B. 突然全部释放的\"瀑布式\"张力释放",
      "C. 混乱",
      "D. 无效果"
    ],
    "en": {
      "stem": "Effect of multiple simultaneous NCT resolutions?",
      "options": [
        "A. Unpleasant",
        "B. A 'waterfall' tension release when all resolve at once",
        "C. Chaotic",
        "D. No effect"
      ],
      "explain": "Multiple voices resolving simultaneously creates a powerful release effect.",
      "tags": [
        "non-chord tone"
      ]
    }
  },
  {
    "id": "08-031",
    "chapter": 8,
    "type": "choice",
    "stem": "倚音Appoggiatura和碎音Acciaccatura的区别？",
    "answer": "B",
    "explain": "装饰音的时值区别",
    "difficulty": 2,
    "tags": [
      "外音"
    ],
    "source": "原创",
    "options": [
      "A. 没区别",
      "B. 倚音占时值，碎音不占时值",
      "C. 倚音短",
      "D. 碎音长"
    ],
    "en": {
      "stem": "Difference between Appoggiatura and Acciaccatura?",
      "options": [
        "A. No difference",
        "B. Appoggiatura takes time value; Acciaccatura does not",
        "C. Appoggiatura is shorter",
        "D. Acciaccatura is longer"
      ],
      "explain": "This is a rhythmic distinction between ornament types.",
      "tags": [
        "non-chord tone"
      ]
    }
  },
  {
    "id": "08-032",
    "chapter": 8,
    "type": "choice",
    "stem": "辅助音必须解决到哪里？",
    "answer": "B",
    "explain": "辅助音的定义就是\"和弦音→外音→回到原和弦音\"",
    "difficulty": 1,
    "tags": [
      "外音"
    ],
    "source": "原创",
    "options": [
      "A. 跳下一个和弦",
      "B. 回到出发的那个和弦音",
      "C. 保持",
      "D. 任何地方"
    ],
    "en": {
      "stem": "Where must auxiliary tones resolve to?",
      "options": [
        "A. Leap to next chord",
        "B. Return to the original chord tone",
        "C. Hold",
        "D. Anywhere"
      ],
      "explain": "By definition, auxiliary tones follow 'chord tone → NCT → back to chord tone'.",
      "tags": [
        "non-chord tone"
      ]
    }
  },
  {
    "id": "08-033",
    "chapter": 8,
    "type": "choice",
    "stem": "经过音的解决方向？",
    "answer": "B",
    "explain": "经过音是\"过渡\"，继续级进方向",
    "difficulty": 1,
    "tags": [
      "外音"
    ],
    "source": "原创",
    "options": [
      "A. 随便",
      "B. 继续原来的级进方向",
      "C. 跳回",
      "D. 保持"
    ],
    "en": {
      "stem": "Resolution direction of passing tones?",
      "options": [
        "A. Arbitrary",
        "B. Continue the original stepwise direction",
        "C. Leap back",
        "D. Hold"
      ],
      "explain": "Passing tones are 'transitional' and continue stepwise.",
      "tags": [
        "non-chord tone"
      ]
    }
  },
  {
    "id": "08-034",
    "chapter": 8,
    "type": "choice",
    "stem": "先现音为什么不需要\"解决\"？",
    "answer": "A",
    "explain": "先现音在当前和弦中出现下一个和弦的音，下一个和弦来临时它自然存在",
    "difficulty": 1,
    "tags": [
      "外音"
    ],
    "source": "原创",
    "options": [
      "A. 它就是目标和弦的音",
      "B. 它不动",
      "C. 它跳",
      "D. 它保持"
    ],
    "en": {
      "stem": "Why don't anticipations need to 'resolve'?",
      "options": [
        "A. They are tones of the target chord",
        "B. They don't move",
        "C. They leap",
        "D. They hold"
      ],
      "explain": "Anticipations are already tones of the next chord — when that chord arrives, they simply exist.",
      "tags": [
        "non-chord tone"
      ]
    }
  },
  {
    "id": "08-035",
    "chapter": 8,
    "type": "choice",
    "stem": "延留音的准备音必须是？",
    "answer": "B",
    "explain": "延留必须从前一和弦的和弦音开始，才能\"延迟\"到当前和弦",
    "difficulty": 1,
    "tags": [
      "外音"
    ],
    "source": "原创",
    "options": [
      "A. 当前和弦音",
      "B. 前一和弦的和弦音",
      "C. 外音",
      "D. 变化音"
    ],
    "en": {
      "stem": "The preparation tone of a suspension must be?",
      "options": [
        "A. A current chord tone",
        "B. A chord tone from the previous chord",
        "C. An NCT",
        "D. An accidental"
      ],
      "explain": "A suspension must start from a chord tone of the previous chord to 'delay' into the current chord.",
      "tags": [
        "non-chord tone"
      ]
    }
  },
  {
    "id": "08-036",
    "chapter": 8,
    "type": "choice",
    "stem": "为什么\"不协和→协和\"的循环是音乐美的核心？",
    "answer": "B",
    "explain": "张力-释放是音乐美学的基本原理",
    "difficulty": 2,
    "tags": [
      "外音"
    ],
    "source": "原创",
    "options": [
      "A. 好听",
      "B. 它制造\"期待→满足\"的情感循环，让音乐有生命力",
      "C. 简单",
      "D. 容易"
    ],
    "en": {
      "stem": "Why is the 'dissonance → consonance' cycle the core of musical beauty?",
      "options": [
        "A. Sounds good",
        "B. It creates an 'expectation → satisfaction' emotional cycle that gives music life",
        "C. Simple",
        "D. Easy"
      ],
      "explain": "Tension-release is a fundamental principle of musical aesthetics.",
      "tags": [
        "non-chord tone"
      ]
    }
  },
  {
    "id": "08-037",
    "chapter": 8,
    "type": "choice",
    "stem": "调性模糊音乐（印象派）中，和弦外音还存在吗？",
    "answer": "B",
    "explain": "外音和和弦音的边界可以渐变，在调性模糊时尤其明显",
    "difficulty": 3,
    "tags": [
      "外音"
    ],
    "source": "原创",
    "options": [
      "A. 不存在了",
      "B. 存在，只是和弦和外音的边界模糊",
      "C. 只有和弦",
      "D. 只有外音"
    ],
    "en": {
      "stem": "Do non-chord tones exist in tonally ambiguous music (Impressionism)?",
      "options": [
        "A. No longer exist",
        "B. Yes, but the boundary between chords and NCTs blurs",
        "C. Only chords",
        "D. Only NCTs"
      ],
      "explain": "The boundary between NCTs and chord tones can gradually blur, especially in tonal ambiguity.",
      "tags": [
        "non-chord tone"
      ]
    }
  },
  {
    "id": "08-038",
    "chapter": 8,
    "type": "choice",
    "stem": "结构性延留vs装饰性延留的区别？",
    "answer": "B",
    "explain": "两种延留的质的区别",
    "difficulty": 2,
    "tags": [
      "外音"
    ],
    "source": "原创",
    "options": [
      "A. 没区别",
      "B. 结构性长时值、参与和声设计；装饰性短时值",
      "C. 只有结构性",
      "D. 只有装饰性"
    ],
    "en": {
      "stem": "Difference between structural vs decorative suspensions?",
      "options": [
        "A. No difference",
        "B. Structural: long duration, part of harmonic design; Decorative: short duration",
        "C. Only structural",
        "D. Only decorative"
      ],
      "explain": "A qualitative distinction between the two types.",
      "tags": [
        "non-chord tone"
      ]
    }
  },
  {
    "id": "08-039",
    "chapter": 8,
    "type": "choice",
    "stem": "低音外音为什么比高音外音难处理？",
    "answer": "B",
    "explain": "低频不协和更浑浊，所以低音外音使用更谨慎",
    "difficulty": 2,
    "tags": [
      "外音"
    ],
    "source": "原创",
    "options": [
      "A. 音域低",
      "B. 低音是低频，不协和音响更明显",
      "C. 容易写",
      "D. 看不见"
    ],
    "en": {
      "stem": "Why are bass NCTs harder to handle than soprano NCTs?",
      "options": [
        "A. Low range",
        "B. Bass is low-frequency, making dissonances more prominent",
        "C. Easy to write",
        "D. Invisible"
      ],
      "explain": "Low-frequency dissonances are more muddled, so bass NCTs are used more cautiously.",
      "tags": [
        "non-chord tone"
      ]
    }
  },
  {
    "id": "08-040",
    "chapter": 8,
    "type": "choice",
    "stem": "和弦外音的历史演变趋势？",
    "answer": "B",
    "explain": "外音规则随时代逐渐松动",
    "difficulty": 2,
    "tags": [
      "外音"
    ],
    "source": "原创",
    "options": [
      "A. 越来越严格",
      "B. 越来越自由（巴洛克严格→浪漫自由→现代完全解放）",
      "C. 消失",
      "D. 稳定不变"
    ],
    "en": {
      "stem": "Historical trend in NCT evolution?",
      "options": [
        "A. Increasingly strict",
        "B. Increasingly free (Baroque strict → Romantic free → Modern fully emancipated)",
        "C. Disappearing",
        "D. Unchanged"
      ],
      "explain": "NCT rules gradually loosened through the eras.",
      "tags": [
        "non-chord tone"
      ]
    }
  },
  {
    "id": "08-041",
    "chapter": 8,
    "type": "fill",
    "stem": "延留音三阶段：__→延迟→__",
    "answer": "准备 解决",
    "explain": "和弦外音知识题",
    "difficulty": 2,
    "tags": [
      "外音",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Three stages of a suspension: __ → delay → __",
      "answer": "preparation  resolution",
      "explain": "Non-chord tone knowledge",
      "tags": [
        "non-chord tone",
        "fill-in"
      ]
    }
  },
  {
    "id": "08-042",
    "chapter": 8,
    "type": "fill",
    "stem": "延留音通常在__拍，经过音通常在__拍",
    "answer": "强 弱",
    "explain": "和弦外音知识题",
    "difficulty": 2,
    "tags": [
      "外音",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Suspensions are usually on __ beats; passing tones on __ beats",
      "answer": "strong  weak",
      "explain": "Non-chord tone knowledge",
      "tags": [
        "non-chord tone",
        "fill-in"
      ]
    }
  },
  {
    "id": "08-043",
    "chapter": 8,
    "type": "fill",
    "stem": "经过音是在两个__之间的级进外音",
    "answer": "不同和弦音",
    "explain": "和弦外音知识题",
    "difficulty": 2,
    "tags": [
      "外音",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Passing tones are stepwise NCTs between two __",
      "answer": "different chord tones",
      "explain": "Non-chord tone knowledge",
      "tags": [
        "non-chord tone",
        "fill-in"
      ]
    }
  },
  {
    "id": "08-044",
    "chapter": 8,
    "type": "fill",
    "stem": "辅助音=和弦音→外音→__",
    "answer": "回到原和弦音",
    "explain": "和弦外音知识题",
    "difficulty": 2,
    "tags": [
      "外音",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Auxiliary tone = chord tone → NCT → __",
      "answer": "back to original chord tone",
      "explain": "Non-chord tone knowledge",
      "tags": [
        "non-chord tone",
        "fill-in"
      ]
    }
  },
  {
    "id": "08-045",
    "chapter": 8,
    "type": "fill",
    "stem": "先现音是__和弦的音提前出现在当前和弦中",
    "answer": "下一个",
    "explain": "和弦外音知识题",
    "difficulty": 2,
    "tags": [
      "外音",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Anticipation is a tone of the __ chord appearing early in the current chord",
      "answer": "next",
      "explain": "Non-chord tone knowledge",
      "tags": [
        "non-chord tone",
        "fill-in"
      ]
    }
  },
  {
    "id": "08-046",
    "chapter": 8,
    "type": "fill",
    "stem": "和弦外音解决的基本原则：__",
    "answer": "级进（半音或全音）",
    "explain": "和弦外音知识题",
    "difficulty": 2,
    "tags": [
      "外音",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Basic principle of NCT resolution: __",
      "answer": "stepwise (semitone or whole tone)",
      "explain": "Non-chord tone knowledge",
      "tags": [
        "non-chord tone",
        "fill-in"
      ]
    }
  },
  {
    "id": "08-047",
    "chapter": 8,
    "type": "fill",
    "stem": "延留音最常见解决方向：__",
    "answer": "下行级进",
    "explain": "和弦外音知识题",
    "difficulty": 2,
    "tags": [
      "外音",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Most common resolution direction of suspensions: __",
      "answer": "descending stepwise",
      "explain": "Non-chord tone knowledge",
      "tags": [
        "non-chord tone",
        "fill-in"
      ]
    }
  },
  {
    "id": "08-048",
    "chapter": 8,
    "type": "fill",
    "stem": "9-8延留：延留距根音__度→解决到__度",
    "answer": "九 八",
    "explain": "和弦外音知识题",
    "difficulty": 2,
    "tags": [
      "外音",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "9-8 suspension: suspension is __ above root → resolves to __",
      "answer": "ninth  octave",
      "explain": "Non-chord tone knowledge",
      "tags": [
        "non-chord tone",
        "fill-in"
      ]
    }
  },
  {
    "id": "08-049",
    "chapter": 8,
    "type": "fill",
    "stem": "4-3延留：延留距根音__度→解决到__度",
    "answer": "四 三",
    "explain": "和弦外音知识题",
    "difficulty": 2,
    "tags": [
      "外音",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "4-3 suspension: suspension is __ above root → resolves to __",
      "answer": "fourth  third",
      "explain": "Non-chord tone knowledge",
      "tags": [
        "non-chord tone",
        "fill-in"
      ]
    }
  },
  {
    "id": "08-050",
    "chapter": 8,
    "type": "fill",
    "stem": "和弦外音最常出现在__部",
    "answer": "高音（Soprano）",
    "explain": "和弦外音知识题",
    "difficulty": 2,
    "tags": [
      "外音",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "NCTs most commonly appear in the __ voice",
      "answer": "soprano",
      "explain": "Non-chord tone knowledge",
      "tags": [
        "non-chord tone",
        "fill-in"
      ]
    }
  },
  {
    "id": "08-051",
    "chapter": 8,
    "type": "fill",
    "stem": "装饰音是短时值的__",
    "answer": "和弦外音（NCT）",
    "explain": "和弦外音知识题",
    "difficulty": 2,
    "tags": [
      "外音",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Grace notes are short-duration __",
      "answer": "non-chord tones (NCTs)",
      "explain": "Non-chord tone knowledge",
      "tags": [
        "non-chord tone",
        "fill-in"
      ]
    }
  },
  {
    "id": "08-052",
    "chapter": 8,
    "type": "fill",
    "stem": "延留音的准备音必须是__的和弦音",
    "answer": "前一和弦",
    "explain": "和弦外音知识题",
    "difficulty": 2,
    "tags": [
      "外音",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "The preparation tone of a suspension must be a chord tone of __",
      "answer": "the previous chord",
      "explain": "Non-chord tone knowledge",
      "tags": [
        "non-chord tone",
        "fill-in"
      ]
    }
  },
  {
    "id": "08-053",
    "chapter": 8,
    "type": "fill",
    "stem": "多重外音指__声部同时出现外音",
    "answer": "多",
    "explain": "和弦外音知识题",
    "difficulty": 2,
    "tags": [
      "外音",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Multiple simultaneous NCTs means NCTs appearing in __ voices",
      "answer": "multiple",
      "explain": "Non-chord tone knowledge",
      "tags": [
        "non-chord tone",
        "fill-in"
      ]
    }
  },
  {
    "id": "08-054",
    "chapter": 8,
    "type": "fill",
    "stem": "延迟解决的延留经过__才解决",
    "answer": "多个和弦",
    "explain": "和弦外音知识题",
    "difficulty": 2,
    "tags": [
      "外音",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Delayed-resolution suspensions resolve after passing through __",
      "answer": "multiple chords",
      "explain": "Non-chord tone knowledge",
      "tags": [
        "non-chord tone",
        "fill-in"
      ]
    }
  },
  {
    "id": "08-055",
    "chapter": 8,
    "type": "fill",
    "stem": "先现音通常出现在小节__（开头/末尾）",
    "answer": "末尾",
    "explain": "和弦外音知识题",
    "difficulty": 2,
    "tags": [
      "外音",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Anticipations usually appear at the __ of a bar (beginning/end)",
      "answer": "end",
      "explain": "Non-chord tone knowledge",
      "tags": [
        "non-chord tone",
        "fill-in"
      ]
    }
  },
  {
    "id": "08-056",
    "chapter": 8,
    "type": "fill",
    "stem": "属七的七音下行__算延留（是/不算）",
    "answer": "不算",
    "explain": "和弦外音知识题",
    "difficulty": 2,
    "tags": [
      "外音",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Dominant seventh's seventh falling __ counted as a suspension (yes/no)",
      "answer": "is not",
      "explain": "Non-chord tone knowledge",
      "tags": [
        "non-chord tone",
        "fill-in"
      ]
    }
  },
  {
    "id": "08-057",
    "chapter": 8,
    "type": "fill",
    "stem": "和声两层结构：__层（T-S-D-T）+__层（外音）",
    "answer": "功能 装饰",
    "explain": "和弦外音知识题",
    "difficulty": 2,
    "tags": [
      "外音",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Two-layer harmony structure: __ layer (T-S-D-T) + __ layer (NCTs)",
      "answer": "functional  decorative",
      "explain": "Non-chord tone knowledge",
      "tags": [
        "non-chord tone",
        "fill-in"
      ]
    }
  },
  {
    "id": "08-058",
    "chapter": 8,
    "type": "fill",
    "stem": "外音解决方向：降变音通常__，升变音通常__",
    "answer": "下行 上行",
    "explain": "和弦外音知识题",
    "difficulty": 2,
    "tags": [
      "外音",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "NCT resolution directions: lowered accidentals usually __, raised accidentals usually __",
      "answer": "descend  ascend",
      "explain": "Non-chord tone knowledge",
      "tags": [
        "non-chord tone",
        "fill-in"
      ]
    }
  },
  {
    "id": "08-059",
    "chapter": 8,
    "type": "fill",
    "stem": "辅助音必须解决到__",
    "answer": "原来的和弦音",
    "explain": "和弦外音知识题",
    "difficulty": 2,
    "tags": [
      "外音",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Auxiliary tones must resolve to __",
      "answer": "the original chord tone",
      "explain": "Non-chord tone knowledge",
      "tags": [
        "non-chord tone",
        "fill-in"
      ]
    }
  },
  {
    "id": "08-060",
    "chapter": 8,
    "type": "fill",
    "stem": "经过音解决方向：__原来的级进方向",
    "answer": "继续",
    "explain": "和弦外音知识题",
    "difficulty": 2,
    "tags": [
      "外音",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Passing tone resolution direction: __ the original stepwise direction",
      "answer": "continue",
      "explain": "Non-chord tone knowledge",
      "tags": [
        "non-chord tone",
        "fill-in"
      ]
    }
  },
  {
    "id": "08-061",
    "chapter": 8,
    "type": "fill",
    "stem": "自由外音时代：__时期打破外音规则",
    "answer": "浪漫",
    "explain": "和弦外音知识题",
    "difficulty": 2,
    "tags": [
      "外音",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "The 'free NCT' era: the __ period broke NCT rules",
      "answer": "Romantic",
      "explain": "Non-chord tone knowledge",
      "tags": [
        "non-chord tone",
        "fill-in"
      ]
    }
  },
  {
    "id": "08-062",
    "chapter": 8,
    "type": "fill",
    "stem": "勋伯格的\"解放不协和\"让__",
    "answer": "所有音都不需要准备和解决",
    "explain": "和弦外音知识题",
    "difficulty": 2,
    "tags": [
      "外音",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Schoenberg's 'emancipation of dissonance' means __",
      "answer": "all tones need no preparation or resolution",
      "explain": "Non-chord tone knowledge",
      "tags": [
        "non-chord tone",
        "fill-in"
      ]
    }
  },
  {
    "id": "08-063",
    "chapter": 8,
    "type": "fill",
    "stem": "低音外音比高音外音__见（常/少）",
    "answer": "少",
    "explain": "和弦外音知识题",
    "difficulty": 2,
    "tags": [
      "外音",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Bass NCTs are __ common than soprano NCTs",
      "answer": "less",
      "explain": "Non-chord tone knowledge",
      "tags": [
        "non-chord tone",
        "fill-in"
      ]
    }
  },
  {
    "id": "08-064",
    "chapter": 8,
    "type": "fill",
    "stem": "倚音Appoggiatura__时值，碎音Acciaccatura__时值",
    "answer": "占 不占",
    "explain": "和弦外音知识题",
    "difficulty": 2,
    "tags": [
      "外音",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Appoggiatura __ time value, Acciaccatura __ time value",
      "answer": "takes  does not take",
      "explain": "Non-chord tone knowledge",
      "tags": [
        "non-chord tone",
        "fill-in"
      ]
    }
  },
  {
    "id": "08-065",
    "chapter": 8,
    "type": "fill",
    "stem": "延留音制造张力的两个条件：__拍+__解决",
    "answer": "强 必须",
    "explain": "和弦外音知识题",
    "difficulty": 2,
    "tags": [
      "外音",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Two conditions for suspension tension: __ beat + __ resolution",
      "answer": "strong  must",
      "explain": "Non-chord tone knowledge",
      "tags": [
        "non-chord tone",
        "fill-in"
      ]
    }
  },
  {
    "id": "08-066",
    "chapter": 8,
    "type": "fill",
    "stem": "外音密度与音乐张力成__（正比/反比）",
    "answer": "正比",
    "explain": "和弦外音知识题",
    "difficulty": 2,
    "tags": [
      "外音",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "NCT density is __ proportional to musical tension",
      "answer": "directly",
      "explain": "Non-chord tone knowledge",
      "tags": [
        "non-chord tone",
        "fill-in"
      ]
    }
  },
  {
    "id": "08-067",
    "chapter": 8,
    "type": "fill",
    "stem": "和弦外音使用应遵循\"__而精\"原则",
    "answer": "少",
    "explain": "和弦外音知识题",
    "difficulty": 2,
    "tags": [
      "外音",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "NCT use should follow the principle of '__ but refined'",
      "answer": "few",
      "explain": "Non-chord tone knowledge",
      "tags": [
        "non-chord tone",
        "fill-in"
      ]
    }
  },
  {
    "id": "08-068",
    "chapter": 8,
    "type": "fill",
    "stem": "和弦外音是和声\"呼吸感\"的来源，因为它让音乐有__",
    "answer": "期待-满足 或 呼吸",
    "explain": "和弦外音知识题",
    "difficulty": 2,
    "tags": [
      "外音",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "NCTs are the source of harmony's 'breath', because they give music __",
      "answer": "expectation-satisfaction or breathing",
      "explain": "Non-chord tone knowledge",
      "tags": [
        "non-chord tone",
        "fill-in"
      ]
    }
  },
  {
    "id": "08-069",
    "chapter": 8,
    "type": "fill",
    "stem": "延迟解决的延留制造__感，经典例子是贝多芬晚期奏鸣曲",
    "answer": "悬念",
    "explain": "和弦外音知识题",
    "difficulty": 2,
    "tags": [
      "外音",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Delayed-resolution suspensions create a sense of __, classic example in late Beethoven sonatas",
      "answer": "suspense",
      "explain": "Non-chord tone knowledge",
      "tags": [
        "non-chord tone",
        "fill-in"
      ]
    }
  },
  {
    "id": "08-070",
    "chapter": 8,
    "type": "fill",
    "stem": "外音与变和弦的边界：临时短音→__，长音结构化→__",
    "answer": "外音 变和弦",
    "explain": "和弦外音知识题",
    "difficulty": 2,
    "tags": [
      "外音",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Boundary between NCTs and altered chords: temporary short tones → __, long structured tones → __",
      "answer": "NCT  altered chord",
      "explain": "Non-chord tone knowledge",
      "tags": [
        "non-chord tone",
        "fill-in"
      ]
    }
  },
  {
    "id": "08-071",
    "chapter": 8,
    "type": "fill",
    "stem": "多重外音同时释放产生__的戏剧效果",
    "answer": "突然",
    "explain": "和弦外音知识题",
    "difficulty": 2,
    "tags": [
      "外音",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Multiple simultaneous NCT releases create __ dramatic effect",
      "answer": "sudden",
      "explain": "Non-chord tone knowledge",
      "tags": [
        "non-chord tone",
        "fill-in"
      ]
    }
  },
  {
    "id": "08-072",
    "chapter": 8,
    "type": "fill",
    "stem": "和弦外音规则在__时期最严格",
    "answer": "巴洛克",
    "explain": "和弦外音知识题",
    "difficulty": 2,
    "tags": [
      "外音",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "NCT rules were strictest in the __ period",
      "answer": "Baroque",
      "explain": "Non-chord tone knowledge",
      "tags": [
        "non-chord tone",
        "fill-in"
      ]
    }
  },
  {
    "id": "08-073",
    "chapter": 8,
    "type": "fill",
    "stem": "和声分析中\"扣除\"外音的目的是__",
    "answer": "还原功能骨架",
    "explain": "和弦外音知识题",
    "difficulty": 2,
    "tags": [
      "外音",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Purpose of 'subtracting' NCTs in harmonic analysis is to __",
      "answer": "restore the functional skeleton",
      "explain": "Non-chord tone knowledge",
      "tags": [
        "non-chord tone",
        "fill-in"
      ]
    }
  },
  {
    "id": "08-074",
    "chapter": 8,
    "type": "fill",
    "stem": "调性模糊音乐中，和弦音和外音的边界__",
    "answer": "模糊",
    "explain": "和弦外音知识题",
    "difficulty": 2,
    "tags": [
      "外音",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "In tonally ambiguous music, the boundary between chord tones and NCTs __",
      "answer": "blurs",
      "explain": "Non-chord tone knowledge",
      "tags": [
        "non-chord tone",
        "fill-in"
      ]
    }
  },
  {
    "id": "08-075",
    "chapter": 8,
    "type": "fill",
    "stem": "艺术性使用延留的原则：只在有__需求的位置",
    "answer": "张力",
    "explain": "和弦外音知识题",
    "difficulty": 2,
    "tags": [
      "外音",
      "填空"
    ],
    "source": "原创",
    "en": {
      "stem": "Artistic suspension principle: only use at positions with __ demand",
      "answer": "tension",
      "explain": "Non-chord tone knowledge",
      "tags": [
        "non-chord tone",
        "fill-in"
      ]
    }
  },
  {
    "id": "08-076",
    "chapter": 8,
    "type": "analysis",
    "stem": "和弦外音的\"张力-释放\"原理与音乐美学。",
    "answer": "音乐的美不是静止的，而是\"预期-满足\"的循环。和弦外音=临时不协和（预期张力）→解决=稳定（满足释放）。没有外音的和声会像\"平直线\"没有起伏。延留的张力最大，经过的过渡最平滑，辅助的抒情最甜美。四种外音各有\"张力-释放\"的独特方式。",
    "difficulty": 2,
    "tags": [
      "外音",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "Explain the 'tension-release' principle of non-chord tones and musical aesthetics.",
      "answer": "Musical beauty is not static, but a cycle of 'expectation-satisfaction'. NCTs = temporary dissonance (expectation/tension) → resolution = stability (satisfaction/release). Harmony without NCTs is like a flat line with no contour. Suspensions create the most tension, passing tones the smoothest transitions, auxiliary tones the sweetest lyricism. Each of the four NCT types has its unique way of tension-release.",
      "tags": [
        "non-chord tone",
        "analysis"
      ]
    }
  },
  {
    "id": "08-077",
    "chapter": 8,
    "type": "analysis",
    "stem": "延留音为什么必须\"有准备\"——从声部连接和心理感知两方面。",
    "answer": "声部连接：如果延留音没有准备（不是前一和弦的和弦音），那它就是一个\"突然出现的变化音\"，不是延留而是装饰音。心理感知：听众需要\"听出\"这个音是从前一和弦\"带过来\"的，才能感受到\"挂住不解决\"的张力。没有准备，延留的\"悬停感\"就消失了。",
    "difficulty": 2,
    "tags": [
      "外音",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "Why must suspensions 'have preparation' — from voice leading and psychological perception perspectives.",
      "answer": "Voice leading: If a suspension lacks preparation (not a chord tone from the previous chord), it is a 'sudden accidental', not a suspension but a decorative tone. Psychological perception: Listeners need to 'hear' that the tone was 'carried over' from the previous chord to feel the tension of 'hanging unresolved'. Without preparation, the suspension's 'hovering' sensation disappears.",
      "tags": [
        "non-chord tone",
        "analysis"
      ]
    }
  },
  {
    "id": "08-078",
    "chapter": 8,
    "type": "analysis",
    "stem": "和弦外音与\"调式变音\"的边界——什么时候外音变成变和弦？",
    "answer": "关键是\"时值\"和\"结构性\"。一个变化音：(1)短时值、装饰性、不稳定→外音（如经过性#C）；(2)长时值、结构性、成为和声核心→变和弦（如#C持续4拍且是和声焦点）。时间长短决定了它的\"身份\"。印象派打破了这个边界。",
    "difficulty": 2,
    "tags": [
      "外音",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "Boundary between NCTs and 'modal accidentals' — when do NCTs become altered chords?",
      "answer": "The key is 'duration' and 'structural status'. An accidental tone: (1) short duration, decorative, unstable → NCT (e.g., passing #C); (2) long duration, structural, becomes the harmonic focus → altered chord (e.g., #C lasting 4 beats and being the harmonic focal point). Duration determines its 'identity'. Impressionism blurred this boundary.",
      "tags": [
        "non-chord tone",
        "analysis"
      ]
    }
  },
  {
    "id": "08-079",
    "chapter": 8,
    "type": "analysis",
    "stem": "巴洛克时期延留音的\"解决定式\"（9-8、4-3等标记）说明了什么？",
    "answer": "说明巴洛克时期和声写作高度规范：延留音的解决方向、音程都有严格规定。9-8=延留距根音九度→解决到八度；4-3=四度→三度。这些标记不是\"建议\"而是\"必须遵守的规则\"。浪漫时期这些定式被打破，延留可以跳着解决或延迟解决。",
    "difficulty": 2,
    "tags": [
      "外音",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "What do Baroque suspension 'resolution formulas' (9-8, 4-3 markings) tell us?",
      "answer": "They show that Baroque harmony writing was highly standardized: resolution directions and intervals of suspensions had strict regulations. 9-8 = suspension is ninth above root → resolves to octave; 4-3 = fourth → third. These markings were not 'suggestions' but 'rules that must be followed'. In the Romantic period these formulas were broken — suspensions could leap-resolve or have delayed resolution.",
      "tags": [
        "non-chord tone",
        "analysis"
      ]
    }
  },
  {
    "id": "08-080",
    "chapter": 8,
    "type": "analysis",
    "stem": "勋伯格\"解放了的不协和\"与和弦外音理论的关系——是否废除了外音？",
    "answer": "不是废除，而是\"外音\"与\"和弦音\"的边界消失了。传统理论：外音必须准备→延迟→解决。勋伯格：任何音不需要准备，直接出现，也不需要解决。这不等于所有音都是\"和弦音\"，而是传统的\"准备-延迟-解决\"框架被完全抛弃。外音理论只适用于调性和声。",
    "difficulty": 2,
    "tags": [
      "外音",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "Schoenberg's 'emancipated dissonance' and NCT theory — did it abolish NCTs?",
      "answer": "Not abolishment, but the boundary between 'NCTs' and 'chord tones' disappeared. Traditional theory: NCTs must be prepared → delayed → resolved. Schoenberg: Any tone needs no preparation, appears directly, and needs no resolution. This does not mean all tones are 'chord tones', but rather the traditional 'preparation-delay-resolution' framework was completely discarded. NCT theory only applies to tonal harmony.",
      "tags": [
        "non-chord tone",
        "analysis"
      ]
    }
  },
  {
    "id": "08-081",
    "chapter": 8,
    "type": "analysis",
    "stem": "延留音的\"延迟解决\"与音乐情感的表达——贝多芬晚期奏鸣曲案例。",
    "answer": "贝多芬晚期奏鸣曲（如Op.110、Op.111）大量使用延迟解决的延留：延留音跨越多个和弦不解决，在好几个功能循环中\"悬着\"。这种手法制造了\"无尽的渴望\"或\"深沉的沉思\"的情感——就像人讲话时被打断、迟迟得不到答案的感觉。这是浪漫时期情感表达的重要工具。",
    "difficulty": 2,
    "tags": [
      "外音",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "Suspension 'delayed resolution' and emotional expression — late Beethoven sonata examples.",
      "answer": "Late Beethoven sonatas (e.g., Op. 110, Op. 111) extensively use delayed-resolution suspensions: suspensions span multiple chords unresolved, 'hanging' through several functional cycles. This technique creates emotions of 'endless longing' or 'deep contemplation' — like being interrupted mid-speech and getting no answer for a long time. It was an important tool for Romantic emotional expression.",
      "tags": [
        "non-chord tone",
        "analysis"
      ]
    }
  },
  {
    "id": "08-082",
    "chapter": 8,
    "type": "analysis",
    "stem": "低音部和弦外音的特殊困难——为什么使用频率远低于高音部？",
    "answer": "(1) 低频的不协和音响比高频\"浑浊\"——低音延留制造的临时不协和非常突出，不像高音部可以被其他声部遮盖；(2) 低音是功能的标记（根音位置=功能最明确），外音会混淆功能；(3) 低音部声部连接规则更严格（避免跳进等），外音会增加违反规则的风险。所以低音外音只有延留音偶尔使用。",
    "difficulty": 2,
    "tags": [
      "外音",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "Special difficulty of bass NCTs — why are they used far less than soprano NCTs?",
      "answer": "(1) Low-frequency dissonances are 'muddier' than high frequencies — bass suspensions make temporary dissonance very prominent, unlike soprano which can be covered by other voices; (2) Bass is the marker of function (root position = clearest function), NCTs obscure function; (3) Bass voice leading rules are stricter (avoid leaps, etc.), NCTs increase risk of rule violations. So bass NCTs are only occasionally used for suspensions.",
      "tags": [
        "non-chord tone",
        "analysis"
      ]
    }
  },
  {
    "id": "08-083",
    "chapter": 8,
    "type": "analysis",
    "stem": "和弦外音如何丰富和声节奏？（与和声节奏的关系）",
    "answer": "和声节奏=和弦更换频率。外音让和声在\"保持同一和弦\"时旋律还在\"流动\"：(1) 快速经过音→看似和声不变，实际旋律在快速移动；(2) 辅助音装饰→保持节拍稳定的同时增加旋律的装饰性；(3) 延留音→在强拍制造\"和声延迟\"的效果。外音是和声节奏的\"伪装层\"。",
    "difficulty": 2,
    "tags": [
      "外音",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "How do NCTs enrich harmonic rhythm?",
      "answer": "Harmonic rhythm = frequency of chord changes. NCTs let the melody 'flow' while harmony 'holds the same chord': (1) Fast passing tones → seemingly static harmony but melody moves rapidly; (2) Auxiliary tone decoration → stable beat while adding melodic ornamentation; (3) Suspensions → create 'harmonic delay' on strong beats. NCTs are the 'camouflage layer' of harmonic rhythm.",
      "tags": [
        "non-chord tone",
        "analysis"
      ]
    }
  },
  {
    "id": "08-084",
    "chapter": 8,
    "type": "analysis",
    "stem": "和弦外音与离调的边界——为什么延留不等于离调？",
    "answer": "相似：都跨了和弦边界，都制造临时变化。区别：(1) 延留是单声部的延迟，离调是整个和声功能框架的临时转移；(2) 延留不涉及调性变化（没有新的V→I关系），离调有明确的V/x→x的临时属主。延留是\"声部层面\"的变化，离调是\"和声层面\"的变化。",
    "difficulty": 2,
    "tags": [
      "外音",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "Boundary between NCTs and tonicization — why is suspension not tonicization?",
      "answer": "Similarity: both cross chord boundaries and create temporary changes. Difference: (1) Suspension is single-voice delay; tonicization is temporary shift of the entire harmonic functional framework; (2) Suspension does not involve tonal change (no new V→I relationship); tonicization has clear temporary V/x→x dominant-tonic. Suspension is a 'voice-level' change; tonicization is a 'harmony-level' change.",
      "tags": [
        "non-chord tone",
        "analysis"
      ]
    }
  },
  {
    "id": "08-085",
    "chapter": 8,
    "type": "analysis",
    "stem": "四种和弦外音（延留、经过、辅助、先现）的功能分工——每种外音\"擅长\"什么？",
    "answer": "延留：制造强张力，适合终止前；经过：过渡连接，适合乐句中间流畅性；辅助：抒情装饰，适合旋律美化；先现：预告解决，适合小节末尾轻盈过渡。好的作曲会根据不同位置选择合适的外音。",
    "difficulty": 2,
    "tags": [
      "外音",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "Functional division of the four NCT types — what is each 'good at'?",
      "answer": "Suspension: creates strong tension, suitable before cadences. Passing: transitional connection, suitable for smoothness in phrase middles. Auxiliary: lyrical decoration, suitable for melodic beautification. Anticipation: previewing resolution, suitable for light transitions at bar endings. Good composers choose appropriate NCTs for different positions.",
      "tags": [
        "non-chord tone",
        "analysis"
      ]
    }
  },
  {
    "id": "08-086",
    "chapter": 8,
    "type": "analysis",
    "stem": "和弦外音理论的历史演变——从严格到自由的原因。",
    "answer": "(1) 巴洛克：外音规则严格，服务于调性和声的清晰性；(2) 古典：规则开始松动，延迟解决出现；(3) 浪漫：外音成为情感表达工具，规则被打破；(4) 晚期浪漫/印象派：外音与和弦音边界模糊；(5) 勋伯格：完全废除外音概念。原因是音乐功能从\"清晰表达\"→\"情感表达\"→\"解构表达\"。",
    "difficulty": 2,
    "tags": [
      "外音",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "Historical evolution of NCT theory — reasons for moving from strict to free.",
      "answer": "(1) Baroque: strict NCT rules serving tonal harmony clarity; (2) Classical: rules began loosening, delayed resolution appeared; (3) Romantic: NCTs became emotional tools, rules broken; (4) Late Romantic/Impressionism: NCT and chord tone boundaries blurred; (5) Schoenberg: NCT concept completely abolished. The reason is music's shift from 'clear expression' → 'emotional expression' → 'deconstructive expression'.",
      "tags": [
        "non-chord tone",
        "analysis"
      ]
    }
  },
  {
    "id": "08-087",
    "chapter": 8,
    "type": "analysis",
    "stem": "和弦外音在四部和声写作中的声部规则——哪些声部可以用、哪些要谨慎？",
    "answer": "高音部：最自由，四种外音都可以用，是旋律的核心；中音部：辅助音和经过音为主，延留偶尔；Tenor：经过音为主，延留谨慎；低音部：几乎只用延留且非常谨慎。声部越低，外音越少——因为低音部的外音最容易造成功能混乱和音响浑浊。",
    "difficulty": 2,
    "tags": [
      "外音",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "Voice rules for NCTs in four-part harmony writing.",
      "answer": "Soprano: most free, all four NCT types usable, core of melody. Alto: mainly auxiliaries and passing tones, occasional suspensions. Tenor: mainly passing tones, cautious with suspensions. Bass: almost only very cautious suspensions. The lower the voice, the fewer NCTs — because bass NCTs most easily cause functional confusion and muddled sonority.",
      "tags": [
        "non-chord tone",
        "analysis"
      ]
    }
  },
  {
    "id": "08-088",
    "chapter": 8,
    "type": "analysis",
    "stem": "\"艺术性\"使用延留音与\"机械性\"使用的区别。",
    "answer": "机械性：每个终止前都加一个9-8延留，不管音乐是否需要——这样延留变成了\"填充符\"而非\"张力点\"。艺术性：只在真正需要张力的位置使用（乐句转折、终止前、情感高潮），延迟解决增加戏剧效果。延留的价值在于\"少而精\"——用得太多会让听众麻木。",
    "difficulty": 2,
    "tags": [
      "外音",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "Difference between 'artistic' vs 'mechanical' suspension use.",
      "answer": "Mechanical: adding a 9-8 suspension before every cadence regardless of musical need — suspensions become 'fillers' rather than 'tension points'. Artistic: using only at positions that truly need tension (phrase turns, pre-cadential, emotional climaxes), delayed resolution adds dramatic effect. Suspension value lies in 'less is more' — too many make listeners numb.",
      "tags": [
        "non-chord tone",
        "analysis"
      ]
    }
  },
  {
    "id": "08-089",
    "chapter": 8,
    "type": "analysis",
    "stem": "延留音的\"上行解决\"——为什么它不常见？",
    "answer": "因为半音解决的普遍规律是\"降音下行、升音上行\"。延留音从属于当前和弦，它\"想要\"回到这个和弦的稳定音，而这个稳定音通常在它下方（因为它是临时不协和）。上行延留（Suspension上行）需要延留音本身是升音，解决到更高的音，条件更苛刻。但上行延留在莫扎特作品中也有精彩使用。",
    "difficulty": 2,
    "tags": [
      "外音",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "Why is 'ascending resolution' of suspensions uncommon?",
      "answer": "Because the universal law of semitone resolution is 'lowered notes descend, raised notes ascend'. Suspensions belong to the current chord and 'want' to return to its stable tone, which is usually below (since it is temporary dissonance). Upward suspensions need the suspension itself to be a raised note resolving higher — conditions are more demanding. But upward suspensions are beautifully used in Mozart's works.",
      "tags": [
        "non-chord tone",
        "analysis"
      ]
    }
  },
  {
    "id": "08-090",
    "chapter": 8,
    "type": "analysis",
    "stem": "和弦外音如何增加音乐的\"呼吸感\"？",
    "answer": "没有外音的和声是\"光秃秃\"的骨架——像没有叶子的树。经过音让树有叶子（过渡自然）；辅助音让树枝有弹性（装饰优美）；延留音让树有\"等待春天\"的姿态（张力期待）；先现音让树有\"春天快来了\"的预告（轻盈过渡）。外音是音乐的\"血肉\"，让功能骨架有了生命。",
    "difficulty": 2,
    "tags": [
      "外音",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "How do NCTs add musical 'breathing'?",
      "answer": "Harmony without NCTs is a 'bare skeleton' — like a tree without leaves. Passing tones give the tree leaves (natural transitions); auxiliary tones give branches elasticity (ornamental beauty); suspensions give the tree a 'waiting for spring' posture (tension expectation); anticipations give the tree 'spring is coming' preview (light transition). NCTs are harmony's 'flesh', giving the functional skeleton life.",
      "tags": [
        "non-chord tone",
        "analysis"
      ]
    }
  },
  {
    "id": "08-091",
    "chapter": 8,
    "type": "analysis",
    "stem": "多重外音\"同时解决\"的戏剧效果——实例。",
    "answer": "贝多芬《第五交响曲》终乐章的终止前：高音部有延留，中音部有延留，Tenor有延留——三个声部的延留同时在PAC前一个弱拍解决，产生\"所有悬念同时揭晓\"的瀑布式释放。这种效果单声部延留做不到，必须多重外音配合。",
    "difficulty": 2,
    "tags": [
      "外音",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "Dramatic effect of multiple simultaneous NCT resolution — example.",
      "answer": "Before the final cadence of Beethoven's Symphony No. 5, Finale: soprano has a suspension, alto has a suspension, tenor has a suspension — all three voices resolve simultaneously on the weak beat before the PAC, producing a 'all suspense revealed at once' waterfall release. This effect cannot be achieved by single-voice suspensions — it requires multiple NCTs working together.",
      "tags": [
        "non-chord tone",
        "analysis"
      ]
    }
  },
  {
    "id": "08-092",
    "chapter": 8,
    "type": "analysis",
    "stem": "和弦外音使用过度的\"风险\"与\"收益\"的平衡。",
    "answer": "收益：增加旋律流畅性、增加张力层次、丰富和声色彩。风险：过度使用导致(1) 声部连接混乱、(2) 张力过密反而失去释放效果、(3) 外音与和弦音边界模糊→调性模糊。平衡原则：在\"功能清晰\"的前提下增加外音密度——和声骨架清楚后外音再自由。",
    "difficulty": 2,
    "tags": [
      "外音",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "Balance of 'risks' and 'benefits' of excessive NCT use.",
      "answer": "Benefits: increases melodic fluency, adds tension layers, enriches harmonic color. Risks: overuse leads to (1) voice leading confusion, (2) excessive tension that loses release effect, (3) NCT/chord tone boundary blur → tonal ambiguity. Balance principle: increase NCT density only after 'functional clarity' — let the harmonic skeleton be clear first, then NCTs freely.",
      "tags": [
        "non-chord tone",
        "analysis"
      ]
    }
  },
  {
    "id": "08-093",
    "chapter": 8,
    "type": "analysis",
    "stem": "辅助音（邻音）为什么特别适合抒情音乐？",
    "answer": "因为辅助音\"围绕\"主音波动——像人在某个音附近徘徊、犹豫。这种\"波动\"与人在抒情时的心理状态吻合：唱歌时的装饰音就是辅助音的自然延伸。肖邦夜曲中的装饰音大量使用辅助音和经过音结合，创造出丝绸般的旋律线。",
    "difficulty": 2,
    "tags": [
      "外音",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "Why are auxiliary tones (neighboring tones) especially suited to lyrical music?",
      "answer": "Because auxiliary tones 'oscillate' around chord tones — like someone hovering and hesitating near a note. This 'oscillation' matches people's psychological state during lyrical moments: ornamental tones in singing are natural extensions of auxiliary tones. Chopins nocturnes extensively combine auxiliary tones and passing tones to create silky melodic lines.",
      "tags": [
        "non-chord tone",
        "analysis"
      ]
    }
  },
  {
    "id": "08-094",
    "chapter": 8,
    "type": "analysis",
    "stem": "先现音的\"心理效应\"——为什么它能创造轻盈感？",
    "answer": "先现音在弱拍短暂出现下一个和弦的音，然后下一个和弦时它\"变成\"和弦音。听众的心理过程：哦，这个音好熟悉→哦，它提前来了→哦，果然是下一个和弦。这种\"预告-验证\"的循环让听众有\"我猜到了\"的满足感，同时弱拍上的短暂出现不制造张力，而是轻盈的期待。",
    "difficulty": 2,
    "tags": [
      "外音",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "Why do anticipations create a light feeling (psychological effect)?",
      "answer": "Anticipations briefly appear on weak beats, then 'become' chord tones when the next chord arrives. Listeners' psychological process: Oh, this note is familiar → Oh, it came early → Oh, sure enough it's the next chord. This 'preview-verify' cycle gives listeners a satisfying sense of 'I guessed right', while the brief weak-beat appearance creates no tension — only light expectation.",
      "tags": [
        "non-chord tone",
        "analysis"
      ]
    }
  },
  {
    "id": "08-095",
    "chapter": 8,
    "type": "analysis",
    "stem": "和弦外音理论的\"两层结构\"思想——为什么这个思想很重要？",
    "answer": "它让和声分析变得清晰：先\"扣除\"所有外音还原功能骨架（T-S-D-T），分析功能逻辑；然后在外音层面分析张力层次。没有这个分层，和声分析会被大量外音淹没。两层结构是调性和声理论的基石，直到今天还在音乐教育中使用。",
    "difficulty": 2,
    "tags": [
      "外音",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "Why is the 'two-layer structure' of NCT theory important?",
      "answer": "It makes harmonic analysis clear: first 'subtract' all NCTs to restore the functional skeleton (T-S-D-T) and analyze functional logic; then analyze tension layers at the NCT level. Without this layering, harmonic analysis would be overwhelmed by numerous NCTs. The two-layer structure is the cornerstone of tonal harmony theory and is still used in music education today.",
      "tags": [
        "non-chord tone",
        "analysis"
      ]
    }
  },
  {
    "id": "08-096",
    "chapter": 8,
    "type": "analysis",
    "stem": "和弦外音与爵士\"蓝调音\"的关系。",
    "answer": "爵士的蓝调音（b3、b5、b7）本质上是\"变和弦音\"而非传统外音——它们是和弦的一部分。但蓝调旋律中经过的b3→3、b7→7等半音，又兼有装饰/外音的性质。爵士对传统外音理论的突破是：不区分\"和弦音\"和\"装饰音\"，所有音平等存在。这是勋伯格思想在爵士中的提前实践。",
    "difficulty": 2,
    "tags": [
      "外音",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "Relationship between NCTs and jazz 'blue notes'.",
      "answer": "Jazz blue notes (b3, b5, b7) are essentially 'altered chord tones' rather than traditional NCTs — they are part of the chord. But blue melodic passing semitones like b3→3, b7→7 also have decorative/NCT qualities. Jazz's breakthrough from traditional NCT theory: no distinction between 'chord tones' and 'decorative tones', all tones exist equally. This is Schoenberg's idea practiced early in jazz.",
      "tags": [
        "non-chord tone",
        "analysis"
      ]
    }
  },
  {
    "id": "08-097",
    "chapter": 8,
    "type": "analysis",
    "stem": "延迟解决延留的心理学——为什么它能制造\"渴望\"感？",
    "answer": "正常延留：强拍出现→立即在下一个和弦解决（2拍内）。延迟解决：强拍出现→经过多个和弦（4-8拍）→才解决。延迟期间，听众的注意力被这个\"还没解决的音\"持续吸引，就像一个\"未解之谜\"一直悬在那里。延迟越长，渴望感越强。贝多芬Op.110第一乐章的长延留是经典例子。",
    "difficulty": 2,
    "tags": [
      "外音",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "Psychology of delayed-resolution suspensions — why they create 'longing'.",
      "answer": "Normal suspension: appears on strong beat → immediately resolves with the next chord (within 2 beats). Delayed resolution: appears on strong beat → passes through multiple chords (4-8 beats) → finally resolves. During the delay, listeners' attention is continuously drawn to this 'unresolved note', like an 'unsolved puzzle' hanging in the air. The longer the delay, the stronger the longing. The long suspension in Beethoven Op. 110, first movement, is a classic example.",
      "tags": [
        "non-chord tone",
        "analysis"
      ]
    }
  },
  {
    "id": "08-098",
    "chapter": 8,
    "type": "analysis",
    "stem": "如何在四部和声写作中避免和弦外音导致的声部交叉？",
    "answer": "原则：(1) 高音部外音最自由，不太与其他声部交叉；(2) Tenor和低音部之间至少保持五度距离（外音时尤其注意）；(3) 延迟解决的延留容易造成临时交叉，要控制时间；(4) 辅助音/经过音因为级进，不太容易造成交叉。核心是：外音期间更要注意声部音域边界。",
    "difficulty": 2,
    "tags": [
      "外音",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "How to avoid voice crossing caused by NCTs in four-part harmony writing.",
      "answer": "Principles: (1) Soprano NCTs are most free, less likely to cross with other voices; (2) Tenor and bass should maintain at least a fifth distance (especially with NCTs); (3) Delayed-resolution suspensions can easily cause temporary crossing — control the duration; (4) Auxiliary/passing tones move stepwise, less likely to cause crossing. Core: pay closer attention to voice range boundaries during NCTs.",
      "tags": [
        "non-chord tone",
        "analysis"
      ]
    }
  },
  {
    "id": "08-099",
    "chapter": 8,
    "type": "analysis",
    "stem": "和弦外音规则的\"灰色地带\"——哪些情况是规则的弹性而非违反？",
    "answer": "(1) 装饰音（Appoggiatura）可以不严格级进——它们有特殊的装饰功能；(2) 古典晚期延迟解决延留可以跨越多个和弦——这是\"延长规则\"而非\"违反规则\"；(3) 经过音在半音模进中可以有跳——因为整体调性在滑动。灰色地带的存在说明音乐规则不是\"法律\"而是\"指导\"。",
    "difficulty": 2,
    "tags": [
      "外音",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "'Gray areas' in NCT rules — which cases are flexible application rather than violation?",
      "answer": "(1) Appoggiaturas can move non-strictly stepwise — they have special decorative function; (2) Late Classical delayed-resolution suspensions can span multiple chords — this is 'extending rules' not 'violating rules'; (3) Passing tones in chromatic sequences can leap — because overall tonality is sliding. The existence of gray areas shows music rules are 'guidelines' not 'laws'.",
      "tags": [
        "non-chord tone",
        "analysis"
      ]
    }
  },
  {
    "id": "08-100",
    "chapter": 8,
    "type": "analysis",
    "stem": "勋伯格\"十二音体系\"中为什么彻底废除和弦外音概念？",
    "answer": "十二音体系规定所有12个半音平等使用，没有中心音，没有稳定/不稳定的区分。传统和弦外音理论的基础是\"协和→不协和→协和\"的张力-释放循环，需要一个\"稳定\"的锚点（和弦音）。十二音没有稳定音，所有音平等，所以没有\"外\"和\"内\"的区别。这是调性到无调性转变的必然结果。",
    "difficulty": 2,
    "tags": [
      "外音",
      "分析"
    ],
    "source": "原创",
    "en": {
      "stem": "Why was the NCT concept completely abolished in Schoenberg's twelve-tone system?",
      "answer": "The twelve-tone system requires all 12 semitones to be used equally, with no center tone, no stable/unstable distinction. Traditional NCT theory is based on the 'consonance → dissonance → consonance' tension-release cycle, needing a 'stable' anchor (chord tone). Twelve-tone has no stable tone, all tones equal — so no distinction between 'outside' and 'inside'. This was the inevitable result of tonality moving to atonality.",
      "tags": [
        "non-chord tone",
        "analysis"
      ]
    }
  }
];
window.QUESTIONS_08=Q;
})();
