/* Ch00 听音训练 100 题 (60 音程 + 40 和弦) */
(function(){
"use strict";
var Q=[
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段旋律，选择它的名称：",
    "options": [
      "A. 小三度 m3",
      "B. 纯五度 P5",
      "C. 小二度 m2",
      "D. 纯八度 P8"
    ],
    "answer": "A",
    "explain": "A 音为根音的 3 个半音距离 → 小三度 m3",
    "difficulty": 2,
    "tags": [
      "听音",
      "音程",
      "旋律"
    ],
    "source": "原创",
    "id": "00-001",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m3",
      "root": "A",
      "octave": 4,
      "mode": "melodic",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Minor 3rd m3",
        "B. Perfect 5th P5",
        "C. Minor 2nd m2",
        "D. Perfect 8ve P8"
      ],
      "explain": "Interval of 3 semitones from A → Minor 3rd m3",
      "tags": [
        "Ear",
        "Interval",
        "Melodic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段和声音程，选择它的名称：",
    "options": [
      "A. 小七度 m7",
      "B. 纯四度 P4",
      "C. 大三度 M3",
      "D. 小三度 m3"
    ],
    "answer": "D",
    "explain": "B 音为根音的 3 个半音距离 → 小三度 m3",
    "difficulty": 2,
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "原创",
    "id": "00-002",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m3",
      "root": "B",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Minor 7th m7",
        "B. Perfect 4th P4",
        "C. Major 3rd M3",
        "D. Minor 3rd m3"
      ],
      "explain": "Interval of 3 semitones from B → Minor 3rd m3",
      "tags": [
        "Ear",
        "Interval",
        "Harmonic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段旋律，选择它的名称：",
    "options": [
      "A. 三全音 TT",
      "B. 小二度 m2",
      "C. 小六度 m6",
      "D. 大三度 M3"
    ],
    "answer": "B",
    "explain": "G 音为根音的 1 个半音距离 → 小二度 m2",
    "difficulty": 1,
    "tags": [
      "听音",
      "音程",
      "旋律"
    ],
    "source": "原创",
    "id": "00-003",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m2",
      "root": "G",
      "octave": 4,
      "mode": "melodic",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Tritone TT",
        "B. Minor 2nd m2",
        "C. Minor 6th m6",
        "D. Major 3rd M3"
      ],
      "explain": "Interval of 1 semitones from G → Minor 2nd m2",
      "tags": [
        "Ear",
        "Interval",
        "Melodic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段和声音程，选择它的名称：",
    "options": [
      "A. 小三度 m3",
      "B. 纯一度 P1",
      "C. 三全音 TT",
      "D. 纯八度 P8"
    ],
    "answer": "A",
    "explain": "E 音为根音的 3 个半音距离 → 小三度 m3",
    "difficulty": 2,
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "原创",
    "id": "00-004",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m3",
      "root": "E",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Minor 3rd m3",
        "B. Perfect unison P1",
        "C. Tritone TT",
        "D. Perfect 8ve P8"
      ],
      "explain": "Interval of 3 semitones from E → Minor 3rd m3",
      "tags": [
        "Ear",
        "Interval",
        "Harmonic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段旋律，选择它的名称：",
    "options": [
      "A. 纯四度 P4",
      "B. 纯一度 P1",
      "C. 大七度 M7",
      "D. 大二度 M2"
    ],
    "answer": "D",
    "explain": "E 音为根音的 2 个半音距离 → 大二度 M2",
    "difficulty": 1,
    "tags": [
      "听音",
      "音程",
      "旋律"
    ],
    "source": "原创",
    "id": "00-005",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M2",
      "root": "E",
      "octave": 4,
      "mode": "melodic",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Perfect 4th P4",
        "B. Perfect unison P1",
        "C. Major 7th M7",
        "D. Major 2nd M2"
      ],
      "explain": "Interval of 2 semitones from E → Major 2nd M2",
      "tags": [
        "Ear",
        "Interval",
        "Melodic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段和声音程，选择它的名称：",
    "options": [
      "A. 小七度 m7",
      "B. 小三度 m3",
      "C. 纯一度 P1",
      "D. 大三度 M3"
    ],
    "answer": "C",
    "explain": "G 音为根音的 0 个半音距离 → 纯一度 P1",
    "difficulty": 1,
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "原创",
    "id": "00-006",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P1",
      "root": "G",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Minor 7th m7",
        "B. Minor 3rd m3",
        "C. Perfect unison P1",
        "D. Major 3rd M3"
      ],
      "explain": "Interval of 0 semitones from G → Perfect unison P1",
      "tags": [
        "Ear",
        "Interval",
        "Harmonic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段旋律，选择它的名称：",
    "options": [
      "A. 纯一度 P1",
      "B. 小三度 m3",
      "C. 大七度 M7",
      "D. 纯五度 P5"
    ],
    "answer": "D",
    "explain": "G 音为根音的 7 个半音距离 → 纯五度 P5",
    "difficulty": 2,
    "tags": [
      "听音",
      "音程",
      "旋律"
    ],
    "source": "原创",
    "id": "00-007",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P5",
      "root": "G",
      "octave": 4,
      "mode": "melodic",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Perfect unison P1",
        "B. Minor 3rd m3",
        "C. Major 7th M7",
        "D. Perfect 5th P5"
      ],
      "explain": "Interval of 7 semitones from G → Perfect 5th P5",
      "tags": [
        "Ear",
        "Interval",
        "Melodic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段和声音程，选择它的名称：",
    "options": [
      "A. 纯五度 P5",
      "B. 纯四度 P4",
      "C. 大三度 M3",
      "D. 小二度 m2"
    ],
    "answer": "A",
    "explain": "F 音为根音的 7 个半音距离 → 纯五度 P5",
    "difficulty": 2,
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "原创",
    "id": "00-008",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P5",
      "root": "F",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Perfect 5th P5",
        "B. Perfect 4th P4",
        "C. Major 3rd M3",
        "D. Minor 2nd m2"
      ],
      "explain": "Interval of 7 semitones from F → Perfect 5th P5",
      "tags": [
        "Ear",
        "Interval",
        "Harmonic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段旋律，选择它的名称：",
    "options": [
      "A. 纯八度 P8",
      "B. 纯五度 P5",
      "C. 大三度 M3",
      "D. 三全音 TT"
    ],
    "answer": "A",
    "explain": "A 音为根音的 12 个半音距离 → 纯八度 P8",
    "difficulty": 1,
    "tags": [
      "听音",
      "音程",
      "旋律"
    ],
    "source": "原创",
    "id": "00-009",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P8",
      "root": "A",
      "octave": 4,
      "mode": "melodic",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Perfect 8ve P8",
        "B. Perfect 5th P5",
        "C. Major 3rd M3",
        "D. Tritone TT"
      ],
      "explain": "Interval of 12 semitones from A → Perfect 8ve P8",
      "tags": [
        "Ear",
        "Interval",
        "Melodic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段和声音程，选择它的名称：",
    "options": [
      "A. 小二度 m2",
      "B. 大三度 M3",
      "C. 纯一度 P1",
      "D. 小三度 m3"
    ],
    "answer": "D",
    "explain": "C 音为根音的 3 个半音距离 → 小三度 m3",
    "difficulty": 2,
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "原创",
    "id": "00-010",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m3",
      "root": "C",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Minor 2nd m2",
        "B. Major 3rd M3",
        "C. Perfect unison P1",
        "D. Minor 3rd m3"
      ],
      "explain": "Interval of 3 semitones from C → Minor 3rd m3",
      "tags": [
        "Ear",
        "Interval",
        "Harmonic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段旋律，选择它的名称：",
    "options": [
      "A. 纯八度 P8",
      "B. 大三度 M3",
      "C. 纯五度 P5",
      "D. 大六度 M6"
    ],
    "answer": "B",
    "explain": "F 音为根音的 4 个半音距离 → 大三度 M3",
    "difficulty": 2,
    "tags": [
      "听音",
      "音程",
      "旋律"
    ],
    "source": "原创",
    "id": "00-011",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M3",
      "root": "F",
      "octave": 4,
      "mode": "melodic",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Perfect 8ve P8",
        "B. Major 3rd M3",
        "C. Perfect 5th P5",
        "D. Major 6th M6"
      ],
      "explain": "Interval of 4 semitones from F → Major 3rd M3",
      "tags": [
        "Ear",
        "Interval",
        "Melodic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段和声音程，选择它的名称：",
    "options": [
      "A. 大三度 M3",
      "B. 三全音 TT",
      "C. 纯一度 P1",
      "D. 纯五度 P5"
    ],
    "answer": "A",
    "explain": "D 音为根音的 4 个半音距离 → 大三度 M3",
    "difficulty": 2,
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "原创",
    "id": "00-012",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M3",
      "root": "D",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Major 3rd M3",
        "B. Tritone TT",
        "C. Perfect unison P1",
        "D. Perfect 5th P5"
      ],
      "explain": "Interval of 4 semitones from D → Major 3rd M3",
      "tags": [
        "Ear",
        "Interval",
        "Harmonic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段旋律，选择它的名称：",
    "options": [
      "A. 小二度 m2",
      "B. 纯五度 P5",
      "C. 大三度 M3",
      "D. 纯一度 P1"
    ],
    "answer": "B",
    "explain": "G 音为根音的 7 个半音距离 → 纯五度 P5",
    "difficulty": 2,
    "tags": [
      "听音",
      "音程",
      "旋律"
    ],
    "source": "原创",
    "id": "00-013",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P5",
      "root": "G",
      "octave": 4,
      "mode": "melodic",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Minor 2nd m2",
        "B. Perfect 5th P5",
        "C. Major 3rd M3",
        "D. Perfect unison P1"
      ],
      "explain": "Interval of 7 semitones from G → Perfect 5th P5",
      "tags": [
        "Ear",
        "Interval",
        "Melodic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段和声音程，选择它的名称：",
    "options": [
      "A. 纯一度 P1",
      "B. 大六度 M6",
      "C. 小六度 m6",
      "D. 大二度 M2"
    ],
    "answer": "D",
    "explain": "G 音为根音的 2 个半音距离 → 大二度 M2",
    "difficulty": 1,
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "原创",
    "id": "00-014",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M2",
      "root": "G",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Perfect unison P1",
        "B. Major 6th M6",
        "C. Minor 6th m6",
        "D. Major 2nd M2"
      ],
      "explain": "Interval of 2 semitones from G → Major 2nd M2",
      "tags": [
        "Ear",
        "Interval",
        "Harmonic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段旋律，选择它的名称：",
    "options": [
      "A. 大六度 M6",
      "B. 纯一度 P1",
      "C. 小六度 m6",
      "D. 大二度 M2"
    ],
    "answer": "B",
    "explain": "E 音为根音的 0 个半音距离 → 纯一度 P1",
    "difficulty": 1,
    "tags": [
      "听音",
      "音程",
      "旋律"
    ],
    "source": "原创",
    "id": "00-015",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P1",
      "root": "E",
      "octave": 4,
      "mode": "melodic",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Major 6th M6",
        "B. Perfect unison P1",
        "C. Minor 6th m6",
        "D. Major 2nd M2"
      ],
      "explain": "Interval of 0 semitones from E → Perfect unison P1",
      "tags": [
        "Ear",
        "Interval",
        "Melodic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段和声音程，选择它的名称：",
    "options": [
      "A. 纯四度 P4",
      "B. 纯八度 P8",
      "C. 小三度 m3",
      "D. 小七度 m7"
    ],
    "answer": "A",
    "explain": "G 音为根音的 5 个半音距离 → 纯四度 P4",
    "difficulty": 2,
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "原创",
    "id": "00-016",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P4",
      "root": "G",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Perfect 4th P4",
        "B. Perfect 8ve P8",
        "C. Minor 3rd m3",
        "D. Minor 7th m7"
      ],
      "explain": "Interval of 5 semitones from G → Perfect 4th P4",
      "tags": [
        "Ear",
        "Interval",
        "Harmonic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段旋律，选择它的名称：",
    "options": [
      "A. 三全音 TT",
      "B. 大三度 M3",
      "C. 纯五度 P5",
      "D. 纯一度 P1"
    ],
    "answer": "B",
    "explain": "C 音为根音的 4 个半音距离 → 大三度 M3",
    "difficulty": 2,
    "tags": [
      "听音",
      "音程",
      "旋律"
    ],
    "source": "原创",
    "id": "00-017",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M3",
      "root": "C",
      "octave": 4,
      "mode": "melodic",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Tritone TT",
        "B. Major 3rd M3",
        "C. Perfect 5th P5",
        "D. Perfect unison P1"
      ],
      "explain": "Interval of 4 semitones from C → Major 3rd M3",
      "tags": [
        "Ear",
        "Interval",
        "Melodic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段和声音程，选择它的名称：",
    "options": [
      "A. 纯四度 P4",
      "B. 小六度 m6",
      "C. 小三度 m3",
      "D. 纯五度 P5"
    ],
    "answer": "D",
    "explain": "E 音为根音的 7 个半音距离 → 纯五度 P5",
    "difficulty": 2,
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "原创",
    "id": "00-018",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P5",
      "root": "E",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Perfect 4th P4",
        "B. Minor 6th m6",
        "C. Minor 3rd m3",
        "D. Perfect 5th P5"
      ],
      "explain": "Interval of 7 semitones from E → Perfect 5th P5",
      "tags": [
        "Ear",
        "Interval",
        "Harmonic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段旋律，选择它的名称：",
    "options": [
      "A. 小二度 m2",
      "B. 大七度 M7",
      "C. 大三度 M3",
      "D. 小三度 m3"
    ],
    "answer": "A",
    "explain": "A 音为根音的 1 个半音距离 → 小二度 m2",
    "difficulty": 1,
    "tags": [
      "听音",
      "音程",
      "旋律"
    ],
    "source": "原创",
    "id": "00-019",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m2",
      "root": "A",
      "octave": 4,
      "mode": "melodic",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Minor 2nd m2",
        "B. Major 7th M7",
        "C. Major 3rd M3",
        "D. Minor 3rd m3"
      ],
      "explain": "Interval of 1 semitones from A → Minor 2nd m2",
      "tags": [
        "Ear",
        "Interval",
        "Melodic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段和声音程，选择它的名称：",
    "options": [
      "A. 大六度 M6",
      "B. 大三度 M3",
      "C. 小七度 m7",
      "D. 纯一度 P1"
    ],
    "answer": "B",
    "explain": "B 音为根音的 4 个半音距离 → 大三度 M3",
    "difficulty": 2,
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "原创",
    "id": "00-020",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M3",
      "root": "B",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Major 6th M6",
        "B. Major 3rd M3",
        "C. Minor 7th m7",
        "D. Perfect unison P1"
      ],
      "explain": "Interval of 4 semitones from B → Major 3rd M3",
      "tags": [
        "Ear",
        "Interval",
        "Harmonic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段旋律，选择它的名称：",
    "options": [
      "A. 三全音 TT",
      "B. 小二度 m2",
      "C. 纯四度 P4",
      "D. 小三度 m3"
    ],
    "answer": "D",
    "explain": "B 音为根音的 3 个半音距离 → 小三度 m3",
    "difficulty": 2,
    "tags": [
      "听音",
      "音程",
      "旋律"
    ],
    "source": "原创",
    "id": "00-021",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m3",
      "root": "B",
      "octave": 4,
      "mode": "melodic",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Tritone TT",
        "B. Minor 2nd m2",
        "C. Perfect 4th P4",
        "D. Minor 3rd m3"
      ],
      "explain": "Interval of 3 semitones from B → Minor 3rd m3",
      "tags": [
        "Ear",
        "Interval",
        "Melodic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段和声音程，选择它的名称：",
    "options": [
      "A. 纯四度 P4",
      "B. 小六度 m6",
      "C. 纯八度 P8",
      "D. 小三度 m3"
    ],
    "answer": "C",
    "explain": "G 音为根音的 12 个半音距离 → 纯八度 P8",
    "difficulty": 1,
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "原创",
    "id": "00-022",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P8",
      "root": "G",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Perfect 4th P4",
        "B. Minor 6th m6",
        "C. Perfect 8ve P8",
        "D. Minor 3rd m3"
      ],
      "explain": "Interval of 12 semitones from G → Perfect 8ve P8",
      "tags": [
        "Ear",
        "Interval",
        "Harmonic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段旋律，选择它的名称：",
    "options": [
      "A. 纯四度 P4",
      "B. 三全音 TT",
      "C. 大二度 M2",
      "D. 纯八度 P8"
    ],
    "answer": "C",
    "explain": "B 音为根音的 2 个半音距离 → 大二度 M2",
    "difficulty": 1,
    "tags": [
      "听音",
      "音程",
      "旋律"
    ],
    "source": "原创",
    "id": "00-023",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M2",
      "root": "B",
      "octave": 4,
      "mode": "melodic",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Perfect 4th P4",
        "B. Tritone TT",
        "C. Major 2nd M2",
        "D. Perfect 8ve P8"
      ],
      "explain": "Interval of 2 semitones from B → Major 2nd M2",
      "tags": [
        "Ear",
        "Interval",
        "Melodic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段和声音程，选择它的名称：",
    "options": [
      "A. 小二度 m2",
      "B. 小六度 m6",
      "C. 大六度 M6",
      "D. 纯八度 P8"
    ],
    "answer": "A",
    "explain": "E 音为根音的 1 个半音距离 → 小二度 m2",
    "difficulty": 1,
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "原创",
    "id": "00-024",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m2",
      "root": "E",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Minor 2nd m2",
        "B. Minor 6th m6",
        "C. Major 6th M6",
        "D. Perfect 8ve P8"
      ],
      "explain": "Interval of 1 semitones from E → Minor 2nd m2",
      "tags": [
        "Ear",
        "Interval",
        "Harmonic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段旋律，选择它的名称：",
    "options": [
      "A. 大六度 M6",
      "B. 小三度 m3",
      "C. 纯八度 P8",
      "D. 纯四度 P4"
    ],
    "answer": "B",
    "explain": "F 音为根音的 3 个半音距离 → 小三度 m3",
    "difficulty": 2,
    "tags": [
      "听音",
      "音程",
      "旋律"
    ],
    "source": "原创",
    "id": "00-025",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m3",
      "root": "F",
      "octave": 4,
      "mode": "melodic",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Major 6th M6",
        "B. Minor 3rd m3",
        "C. Perfect 8ve P8",
        "D. Perfect 4th P4"
      ],
      "explain": "Interval of 3 semitones from F → Minor 3rd m3",
      "tags": [
        "Ear",
        "Interval",
        "Melodic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段和声音程，选择它的名称：",
    "options": [
      "A. 小六度 m6",
      "B. 大三度 M3",
      "C. 大二度 M2",
      "D. 纯四度 P4"
    ],
    "answer": "D",
    "explain": "E 音为根音的 5 个半音距离 → 纯四度 P4",
    "difficulty": 2,
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "原创",
    "id": "00-026",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P4",
      "root": "E",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Minor 6th m6",
        "B. Major 3rd M3",
        "C. Major 2nd M2",
        "D. Perfect 4th P4"
      ],
      "explain": "Interval of 5 semitones from E → Perfect 4th P4",
      "tags": [
        "Ear",
        "Interval",
        "Harmonic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段旋律，选择它的名称：",
    "options": [
      "A. 纯四度 P4",
      "B. 三全音 TT",
      "C. 大六度 M6",
      "D. 小六度 m6"
    ],
    "answer": "A",
    "explain": "G 音为根音的 5 个半音距离 → 纯四度 P4",
    "difficulty": 2,
    "tags": [
      "听音",
      "音程",
      "旋律"
    ],
    "source": "原创",
    "id": "00-027",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P4",
      "root": "G",
      "octave": 4,
      "mode": "melodic",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Perfect 4th P4",
        "B. Tritone TT",
        "C. Major 6th M6",
        "D. Minor 6th m6"
      ],
      "explain": "Interval of 5 semitones from G → Perfect 4th P4",
      "tags": [
        "Ear",
        "Interval",
        "Melodic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段和声音程，选择它的名称：",
    "options": [
      "A. 纯一度 P1",
      "B. 三全音 TT",
      "C. 纯五度 P5",
      "D. 大三度 M3"
    ],
    "answer": "D",
    "explain": "E 音为根音的 4 个半音距离 → 大三度 M3",
    "difficulty": 2,
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "原创",
    "id": "00-028",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M3",
      "root": "E",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Perfect unison P1",
        "B. Tritone TT",
        "C. Perfect 5th P5",
        "D. Major 3rd M3"
      ],
      "explain": "Interval of 4 semitones from E → Major 3rd M3",
      "tags": [
        "Ear",
        "Interval",
        "Harmonic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段旋律，选择它的名称：",
    "options": [
      "A. 纯八度 P8",
      "B. 三全音 TT",
      "C. 大二度 M2",
      "D. 纯一度 P1"
    ],
    "answer": "D",
    "explain": "C 音为根音的 0 个半音距离 → 纯一度 P1",
    "difficulty": 1,
    "tags": [
      "听音",
      "音程",
      "旋律"
    ],
    "source": "原创",
    "id": "00-029",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P1",
      "root": "C",
      "octave": 4,
      "mode": "melodic",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Perfect 8ve P8",
        "B. Tritone TT",
        "C. Major 2nd M2",
        "D. Perfect unison P1"
      ],
      "explain": "Interval of 0 semitones from C → Perfect unison P1",
      "tags": [
        "Ear",
        "Interval",
        "Melodic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段和声音程，选择它的名称：",
    "options": [
      "A. 大三度 M3",
      "B. 三全音 TT",
      "C. 大七度 M7",
      "D. 纯八度 P8"
    ],
    "answer": "D",
    "explain": "E 音为根音的 12 个半音距离 → 纯八度 P8",
    "difficulty": 1,
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "原创",
    "id": "00-030",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P8",
      "root": "E",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Major 3rd M3",
        "B. Tritone TT",
        "C. Major 7th M7",
        "D. Perfect 8ve P8"
      ],
      "explain": "Interval of 12 semitones from E → Perfect 8ve P8",
      "tags": [
        "Ear",
        "Interval",
        "Harmonic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段旋律，选择它的名称：",
    "options": [
      "A. 纯五度 P5",
      "B. 大二度 M2",
      "C. 纯八度 P8",
      "D. 小六度 m6"
    ],
    "answer": "A",
    "explain": "A 音为根音的 7 个半音距离 → 纯五度 P5",
    "difficulty": 2,
    "tags": [
      "听音",
      "音程",
      "旋律"
    ],
    "source": "原创",
    "id": "00-031",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P5",
      "root": "A",
      "octave": 4,
      "mode": "melodic",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Perfect 5th P5",
        "B. Major 2nd M2",
        "C. Perfect 8ve P8",
        "D. Minor 6th m6"
      ],
      "explain": "Interval of 7 semitones from A → Perfect 5th P5",
      "tags": [
        "Ear",
        "Interval",
        "Melodic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段和声音程，选择它的名称：",
    "options": [
      "A. 大二度 M2",
      "B. 纯一度 P1",
      "C. 大三度 M3",
      "D. 纯五度 P5"
    ],
    "answer": "B",
    "explain": "C 音为根音的 0 个半音距离 → 纯一度 P1",
    "difficulty": 1,
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "原创",
    "id": "00-032",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P1",
      "root": "C",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Major 2nd M2",
        "B. Perfect unison P1",
        "C. Major 3rd M3",
        "D. Perfect 5th P5"
      ],
      "explain": "Interval of 0 semitones from C → Perfect unison P1",
      "tags": [
        "Ear",
        "Interval",
        "Harmonic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段旋律，选择它的名称：",
    "options": [
      "A. 纯一度 P1",
      "B. 纯五度 P5",
      "C. 纯八度 P8",
      "D. 小七度 m7"
    ],
    "answer": "C",
    "explain": "B 音为根音的 12 个半音距离 → 纯八度 P8",
    "difficulty": 1,
    "tags": [
      "听音",
      "音程",
      "旋律"
    ],
    "source": "原创",
    "id": "00-033",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P8",
      "root": "B",
      "octave": 4,
      "mode": "melodic",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Perfect unison P1",
        "B. Perfect 5th P5",
        "C. Perfect 8ve P8",
        "D. Minor 7th m7"
      ],
      "explain": "Interval of 12 semitones from B → Perfect 8ve P8",
      "tags": [
        "Ear",
        "Interval",
        "Melodic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段和声音程，选择它的名称：",
    "options": [
      "A. 大七度 M7",
      "B. 纯四度 P4",
      "C. 小三度 m3",
      "D. 大六度 M6"
    ],
    "answer": "B",
    "explain": "B 音为根音的 5 个半音距离 → 纯四度 P4",
    "difficulty": 2,
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "原创",
    "id": "00-034",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P4",
      "root": "B",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Major 7th M7",
        "B. Perfect 4th P4",
        "C. Minor 3rd m3",
        "D. Major 6th M6"
      ],
      "explain": "Interval of 5 semitones from B → Perfect 4th P4",
      "tags": [
        "Ear",
        "Interval",
        "Harmonic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段旋律，选择它的名称：",
    "options": [
      "A. 纯一度 P1",
      "B. 纯五度 P5",
      "C. 小二度 m2",
      "D. 大三度 M3"
    ],
    "answer": "D",
    "explain": "A 音为根音的 4 个半音距离 → 大三度 M3",
    "difficulty": 2,
    "tags": [
      "听音",
      "音程",
      "旋律"
    ],
    "source": "原创",
    "id": "00-035",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M3",
      "root": "A",
      "octave": 4,
      "mode": "melodic",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Perfect unison P1",
        "B. Perfect 5th P5",
        "C. Minor 2nd m2",
        "D. Major 3rd M3"
      ],
      "explain": "Interval of 4 semitones from A → Major 3rd M3",
      "tags": [
        "Ear",
        "Interval",
        "Melodic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段和声音程，选择它的名称：",
    "options": [
      "A. 三全音 TT",
      "B. 小六度 m6",
      "C. 纯八度 P8",
      "D. 大三度 M3"
    ],
    "answer": "C",
    "explain": "G 音为根音的 12 个半音距离 → 纯八度 P8",
    "difficulty": 1,
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "原创",
    "id": "00-036",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P8",
      "root": "G",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Tritone TT",
        "B. Minor 6th m6",
        "C. Perfect 8ve P8",
        "D. Major 3rd M3"
      ],
      "explain": "Interval of 12 semitones from G → Perfect 8ve P8",
      "tags": [
        "Ear",
        "Interval",
        "Harmonic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段旋律，选择它的名称：",
    "options": [
      "A. 小二度 m2",
      "B. 纯一度 P1",
      "C. 纯八度 P8",
      "D. 小三度 m3"
    ],
    "answer": "A",
    "explain": "A 音为根音的 1 个半音距离 → 小二度 m2",
    "difficulty": 1,
    "tags": [
      "听音",
      "音程",
      "旋律"
    ],
    "source": "原创",
    "id": "00-037",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m2",
      "root": "A",
      "octave": 4,
      "mode": "melodic",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Minor 2nd m2",
        "B. Perfect unison P1",
        "C. Perfect 8ve P8",
        "D. Minor 3rd m3"
      ],
      "explain": "Interval of 1 semitones from A → Minor 2nd m2",
      "tags": [
        "Ear",
        "Interval",
        "Melodic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段和声音程，选择它的名称：",
    "options": [
      "A. 纯八度 P8",
      "B. 大二度 M2",
      "C. 纯五度 P5",
      "D. 三全音 TT"
    ],
    "answer": "C",
    "explain": "E 音为根音的 7 个半音距离 → 纯五度 P5",
    "difficulty": 2,
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "原创",
    "id": "00-038",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P5",
      "root": "E",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Perfect 8ve P8",
        "B. Major 2nd M2",
        "C. Perfect 5th P5",
        "D. Tritone TT"
      ],
      "explain": "Interval of 7 semitones from E → Perfect 5th P5",
      "tags": [
        "Ear",
        "Interval",
        "Harmonic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段旋律，选择它的名称：",
    "options": [
      "A. 小三度 m3",
      "B. 大七度 M7",
      "C. 小七度 m7",
      "D. 纯四度 P4"
    ],
    "answer": "A",
    "explain": "C 音为根音的 3 个半音距离 → 小三度 m3",
    "difficulty": 2,
    "tags": [
      "听音",
      "音程",
      "旋律"
    ],
    "source": "原创",
    "id": "00-039",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m3",
      "root": "C",
      "octave": 4,
      "mode": "melodic",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Minor 3rd m3",
        "B. Major 7th M7",
        "C. Minor 7th m7",
        "D. Perfect 4th P4"
      ],
      "explain": "Interval of 3 semitones from C → Minor 3rd m3",
      "tags": [
        "Ear",
        "Interval",
        "Melodic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段和声音程，选择它的名称：",
    "options": [
      "A. 纯四度 P4",
      "B. 小三度 m3",
      "C. 大二度 M2",
      "D. 纯五度 P5"
    ],
    "answer": "C",
    "explain": "B 音为根音的 2 个半音距离 → 大二度 M2",
    "difficulty": 1,
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "原创",
    "id": "00-040",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M2",
      "root": "B",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Perfect 4th P4",
        "B. Minor 3rd m3",
        "C. Major 2nd M2",
        "D. Perfect 5th P5"
      ],
      "explain": "Interval of 2 semitones from B → Major 2nd M2",
      "tags": [
        "Ear",
        "Interval",
        "Harmonic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段旋律，选择它的名称：",
    "options": [
      "A. 纯四度 P4",
      "B. 纯一度 P1",
      "C. 小六度 m6",
      "D. 大三度 M3"
    ],
    "answer": "C",
    "explain": "G 音为根音的 8 个半音距离 → 小六度 m6",
    "difficulty": 2,
    "tags": [
      "听音",
      "音程",
      "旋律"
    ],
    "source": "原创",
    "id": "00-041",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m6",
      "root": "G",
      "octave": 4,
      "mode": "melodic",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Perfect 4th P4",
        "B. Perfect unison P1",
        "C. Minor 6th m6",
        "D. Major 3rd M3"
      ],
      "explain": "Interval of 8 semitones from G → Minor 6th m6",
      "tags": [
        "Ear",
        "Interval",
        "Melodic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段和声音程，选择它的名称：",
    "options": [
      "A. 纯五度 P5",
      "B. 小三度 m3",
      "C. 大二度 M2",
      "D. 三全音 TT"
    ],
    "answer": "D",
    "explain": "E 音为根音的 6 个半音距离 → 三全音 TT",
    "difficulty": 3,
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "原创",
    "id": "00-042",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "TT",
      "root": "E",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Perfect 5th P5",
        "B. Minor 3rd m3",
        "C. Major 2nd M2",
        "D. Tritone TT"
      ],
      "explain": "Interval of 6 semitones from E → Tritone TT",
      "tags": [
        "Ear",
        "Interval",
        "Harmonic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段旋律，选择它的名称：",
    "options": [
      "A. 小七度 m7",
      "B. 纯八度 P8",
      "C. 大二度 M2",
      "D. 大七度 M7"
    ],
    "answer": "D",
    "explain": "F# 音为根音的 11 个半音距离 → 大七度 M7",
    "difficulty": 1,
    "tags": [
      "听音",
      "音程",
      "旋律"
    ],
    "source": "原创",
    "id": "00-043",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M7",
      "root": "F#",
      "octave": 4,
      "mode": "melodic",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Minor 7th m7",
        "B. Perfect 8ve P8",
        "C. Major 2nd M2",
        "D. Major 7th M7"
      ],
      "explain": "Interval of 11 semitones from F# → Major 7th M7",
      "tags": [
        "Ear",
        "Interval",
        "Melodic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段和声音程，选择它的名称：",
    "options": [
      "A. 小二度 m2",
      "B. 纯五度 P5",
      "C. 小六度 m6",
      "D. 纯四度 P4"
    ],
    "answer": "C",
    "explain": "D 音为根音的 8 个半音距离 → 小六度 m6",
    "difficulty": 2,
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "原创",
    "id": "00-044",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m6",
      "root": "D",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Minor 2nd m2",
        "B. Perfect 5th P5",
        "C. Minor 6th m6",
        "D. Perfect 4th P4"
      ],
      "explain": "Interval of 8 semitones from D → Minor 6th m6",
      "tags": [
        "Ear",
        "Interval",
        "Harmonic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段旋律，选择它的名称：",
    "options": [
      "A. 小七度 m7",
      "B. 大七度 M7",
      "C. 小三度 m3",
      "D. 纯四度 P4"
    ],
    "answer": "A",
    "explain": "F 音为根音的 10 个半音距离 → 小七度 m7",
    "difficulty": 1,
    "tags": [
      "听音",
      "音程",
      "旋律"
    ],
    "source": "原创",
    "id": "00-045",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m7",
      "root": "F",
      "octave": 4,
      "mode": "melodic",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Minor 7th m7",
        "B. Major 7th M7",
        "C. Minor 3rd m3",
        "D. Perfect 4th P4"
      ],
      "explain": "Interval of 10 semitones from F → Minor 7th m7",
      "tags": [
        "Ear",
        "Interval",
        "Melodic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段和声音程，选择它的名称：",
    "options": [
      "A. 纯五度 P5",
      "B. 大七度 M7",
      "C. 小六度 m6",
      "D. 三全音 TT"
    ],
    "answer": "D",
    "explain": "C# 音为根音的 6 个半音距离 → 三全音 TT",
    "difficulty": 3,
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "原创",
    "id": "00-046",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "TT",
      "root": "C#",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Perfect 5th P5",
        "B. Major 7th M7",
        "C. Minor 6th m6",
        "D. Tritone TT"
      ],
      "explain": "Interval of 6 semitones from C# → Tritone TT",
      "tags": [
        "Ear",
        "Interval",
        "Harmonic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段旋律，选择它的名称：",
    "options": [
      "A. 大三度 M3",
      "B. 三全音 TT",
      "C. 纯八度 P8",
      "D. 小七度 m7"
    ],
    "answer": "D",
    "explain": "G 音为根音的 10 个半音距离 → 小七度 m7",
    "difficulty": 1,
    "tags": [
      "听音",
      "音程",
      "旋律"
    ],
    "source": "原创",
    "id": "00-047",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m7",
      "root": "G",
      "octave": 4,
      "mode": "melodic",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Major 3rd M3",
        "B. Tritone TT",
        "C. Perfect 8ve P8",
        "D. Minor 7th m7"
      ],
      "explain": "Interval of 10 semitones from G → Minor 7th m7",
      "tags": [
        "Ear",
        "Interval",
        "Melodic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段和声音程，选择它的名称：",
    "options": [
      "A. 三全音 TT",
      "B. 大六度 M6",
      "C. 小二度 m2",
      "D. 小六度 m6"
    ],
    "answer": "D",
    "explain": "D# 音为根音的 8 个半音距离 → 小六度 m6",
    "difficulty": 2,
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "原创",
    "id": "00-048",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m6",
      "root": "D#",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Tritone TT",
        "B. Major 6th M6",
        "C. Minor 2nd m2",
        "D. Minor 6th m6"
      ],
      "explain": "Interval of 8 semitones from D# → Minor 6th m6",
      "tags": [
        "Ear",
        "Interval",
        "Harmonic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段旋律，选择它的名称：",
    "options": [
      "A. 小三度 m3",
      "B. 小七度 m7",
      "C. 大六度 M6",
      "D. 纯一度 P1"
    ],
    "answer": "B",
    "explain": "G# 音为根音的 10 个半音距离 → 小七度 m7",
    "difficulty": 1,
    "tags": [
      "听音",
      "音程",
      "旋律"
    ],
    "source": "原创",
    "id": "00-049",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m7",
      "root": "G#",
      "octave": 4,
      "mode": "melodic",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Minor 3rd m3",
        "B. Minor 7th m7",
        "C. Major 6th M6",
        "D. Perfect unison P1"
      ],
      "explain": "Interval of 10 semitones from G# → Minor 7th m7",
      "tags": [
        "Ear",
        "Interval",
        "Melodic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段和声音程，选择它的名称：",
    "options": [
      "A. 三全音 TT",
      "B. 纯一度 P1",
      "C. 小七度 m7",
      "D. 小三度 m3"
    ],
    "answer": "C",
    "explain": "G 音为根音的 10 个半音距离 → 小七度 m7",
    "difficulty": 1,
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "原创",
    "id": "00-050",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m7",
      "root": "G",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Tritone TT",
        "B. Perfect unison P1",
        "C. Minor 7th m7",
        "D. Minor 3rd m3"
      ],
      "explain": "Interval of 10 semitones from G → Minor 7th m7",
      "tags": [
        "Ear",
        "Interval",
        "Harmonic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段旋律，选择它的名称：",
    "options": [
      "A. 纯一度 P1",
      "B. 小二度 m2",
      "C. 纯五度 P5",
      "D. 三全音 TT"
    ],
    "answer": "D",
    "explain": "B 音为根音的 6 个半音距离 → 三全音 TT",
    "difficulty": 3,
    "tags": [
      "听音",
      "音程",
      "旋律"
    ],
    "source": "原创",
    "id": "00-051",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "TT",
      "root": "B",
      "octave": 4,
      "mode": "melodic",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Perfect unison P1",
        "B. Minor 2nd m2",
        "C. Perfect 5th P5",
        "D. Tritone TT"
      ],
      "explain": "Interval of 6 semitones from B → Tritone TT",
      "tags": [
        "Ear",
        "Interval",
        "Melodic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段和声音程，选择它的名称：",
    "options": [
      "A. 纯一度 P1",
      "B. 小三度 m3",
      "C. 大二度 M2",
      "D. 大六度 M6"
    ],
    "answer": "D",
    "explain": "G# 音为根音的 9 个半音距离 → 大六度 M6",
    "difficulty": 2,
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "原创",
    "id": "00-052",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M6",
      "root": "G#",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Perfect unison P1",
        "B. Minor 3rd m3",
        "C. Major 2nd M2",
        "D. Major 6th M6"
      ],
      "explain": "Interval of 9 semitones from G# → Major 6th M6",
      "tags": [
        "Ear",
        "Interval",
        "Harmonic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段旋律，选择它的名称：",
    "options": [
      "A. 小六度 m6",
      "B. 小七度 m7",
      "C. 纯八度 P8",
      "D. 小三度 m3"
    ],
    "answer": "A",
    "explain": "A 音为根音的 8 个半音距离 → 小六度 m6",
    "difficulty": 2,
    "tags": [
      "听音",
      "音程",
      "旋律"
    ],
    "source": "原创",
    "id": "00-053",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m6",
      "root": "A",
      "octave": 4,
      "mode": "melodic",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Minor 6th m6",
        "B. Minor 7th m7",
        "C. Perfect 8ve P8",
        "D. Minor 3rd m3"
      ],
      "explain": "Interval of 8 semitones from A → Minor 6th m6",
      "tags": [
        "Ear",
        "Interval",
        "Melodic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段和声音程，选择它的名称：",
    "options": [
      "A. 大二度 M2",
      "B. 小二度 m2",
      "C. 纯八度 P8",
      "D. 小七度 m7"
    ],
    "answer": "D",
    "explain": "F 音为根音的 10 个半音距离 → 小七度 m7",
    "difficulty": 1,
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "原创",
    "id": "00-054",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m7",
      "root": "F",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Major 2nd M2",
        "B. Minor 2nd m2",
        "C. Perfect 8ve P8",
        "D. Minor 7th m7"
      ],
      "explain": "Interval of 10 semitones from F → Minor 7th m7",
      "tags": [
        "Ear",
        "Interval",
        "Harmonic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段旋律，选择它的名称：",
    "options": [
      "A. 小七度 m7",
      "B. 大六度 M6",
      "C. 大七度 M7",
      "D. 纯五度 P5"
    ],
    "answer": "A",
    "explain": "F 音为根音的 10 个半音距离 → 小七度 m7",
    "difficulty": 1,
    "tags": [
      "听音",
      "音程",
      "旋律"
    ],
    "source": "原创",
    "id": "00-055",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m7",
      "root": "F",
      "octave": 4,
      "mode": "melodic",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Minor 7th m7",
        "B. Major 6th M6",
        "C. Major 7th M7",
        "D. Perfect 5th P5"
      ],
      "explain": "Interval of 10 semitones from F → Minor 7th m7",
      "tags": [
        "Ear",
        "Interval",
        "Melodic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段和声音程，选择它的名称：",
    "options": [
      "A. 大七度 M7",
      "B. 小七度 m7",
      "C. 纯五度 P5",
      "D. 纯八度 P8"
    ],
    "answer": "A",
    "explain": "A# 音为根音的 11 个半音距离 → 大七度 M7",
    "difficulty": 1,
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "原创",
    "id": "00-056",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M7",
      "root": "A#",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Major 7th M7",
        "B. Minor 7th m7",
        "C. Perfect 5th P5",
        "D. Perfect 8ve P8"
      ],
      "explain": "Interval of 11 semitones from A# → Major 7th M7",
      "tags": [
        "Ear",
        "Interval",
        "Harmonic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段旋律，选择它的名称：",
    "options": [
      "A. 小七度 m7",
      "B. 纯八度 P8",
      "C. 小六度 m6",
      "D. 三全音 TT"
    ],
    "answer": "D",
    "explain": "D# 音为根音的 6 个半音距离 → 三全音 TT",
    "difficulty": 3,
    "tags": [
      "听音",
      "音程",
      "旋律"
    ],
    "source": "原创",
    "id": "00-057",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "TT",
      "root": "D#",
      "octave": 4,
      "mode": "melodic",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Minor 7th m7",
        "B. Perfect 8ve P8",
        "C. Minor 6th m6",
        "D. Tritone TT"
      ],
      "explain": "Interval of 6 semitones from D# → Tritone TT",
      "tags": [
        "Ear",
        "Interval",
        "Melodic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段和声音程，选择它的名称：",
    "options": [
      "A. 纯四度 P4",
      "B. 小七度 m7",
      "C. 小六度 m6",
      "D. 纯八度 P8"
    ],
    "answer": "C",
    "explain": "F 音为根音的 8 个半音距离 → 小六度 m6",
    "difficulty": 2,
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "原创",
    "id": "00-058",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m6",
      "root": "F",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Perfect 4th P4",
        "B. Minor 7th m7",
        "C. Minor 6th m6",
        "D. Perfect 8ve P8"
      ],
      "explain": "Interval of 8 semitones from F → Minor 6th m6",
      "tags": [
        "Ear",
        "Interval",
        "Harmonic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段旋律，选择它的名称：",
    "options": [
      "A. 三全音 TT",
      "B. 小六度 m6",
      "C. 大二度 M2",
      "D. 大七度 M7"
    ],
    "answer": "B",
    "explain": "C 音为根音的 8 个半音距离 → 小六度 m6",
    "difficulty": 2,
    "tags": [
      "听音",
      "音程",
      "旋律"
    ],
    "source": "原创",
    "id": "00-059",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m6",
      "root": "C",
      "octave": 4,
      "mode": "melodic",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Tritone TT",
        "B. Minor 6th m6",
        "C. Major 2nd M2",
        "D. Major 7th M7"
      ],
      "explain": "Interval of 8 semitones from C → Minor 6th m6",
      "tags": [
        "Ear",
        "Interval",
        "Melodic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "stem": "听音训练：播放一段和声音程，选择它的名称：",
    "options": [
      "A. 小七度 m7",
      "B. 小三度 m3",
      "C. 纯一度 P1",
      "D. 大七度 M7"
    ],
    "answer": "D",
    "explain": "F 音为根音的 11 个半音距离 → 大七度 M7",
    "difficulty": 1,
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "原创",
    "id": "00-060",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M7",
      "root": "F",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "en": {
      "stem": "Ear training: Listen to the played interval and select its name:",
      "options": [
        "A. Minor 7th m7",
        "B. Minor 3rd m3",
        "C. Perfect unison P1",
        "D. Major 7th M7"
      ],
      "explain": "Interval of 11 semitones from F → Major 7th M7",
      "tags": [
        "Ear",
        "Interval",
        "Harmonic"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "stem": "听音训练：播放一个和弦，选择它的名称：",
    "options": [
      "A. A 减三和弦",
      "B. A 增三和弦",
      "C. A 属七和弦",
      "D. A 增七和弦"
    ],
    "answer": "A",
    "explain": "A:dim 的根音 A + 三音 + 五音 → A 减三和弦",
    "difficulty": 1,
    "tags": [
      "听音",
      "和弦"
    ],
    "source": "原创",
    "id": "00-061",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "A:dim",
      "mode": "block",
      "duration": 1.8
    },
    "en": {
      "stem": "Ear training: Listen to the played chord and select its name:",
      "options": [
        "A. A dim",
        "B. A aug",
        "C. A dom7",
        "D. A aug7"
      ],
      "explain": "Chord A:dim (root A) → A diminished triad",
      "tags": [
        "Ear",
        "Chord"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "stem": "听音训练：播放一个和弦，选择它的名称：",
    "options": [
      "A. C 增七和弦",
      "B. C 大七和弦",
      "C. C 小三和弦",
      "D. C 增三和弦"
    ],
    "answer": "D",
    "explain": "C:aug 的根音 C + 三音 + 五音 → C 增三和弦",
    "difficulty": 1,
    "tags": [
      "听音",
      "和弦"
    ],
    "source": "原创",
    "id": "00-062",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "C:aug",
      "mode": "block",
      "duration": 1.8
    },
    "en": {
      "stem": "Ear training: Listen to the played chord and select its name:",
      "options": [
        "A. C aug7",
        "B. C maj7",
        "C. C minor",
        "D. C aug"
      ],
      "explain": "Chord C:aug (root C) → C augmented triad",
      "tags": [
        "Ear",
        "Chord"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "stem": "听音训练：播放一个和弦，选择它的名称：",
    "options": [
      "A. D 大三和弦",
      "B. D 减三和弦",
      "C. D 小七和弦",
      "D. D 增三和弦"
    ],
    "answer": "D",
    "explain": "D:aug 的根音 D + 三音 + 五音 → D 增三和弦",
    "difficulty": 1,
    "tags": [
      "听音",
      "和弦"
    ],
    "source": "原创",
    "id": "00-063",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "D:aug",
      "mode": "block",
      "duration": 1.8
    },
    "en": {
      "stem": "Ear training: Listen to the played chord and select its name:",
      "options": [
        "A. D major",
        "B. D dim",
        "C. D min7",
        "D. D aug"
      ],
      "explain": "Chord D:aug (root D) → D augmented triad",
      "tags": [
        "Ear",
        "Chord"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "stem": "听音训练：播放一个和弦，选择它的名称：",
    "options": [
      "A. A 大三和弦",
      "B. A 小七和弦",
      "C. A 减七和弦",
      "D. A 大七和弦"
    ],
    "answer": "A",
    "explain": "A:maj 的根音 A + 三音 + 五音 → A 大三和弦",
    "difficulty": 1,
    "tags": [
      "听音",
      "和弦"
    ],
    "source": "原创",
    "id": "00-064",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "A:maj",
      "mode": "block",
      "duration": 1.8
    },
    "en": {
      "stem": "Ear training: Listen to the played chord and select its name:",
      "options": [
        "A. A major",
        "B. A min7",
        "C. A dim7",
        "D. A maj7"
      ],
      "explain": "Chord A:maj (root A) → A major triad",
      "tags": [
        "Ear",
        "Chord"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "stem": "听音训练：播放一个和弦，选择它的名称：",
    "options": [
      "A. G 增七和弦",
      "B. G 大七和弦",
      "C. G 小三和弦",
      "D. G 半减七和弦"
    ],
    "answer": "C",
    "explain": "G:min 的根音 G + 三音 + 五音 → G 小三和弦",
    "difficulty": 1,
    "tags": [
      "听音",
      "和弦"
    ],
    "source": "原创",
    "id": "00-065",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "G:min",
      "mode": "block",
      "duration": 1.8
    },
    "en": {
      "stem": "Ear training: Listen to the played chord and select its name:",
      "options": [
        "A. G aug7",
        "B. G maj7",
        "C. G minor",
        "D. G half-dim7"
      ],
      "explain": "Chord G:min (root G) → G minor triad",
      "tags": [
        "Ear",
        "Chord"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "stem": "听音训练：播放一个和弦，选择它的名称：",
    "options": [
      "A. A 小三和弦",
      "B. A 增三和弦",
      "C. A 小七和弦",
      "D. A 大七和弦"
    ],
    "answer": "A",
    "explain": "A:min 的根音 A + 三音 + 五音 → A 小三和弦",
    "difficulty": 1,
    "tags": [
      "听音",
      "和弦"
    ],
    "source": "原创",
    "id": "00-066",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "A:min",
      "mode": "block",
      "duration": 1.8
    },
    "en": {
      "stem": "Ear training: Listen to the played chord and select its name:",
      "options": [
        "A. A minor",
        "B. A aug",
        "C. A min7",
        "D. A maj7"
      ],
      "explain": "Chord A:min (root A) → A minor triad",
      "tags": [
        "Ear",
        "Chord"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "stem": "听音训练：播放一个和弦，选择它的名称：",
    "options": [
      "A. E 减七和弦",
      "B. E 小三和弦",
      "C. E 增七和弦",
      "D. E 小七和弦"
    ],
    "answer": "B",
    "explain": "E:min 的根音 E + 三音 + 五音 → E 小三和弦",
    "difficulty": 1,
    "tags": [
      "听音",
      "和弦"
    ],
    "source": "原创",
    "id": "00-067",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "E:min",
      "mode": "block",
      "duration": 1.8
    },
    "en": {
      "stem": "Ear training: Listen to the played chord and select its name:",
      "options": [
        "A. E dim7",
        "B. E minor",
        "C. E aug7",
        "D. E min7"
      ],
      "explain": "Chord E:min (root E) → E minor triad",
      "tags": [
        "Ear",
        "Chord"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "stem": "听音训练：播放一个和弦，选择它的名称：",
    "options": [
      "A. E 小七和弦",
      "B. E 增七和弦",
      "C. E 大七和弦",
      "D. E 增三和弦"
    ],
    "answer": "D",
    "explain": "E:aug 的根音 E + 三音 + 五音 → E 增三和弦",
    "difficulty": 1,
    "tags": [
      "听音",
      "和弦"
    ],
    "source": "原创",
    "id": "00-068",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "E:aug",
      "mode": "block",
      "duration": 1.8
    },
    "en": {
      "stem": "Ear training: Listen to the played chord and select its name:",
      "options": [
        "A. E min7",
        "B. E aug7",
        "C. E maj7",
        "D. E aug"
      ],
      "explain": "Chord E:aug (root E) → E augmented triad",
      "tags": [
        "Ear",
        "Chord"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "stem": "听音训练：播放一个和弦，选择它的名称：",
    "options": [
      "A. B 大三和弦",
      "B. B 减三和弦",
      "C. B 属七和弦",
      "D. B 小七和弦"
    ],
    "answer": "A",
    "explain": "B:maj 的根音 B + 三音 + 五音 → B 大三和弦",
    "difficulty": 1,
    "tags": [
      "听音",
      "和弦"
    ],
    "source": "原创",
    "id": "00-069",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "B:maj",
      "mode": "block",
      "duration": 1.8
    },
    "en": {
      "stem": "Ear training: Listen to the played chord and select its name:",
      "options": [
        "A. B major",
        "B. B dim",
        "C. B dom7",
        "D. B min7"
      ],
      "explain": "Chord B:maj (root B) → B major triad",
      "tags": [
        "Ear",
        "Chord"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "stem": "听音训练：播放一个和弦，选择它的名称：",
    "options": [
      "A. E 增三和弦",
      "B. E 小三和弦",
      "C. E 增七和弦",
      "D. E 大三和弦"
    ],
    "answer": "A",
    "explain": "E:aug 的根音 E + 三音 + 五音 → E 增三和弦",
    "difficulty": 1,
    "tags": [
      "听音",
      "和弦"
    ],
    "source": "原创",
    "id": "00-070",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "E:aug",
      "mode": "block",
      "duration": 1.8
    },
    "en": {
      "stem": "Ear training: Listen to the played chord and select its name:",
      "options": [
        "A. E aug",
        "B. E minor",
        "C. E aug7",
        "D. E major"
      ],
      "explain": "Chord E:aug (root E) → E augmented triad",
      "tags": [
        "Ear",
        "Chord"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "stem": "听音训练：播放一个和弦，选择它的名称：",
    "options": [
      "A. E 增三和弦",
      "B. E 增七和弦",
      "C. E 属七和弦",
      "D. E 减七和弦"
    ],
    "answer": "A",
    "explain": "E:aug 的根音 E + 三音 + 五音 → E 增三和弦",
    "difficulty": 1,
    "tags": [
      "听音",
      "和弦"
    ],
    "source": "原创",
    "id": "00-071",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "E:aug",
      "mode": "block",
      "duration": 1.8
    },
    "en": {
      "stem": "Ear training: Listen to the played chord and select its name:",
      "options": [
        "A. E aug",
        "B. E aug7",
        "C. E dom7",
        "D. E dim7"
      ],
      "explain": "Chord E:aug (root E) → E augmented triad",
      "tags": [
        "Ear",
        "Chord"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "stem": "听音训练：播放一个和弦，选择它的名称：",
    "options": [
      "A. F 半减七和弦",
      "B. F 减三和弦",
      "C. F 小七和弦",
      "D. F 小三和弦"
    ],
    "answer": "B",
    "explain": "F:dim 的根音 F + 三音 + 五音 → F 减三和弦",
    "difficulty": 1,
    "tags": [
      "听音",
      "和弦"
    ],
    "source": "原创",
    "id": "00-072",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "F:dim",
      "mode": "block",
      "duration": 1.8
    },
    "en": {
      "stem": "Ear training: Listen to the played chord and select its name:",
      "options": [
        "A. F half-dim7",
        "B. F dim",
        "C. F min7",
        "D. F minor"
      ],
      "explain": "Chord F:dim (root F) → F diminished triad",
      "tags": [
        "Ear",
        "Chord"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "stem": "听音训练：播放一个和弦，选择它的名称：",
    "options": [
      "A. C 大三和弦",
      "B. C 减三和弦",
      "C. C 小三和弦",
      "D. C 增七和弦"
    ],
    "answer": "B",
    "explain": "C:dim 的根音 C + 三音 + 五音 → C 减三和弦",
    "difficulty": 1,
    "tags": [
      "听音",
      "和弦"
    ],
    "source": "原创",
    "id": "00-073",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "C:dim",
      "mode": "block",
      "duration": 1.8
    },
    "en": {
      "stem": "Ear training: Listen to the played chord and select its name:",
      "options": [
        "A. C major",
        "B. C dim",
        "C. C minor",
        "D. C aug7"
      ],
      "explain": "Chord C:dim (root C) → C diminished triad",
      "tags": [
        "Ear",
        "Chord"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "stem": "听音训练：播放一个和弦，选择它的名称：",
    "options": [
      "A. C 增七和弦",
      "B. C 小七和弦",
      "C. C 增三和弦",
      "D. C 半减七和弦"
    ],
    "answer": "C",
    "explain": "C:aug 的根音 C + 三音 + 五音 → C 增三和弦",
    "difficulty": 1,
    "tags": [
      "听音",
      "和弦"
    ],
    "source": "原创",
    "id": "00-074",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "C:aug",
      "mode": "block",
      "duration": 1.8
    },
    "en": {
      "stem": "Ear training: Listen to the played chord and select its name:",
      "options": [
        "A. C aug7",
        "B. C min7",
        "C. C aug",
        "D. C half-dim7"
      ],
      "explain": "Chord C:aug (root C) → C augmented triad",
      "tags": [
        "Ear",
        "Chord"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "stem": "听音训练：播放一个和弦，选择它的名称：",
    "options": [
      "A. A 减三和弦",
      "B. A 大七和弦",
      "C. A 增三和弦",
      "D. A 小七和弦"
    ],
    "answer": "A",
    "explain": "A:dim 的根音 A + 三音 + 五音 → A 减三和弦",
    "difficulty": 1,
    "tags": [
      "听音",
      "和弦"
    ],
    "source": "原创",
    "id": "00-075",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "A:dim",
      "mode": "block",
      "duration": 1.8
    },
    "en": {
      "stem": "Ear training: Listen to the played chord and select its name:",
      "options": [
        "A. A dim",
        "B. A maj7",
        "C. A aug",
        "D. A min7"
      ],
      "explain": "Chord A:dim (root A) → A diminished triad",
      "tags": [
        "Ear",
        "Chord"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "stem": "听音训练：播放一个和弦，选择它的名称：",
    "options": [
      "A. E 属七和弦",
      "B. E 大七和弦",
      "C. E 大三和弦",
      "D. E 增三和弦"
    ],
    "answer": "C",
    "explain": "E:maj 的根音 E + 三音 + 五音 → E 大三和弦",
    "difficulty": 1,
    "tags": [
      "听音",
      "和弦"
    ],
    "source": "原创",
    "id": "00-076",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "E:maj",
      "mode": "block",
      "duration": 1.8
    },
    "en": {
      "stem": "Ear training: Listen to the played chord and select its name:",
      "options": [
        "A. E dom7",
        "B. E maj7",
        "C. E major",
        "D. E aug"
      ],
      "explain": "Chord E:maj (root E) → E major triad",
      "tags": [
        "Ear",
        "Chord"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "stem": "听音训练：播放一个和弦，选择它的名称：",
    "options": [
      "A. B 属七和弦",
      "B. B 小七和弦",
      "C. B 减三和弦",
      "D. B 大三和弦"
    ],
    "answer": "C",
    "explain": "B:dim 的根音 B + 三音 + 五音 → B 减三和弦",
    "difficulty": 1,
    "tags": [
      "听音",
      "和弦"
    ],
    "source": "原创",
    "id": "00-077",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "B:dim",
      "mode": "block",
      "duration": 1.8
    },
    "en": {
      "stem": "Ear training: Listen to the played chord and select its name:",
      "options": [
        "A. B dom7",
        "B. B min7",
        "C. B dim",
        "D. B major"
      ],
      "explain": "Chord B:dim (root B) → B diminished triad",
      "tags": [
        "Ear",
        "Chord"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "stem": "听音训练：播放一个和弦，选择它的名称：",
    "options": [
      "A. E 小三和弦",
      "B. E 属七和弦",
      "C. E 大三和弦",
      "D. E 增三和弦"
    ],
    "answer": "A",
    "explain": "E:min 的根音 E + 三音 + 五音 → E 小三和弦",
    "difficulty": 1,
    "tags": [
      "听音",
      "和弦"
    ],
    "source": "原创",
    "id": "00-078",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "E:min",
      "mode": "block",
      "duration": 1.8
    },
    "en": {
      "stem": "Ear training: Listen to the played chord and select its name:",
      "options": [
        "A. E minor",
        "B. E dom7",
        "C. E major",
        "D. E aug"
      ],
      "explain": "Chord E:min (root E) → E minor triad",
      "tags": [
        "Ear",
        "Chord"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "stem": "听音训练：播放一个和弦，选择它的名称：",
    "options": [
      "A. E 大三和弦",
      "B. E 增三和弦",
      "C. E 大七和弦",
      "D. E 属七和弦"
    ],
    "answer": "A",
    "explain": "E:maj 的根音 E + 三音 + 五音 → E 大三和弦",
    "difficulty": 1,
    "tags": [
      "听音",
      "和弦"
    ],
    "source": "原创",
    "id": "00-079",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "E:maj",
      "mode": "block",
      "duration": 1.8
    },
    "en": {
      "stem": "Ear training: Listen to the played chord and select its name:",
      "options": [
        "A. E major",
        "B. E aug",
        "C. E maj7",
        "D. E dom7"
      ],
      "explain": "Chord E:maj (root E) → E major triad",
      "tags": [
        "Ear",
        "Chord"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "stem": "听音训练：播放一个和弦，选择它的名称：",
    "options": [
      "A. E 增七和弦",
      "B. E 减三和弦",
      "C. E 属七和弦",
      "D. E 增三和弦"
    ],
    "answer": "D",
    "explain": "E:aug 的根音 E + 三音 + 五音 → E 增三和弦",
    "difficulty": 1,
    "tags": [
      "听音",
      "和弦"
    ],
    "source": "原创",
    "id": "00-080",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "E:aug",
      "mode": "block",
      "duration": 1.8
    },
    "en": {
      "stem": "Ear training: Listen to the played chord and select its name:",
      "options": [
        "A. E aug7",
        "B. E dim",
        "C. E dom7",
        "D. E aug"
      ],
      "explain": "Chord E:aug (root E) → E augmented triad",
      "tags": [
        "Ear",
        "Chord"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "stem": "听音训练：播放一个和弦，选择它的名称：",
    "options": [
      "A. A 属七和弦",
      "B. A 半减七和弦",
      "C. A 小七和弦",
      "D. A 小三和弦"
    ],
    "answer": "C",
    "explain": "A:m7 的根音 A + 三音 + 五音 + 七音 → A 小七和弦",
    "difficulty": 1,
    "tags": [
      "听音",
      "和弦"
    ],
    "source": "原创",
    "id": "00-081",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "A:m7",
      "mode": "block",
      "duration": 1.8
    },
    "en": {
      "stem": "Ear training: Listen to the played chord and select its name:",
      "options": [
        "A. A dom7",
        "B. A half-dim7",
        "C. A min7",
        "D. A minor"
      ],
      "explain": "Chord A:m7 (root A) → A minor 7th",
      "tags": [
        "Ear",
        "Chord"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "stem": "听音训练：播放一个和弦，选择它的名称：",
    "options": [
      "A. G# 属七和弦",
      "B. G# 增七和弦",
      "C. G# 大七和弦",
      "D. G# 减七和弦"
    ],
    "answer": "A",
    "explain": "G#:7 的根音 G# + 三音 + 五音 + 七音 → G# 属七和弦",
    "difficulty": 1,
    "tags": [
      "听音",
      "和弦"
    ],
    "source": "原创",
    "id": "00-082",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "G#:7",
      "mode": "block",
      "duration": 1.8
    },
    "en": {
      "stem": "Ear training: Listen to the played chord and select its name:",
      "options": [
        "A. G# dom7",
        "B. G# aug7",
        "C. G# maj7",
        "D. G# dim7"
      ],
      "explain": "Chord G#:7 (root G#) → G# dominant 7th",
      "tags": [
        "Ear",
        "Chord"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "stem": "听音训练：播放一个和弦，选择它的名称：",
    "options": [
      "A. F# 属七和弦",
      "B. F# 减七和弦",
      "C. F# 小七和弦",
      "D. F# 增七和弦"
    ],
    "answer": "B",
    "explain": "F#:dim7 的根音 F# + 三音 + 五音 + 七音 → F# 减七和弦",
    "difficulty": 2,
    "tags": [
      "听音",
      "和弦"
    ],
    "source": "原创",
    "id": "00-083",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "F#:dim7",
      "mode": "arp",
      "duration": 1.8
    },
    "en": {
      "stem": "Ear training: Listen to the played chord and select its name:",
      "options": [
        "A. F# dom7",
        "B. F# dim7",
        "C. F# min7",
        "D. F# aug7"
      ],
      "explain": "Chord F#:dim7 (root F#) → F# diminished 7th",
      "tags": [
        "Ear",
        "Chord"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "stem": "听音训练：播放一个和弦，选择它的名称：",
    "options": [
      "A. G 大七和弦",
      "B. G 减三和弦",
      "C. G 小七和弦",
      "D. G 小三和弦"
    ],
    "answer": "C",
    "explain": "G:m7 的根音 G + 三音 + 五音 + 七音 → G 小七和弦",
    "difficulty": 1,
    "tags": [
      "听音",
      "和弦"
    ],
    "source": "原创",
    "id": "00-084",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "G:m7",
      "mode": "block",
      "duration": 1.8
    },
    "en": {
      "stem": "Ear training: Listen to the played chord and select its name:",
      "options": [
        "A. G maj7",
        "B. G dim",
        "C. G min7",
        "D. G minor"
      ],
      "explain": "Chord G:m7 (root G) → G minor 7th",
      "tags": [
        "Ear",
        "Chord"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "stem": "听音训练：播放一个和弦，选择它的名称：",
    "options": [
      "A. F 大七和弦",
      "B. F 减七和弦",
      "C. F 半减七和弦",
      "D. F 大三和弦"
    ],
    "answer": "A",
    "explain": "F:maj7 的根音 F + 三音 + 五音 + 七音 → F 大七和弦",
    "difficulty": 2,
    "tags": [
      "听音",
      "和弦"
    ],
    "source": "原创",
    "id": "00-085",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "F:maj7",
      "mode": "arp",
      "duration": 1.8
    },
    "en": {
      "stem": "Ear training: Listen to the played chord and select its name:",
      "options": [
        "A. F maj7",
        "B. F dim7",
        "C. F half-dim7",
        "D. F major"
      ],
      "explain": "Chord F:maj7 (root F) → F major 7th",
      "tags": [
        "Ear",
        "Chord"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "stem": "听音训练：播放一个和弦，选择它的名称：",
    "options": [
      "A. E 半减七和弦",
      "B. E 增三和弦",
      "C. E 大三和弦",
      "D. E 增七和弦"
    ],
    "answer": "A",
    "explain": "E:m7b5 的根音 E + 三音 + 五音 + 七音 → E 半减七和弦",
    "difficulty": 2,
    "tags": [
      "听音",
      "和弦"
    ],
    "source": "原创",
    "id": "00-086",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "E:m7b5",
      "mode": "arp",
      "duration": 1.8
    },
    "en": {
      "stem": "Ear training: Listen to the played chord and select its name:",
      "options": [
        "A. E half-dim7",
        "B. E aug",
        "C. E major",
        "D. E aug7"
      ],
      "explain": "Chord E:m7b5 (root E) → E half-diminished 7th",
      "tags": [
        "Ear",
        "Chord"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "stem": "听音训练：播放一个和弦，选择它的名称：",
    "options": [
      "A. B 增七和弦",
      "B. B 减七和弦",
      "C. B 属七和弦",
      "D. B 小七和弦"
    ],
    "answer": "A",
    "explain": "B:aug7 的根音 B + 三音 + 五音 + 七音 → B 增七和弦",
    "difficulty": 2,
    "tags": [
      "听音",
      "和弦"
    ],
    "source": "原创",
    "id": "00-087",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "B:aug7",
      "mode": "arp",
      "duration": 1.8
    },
    "en": {
      "stem": "Ear training: Listen to the played chord and select its name:",
      "options": [
        "A. B aug7",
        "B. B dim7",
        "C. B dom7",
        "D. B min7"
      ],
      "explain": "Chord B:aug7 (root B) → B augmented 7th",
      "tags": [
        "Ear",
        "Chord"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "stem": "听音训练：播放一个和弦，选择它的名称：",
    "options": [
      "A. C# 减七和弦",
      "B. C# 小七和弦",
      "C. C# 小三和弦",
      "D. C# 大七和弦"
    ],
    "answer": "D",
    "explain": "C#:maj7 的根音 C# + 三音 + 五音 + 七音 → C# 大七和弦",
    "difficulty": 2,
    "tags": [
      "听音",
      "和弦"
    ],
    "source": "原创",
    "id": "00-088",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "C#:maj7",
      "mode": "arp",
      "duration": 1.8
    },
    "en": {
      "stem": "Ear training: Listen to the played chord and select its name:",
      "options": [
        "A. C# dim7",
        "B. C# min7",
        "C. C# minor",
        "D. C# maj7"
      ],
      "explain": "Chord C#:maj7 (root C#) → C# major 7th",
      "tags": [
        "Ear",
        "Chord"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "stem": "听音训练：播放一个和弦，选择它的名称：",
    "options": [
      "A. D 属七和弦",
      "B. D 减七和弦",
      "C. D 小七和弦",
      "D. D 增七和弦"
    ],
    "answer": "D",
    "explain": "D:aug7 的根音 D + 三音 + 五音 + 七音 → D 增七和弦",
    "difficulty": 2,
    "tags": [
      "听音",
      "和弦"
    ],
    "source": "原创",
    "id": "00-089",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "D:aug7",
      "mode": "arp",
      "duration": 1.8
    },
    "en": {
      "stem": "Ear training: Listen to the played chord and select its name:",
      "options": [
        "A. D dom7",
        "B. D dim7",
        "C. D min7",
        "D. D aug7"
      ],
      "explain": "Chord D:aug7 (root D) → D augmented 7th",
      "tags": [
        "Ear",
        "Chord"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "stem": "听音训练：播放一个和弦，选择它的名称：",
    "options": [
      "A. B 半减七和弦",
      "B. B 增七和弦",
      "C. B 减七和弦",
      "D. B 小七和弦"
    ],
    "answer": "B",
    "explain": "B:aug7 的根音 B + 三音 + 五音 + 七音 → B 增七和弦",
    "difficulty": 2,
    "tags": [
      "听音",
      "和弦"
    ],
    "source": "原创",
    "id": "00-090",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "B:aug7",
      "mode": "arp",
      "duration": 1.8
    },
    "en": {
      "stem": "Ear training: Listen to the played chord and select its name:",
      "options": [
        "A. B half-dim7",
        "B. B aug7",
        "C. B dim7",
        "D. B min7"
      ],
      "explain": "Chord B:aug7 (root B) → B augmented 7th",
      "tags": [
        "Ear",
        "Chord"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "stem": "听音训练：播放一个和弦，选择它的名称：",
    "options": [
      "A. G# 大三和弦",
      "B. G# 小七和弦",
      "C. G# 半减七和弦",
      "D. G# 减七和弦"
    ],
    "answer": "C",
    "explain": "G#:m7b5 的根音 G# + 三音 + 五音 + 七音 → G# 半减七和弦",
    "difficulty": 2,
    "tags": [
      "听音",
      "和弦"
    ],
    "source": "原创",
    "id": "00-091",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "G#:m7b5",
      "mode": "arp",
      "duration": 1.8
    },
    "en": {
      "stem": "Ear training: Listen to the played chord and select its name:",
      "options": [
        "A. G# major",
        "B. G# min7",
        "C. G# half-dim7",
        "D. G# dim7"
      ],
      "explain": "Chord G#:m7b5 (root G#) → G# half-diminished 7th",
      "tags": [
        "Ear",
        "Chord"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "stem": "听音训练：播放一个和弦，选择它的名称：",
    "options": [
      "A. E 减七和弦",
      "B. E 增七和弦",
      "C. E 半减七和弦",
      "D. E 小七和弦"
    ],
    "answer": "D",
    "explain": "E:m7 的根音 E + 三音 + 五音 + 七音 → E 小七和弦",
    "difficulty": 1,
    "tags": [
      "听音",
      "和弦"
    ],
    "source": "原创",
    "id": "00-092",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "E:m7",
      "mode": "block",
      "duration": 1.8
    },
    "en": {
      "stem": "Ear training: Listen to the played chord and select its name:",
      "options": [
        "A. E dim7",
        "B. E aug7",
        "C. E half-dim7",
        "D. E min7"
      ],
      "explain": "Chord E:m7 (root E) → E minor 7th",
      "tags": [
        "Ear",
        "Chord"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "stem": "听音训练：播放一个和弦，选择它的名称：",
    "options": [
      "A. B 小七和弦",
      "B. B 小三和弦",
      "C. B 减七和弦",
      "D. B 减三和弦"
    ],
    "answer": "A",
    "explain": "B:m7 的根音 B + 三音 + 五音 + 七音 → B 小七和弦",
    "difficulty": 1,
    "tags": [
      "听音",
      "和弦"
    ],
    "source": "原创",
    "id": "00-093",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "B:m7",
      "mode": "block",
      "duration": 1.8
    },
    "en": {
      "stem": "Ear training: Listen to the played chord and select its name:",
      "options": [
        "A. B min7",
        "B. B minor",
        "C. B dim7",
        "D. B dim"
      ],
      "explain": "Chord B:m7 (root B) → B minor 7th",
      "tags": [
        "Ear",
        "Chord"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "stem": "听音训练：播放一个和弦，选择它的名称：",
    "options": [
      "A. G# 增七和弦",
      "B. G# 半减七和弦",
      "C. G# 属七和弦",
      "D. G# 减三和弦"
    ],
    "answer": "A",
    "explain": "G#:aug7 的根音 G# + 三音 + 五音 + 七音 → G# 增七和弦",
    "difficulty": 2,
    "tags": [
      "听音",
      "和弦"
    ],
    "source": "原创",
    "id": "00-094",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "G#:aug7",
      "mode": "arp",
      "duration": 1.8
    },
    "en": {
      "stem": "Ear training: Listen to the played chord and select its name:",
      "options": [
        "A. G# aug7",
        "B. G# half-dim7",
        "C. G# dom7",
        "D. G# dim"
      ],
      "explain": "Chord G#:aug7 (root G#) → G# augmented 7th",
      "tags": [
        "Ear",
        "Chord"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "stem": "听音训练：播放一个和弦，选择它的名称：",
    "options": [
      "A. C 小三和弦",
      "B. C 减七和弦",
      "C. C 半减七和弦",
      "D. C 大七和弦"
    ],
    "answer": "B",
    "explain": "C:dim7 的根音 C + 三音 + 五音 + 七音 → C 减七和弦",
    "difficulty": 2,
    "tags": [
      "听音",
      "和弦"
    ],
    "source": "原创",
    "id": "00-095",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "C:dim7",
      "mode": "arp",
      "duration": 1.8
    },
    "en": {
      "stem": "Ear training: Listen to the played chord and select its name:",
      "options": [
        "A. C minor",
        "B. C dim7",
        "C. C half-dim7",
        "D. C maj7"
      ],
      "explain": "Chord C:dim7 (root C) → C diminished 7th",
      "tags": [
        "Ear",
        "Chord"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "stem": "听音训练：播放一个和弦，选择它的名称：",
    "options": [
      "A. D 小七和弦",
      "B. D 小三和弦",
      "C. D 属七和弦",
      "D. D 减七和弦"
    ],
    "answer": "A",
    "explain": "D:m7 的根音 D + 三音 + 五音 + 七音 → D 小七和弦",
    "difficulty": 1,
    "tags": [
      "听音",
      "和弦"
    ],
    "source": "原创",
    "id": "00-096",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "D:m7",
      "mode": "block",
      "duration": 1.8
    },
    "en": {
      "stem": "Ear training: Listen to the played chord and select its name:",
      "options": [
        "A. D min7",
        "B. D minor",
        "C. D dom7",
        "D. D dim7"
      ],
      "explain": "Chord D:m7 (root D) → D minor 7th",
      "tags": [
        "Ear",
        "Chord"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "stem": "听音训练：播放一个和弦，选择它的名称：",
    "options": [
      "A. C# 小七和弦",
      "B. C# 半减七和弦",
      "C. C# 增七和弦",
      "D. C# 属七和弦"
    ],
    "answer": "A",
    "explain": "C#:m7 的根音 C# + 三音 + 五音 + 七音 → C# 小七和弦",
    "difficulty": 1,
    "tags": [
      "听音",
      "和弦"
    ],
    "source": "原创",
    "id": "00-097",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "C#:m7",
      "mode": "block",
      "duration": 1.8
    },
    "en": {
      "stem": "Ear training: Listen to the played chord and select its name:",
      "options": [
        "A. C# min7",
        "B. C# half-dim7",
        "C. C# aug7",
        "D. C# dom7"
      ],
      "explain": "Chord C#:m7 (root C#) → C# minor 7th",
      "tags": [
        "Ear",
        "Chord"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "stem": "听音训练：播放一个和弦，选择它的名称：",
    "options": [
      "A. G# 减七和弦",
      "B. G# 小七和弦",
      "C. G# 半减七和弦",
      "D. G# 增三和弦"
    ],
    "answer": "B",
    "explain": "G#:m7 的根音 G# + 三音 + 五音 + 七音 → G# 小七和弦",
    "difficulty": 1,
    "tags": [
      "听音",
      "和弦"
    ],
    "source": "原创",
    "id": "00-098",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "G#:m7",
      "mode": "block",
      "duration": 1.8
    },
    "en": {
      "stem": "Ear training: Listen to the played chord and select its name:",
      "options": [
        "A. G# dim7",
        "B. G# min7",
        "C. G# half-dim7",
        "D. G# aug"
      ],
      "explain": "Chord G#:m7 (root G#) → G# minor 7th",
      "tags": [
        "Ear",
        "Chord"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "stem": "听音训练：播放一个和弦，选择它的名称：",
    "options": [
      "A. C 增三和弦",
      "B. C 小三和弦",
      "C. C 半减七和弦",
      "D. C 小七和弦"
    ],
    "answer": "C",
    "explain": "C:m7b5 的根音 C + 三音 + 五音 + 七音 → C 半减七和弦",
    "difficulty": 2,
    "tags": [
      "听音",
      "和弦"
    ],
    "source": "原创",
    "id": "00-099",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "C:m7b5",
      "mode": "arp",
      "duration": 1.8
    },
    "en": {
      "stem": "Ear training: Listen to the played chord and select its name:",
      "options": [
        "A. C aug",
        "B. C minor",
        "C. C half-dim7",
        "D. C min7"
      ],
      "explain": "Chord C:m7b5 (root C) → C half-diminished 7th",
      "tags": [
        "Ear",
        "Chord"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "stem": "听音训练：播放一个和弦，选择它的名称：",
    "options": [
      "A. D# 增三和弦",
      "B. D# 大三和弦",
      "C. D# 属七和弦",
      "D. D# 大七和弦"
    ],
    "answer": "C",
    "explain": "D#:7 的根音 D# + 三音 + 五音 + 七音 → D# 属七和弦",
    "difficulty": 1,
    "tags": [
      "听音",
      "和弦"
    ],
    "source": "原创",
    "id": "00-100",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "D#:7",
      "mode": "block",
      "duration": 1.8
    },
    "en": {
      "stem": "Ear training: Listen to the played chord and select its name:",
      "options": [
        "A. D# aug",
        "B. D# major",
        "C. D# dom7",
        "D. D# maj7"
      ],
      "explain": "Chord D#:7 (root D#) → D# dominant 7th",
      "tags": [
        "Ear",
        "Chord"
      ]
    }
  }
];
if(typeof window!==undefined){window.QUESTIONS_EAR=Q;}
else if(typeof module!=="undefined"){module.exports=Q;}
})();
