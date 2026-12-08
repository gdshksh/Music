/* Ch00 听音训练 — 正规乐理考试标准
   初级: 音程听辨(13种×3模式) + 原位三和弦 + 原位七和弦
   中级: 占位（转位和弦/和弦连接/终止式）
   高级: 占位（节奏/调式/离调）
   共 209 题
   由 scripts/gen-ear.js 生成
*/
(function(){
"use strict";
var Q=[
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 小三度 m3",
      "B. 三全音 TT",
      "C. 纯一度 P1",
      "D. 纯五度 P5"
    ],
    "answer": "C",
    "explain": "纯一度（P1）= 0 个半音，根音 F",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-001",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P1",
      "root": "F",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 小三度 m3",
        "B. 三全音 TT",
        "C. 纯一度 P1",
        "D. 纯五度 P5"
      ],
      "explain": "纯一度（P1）= 0 个半音，根音 F",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 大三度 M3",
      "B. 纯一度 P1",
      "C. 大七度 M7",
      "D. 小六度 m6"
    ],
    "answer": "B",
    "explain": "纯一度（P1）= 0 个半音，根音 D",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-002",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P1",
      "root": "D",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 大三度 M3",
        "B. 纯一度 P1",
        "C. 大七度 M7",
        "D. 小六度 m6"
      ],
      "explain": "纯一度（P1）= 0 个半音，根音 D",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 大三度 M3",
      "B. 纯八度 P8",
      "C. 小三度 m3",
      "D. 纯一度 P1"
    ],
    "answer": "D",
    "explain": "纯一度（P1）= 0 个半音，根音 A",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-003",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P1",
      "root": "A",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 大三度 M3",
        "B. 纯八度 P8",
        "C. 小三度 m3",
        "D. 纯一度 P1"
      ],
      "explain": "纯一度（P1）= 0 个半音，根音 A",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 大七度 M7",
      "B. 纯一度 P1",
      "C. 大三度 M3",
      "D. 大二度 M2"
    ],
    "answer": "B",
    "explain": "纯一度（P1）= 0 个半音，根音 B",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-004",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P1",
      "root": "B",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 大七度 M7",
        "B. 纯一度 P1",
        "C. 大三度 M3",
        "D. 大二度 M2"
      ],
      "explain": "纯一度（P1）= 0 个半音，根音 B",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 纯四度 P4",
      "B. 纯一度 P1",
      "C. 小三度 m3",
      "D. 小七度 m7"
    ],
    "answer": "B",
    "explain": "纯一度（P1）= 0 个半音，根音 E",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-005",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P1",
      "root": "E",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 纯四度 P4",
        "B. 纯一度 P1",
        "C. 小三度 m3",
        "D. 小七度 m7"
      ],
      "explain": "纯一度（P1）= 0 个半音，根音 E",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 小二度 m2",
      "B. 纯四度 P4",
      "C. 纯一度 P1",
      "D. 纯五度 P5"
    ],
    "answer": "A",
    "explain": "小二度（m2）= 1 个半音，根音 E",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-006",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m2",
      "root": "E",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 小二度 m2",
        "B. 纯四度 P4",
        "C. 纯一度 P1",
        "D. 纯五度 P5"
      ],
      "explain": "小二度（m2）= 1 个半音，根音 E",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 小二度 m2",
      "B. 小六度 m6",
      "C. 大六度 M6",
      "D. 大二度 M2"
    ],
    "answer": "A",
    "explain": "小二度（m2）= 1 个半音，根音 B",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-007",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m2",
      "root": "B",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 小二度 m2",
        "B. 小六度 m6",
        "C. 大六度 M6",
        "D. 大二度 M2"
      ],
      "explain": "小二度（m2）= 1 个半音，根音 B",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 纯四度 P4",
      "B. 小七度 m7",
      "C. 三全音 TT",
      "D. 小二度 m2"
    ],
    "answer": "D",
    "explain": "小二度（m2）= 1 个半音，根音 A",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-008",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m2",
      "root": "A",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 纯四度 P4",
        "B. 小七度 m7",
        "C. 三全音 TT",
        "D. 小二度 m2"
      ],
      "explain": "小二度（m2）= 1 个半音，根音 A",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 小三度 m3",
      "B. 纯五度 P5",
      "C. 小二度 m2",
      "D. 大二度 M2"
    ],
    "answer": "C",
    "explain": "小二度（m2）= 1 个半音，根音 C",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-009",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m2",
      "root": "C",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 小三度 m3",
        "B. 纯五度 P5",
        "C. 小二度 m2",
        "D. 大二度 M2"
      ],
      "explain": "小二度（m2）= 1 个半音，根音 C",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 小六度 m6",
      "B. 大六度 M6",
      "C. 纯一度 P1",
      "D. 小二度 m2"
    ],
    "answer": "D",
    "explain": "小二度（m2）= 1 个半音，根音 D",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-010",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m2",
      "root": "D",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 小六度 m6",
        "B. 大六度 M6",
        "C. 纯一度 P1",
        "D. 小二度 m2"
      ],
      "explain": "小二度（m2）= 1 个半音，根音 D",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 纯四度 P4",
      "B. 小七度 m7",
      "C. 纯五度 P5",
      "D. 大二度 M2"
    ],
    "answer": "D",
    "explain": "大二度（M2）= 2 个半音，根音 F",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-011",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M2",
      "root": "F",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 纯四度 P4",
        "B. 小七度 m7",
        "C. 纯五度 P5",
        "D. 大二度 M2"
      ],
      "explain": "大二度（M2）= 2 个半音，根音 F",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 三全音 TT",
      "B. 纯八度 P8",
      "C. 小三度 m3",
      "D. 大二度 M2"
    ],
    "answer": "D",
    "explain": "大二度（M2）= 2 个半音，根音 D",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-012",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M2",
      "root": "D",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 三全音 TT",
        "B. 纯八度 P8",
        "C. 小三度 m3",
        "D. 大二度 M2"
      ],
      "explain": "大二度（M2）= 2 个半音，根音 D",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 纯五度 P5",
      "B. 大二度 M2",
      "C. 小三度 m3",
      "D. 小六度 m6"
    ],
    "answer": "B",
    "explain": "大二度（M2）= 2 个半音，根音 C",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-013",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M2",
      "root": "C",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 纯五度 P5",
        "B. 大二度 M2",
        "C. 小三度 m3",
        "D. 小六度 m6"
      ],
      "explain": "大二度（M2）= 2 个半音，根音 C",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 小三度 m3",
      "B. 大六度 M6",
      "C. 纯四度 P4",
      "D. 大二度 M2"
    ],
    "answer": "D",
    "explain": "大二度（M2）= 2 个半音，根音 B",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-014",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M2",
      "root": "B",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 小三度 m3",
        "B. 大六度 M6",
        "C. 纯四度 P4",
        "D. 大二度 M2"
      ],
      "explain": "大二度（M2）= 2 个半音，根音 B",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 大七度 M7",
      "B. 大六度 M6",
      "C. 小三度 m3",
      "D. 大二度 M2"
    ],
    "answer": "D",
    "explain": "大二度（M2）= 2 个半音，根音 E",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-015",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M2",
      "root": "E",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 大七度 M7",
        "B. 大六度 M6",
        "C. 小三度 m3",
        "D. 大二度 M2"
      ],
      "explain": "大二度（M2）= 2 个半音，根音 E",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 纯五度 P5",
      "B. 小二度 m2",
      "C. 小七度 m7",
      "D. 小三度 m3"
    ],
    "answer": "D",
    "explain": "小三度（m3）= 3 个半音，根音 C",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-016",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m3",
      "root": "C",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 纯五度 P5",
        "B. 小二度 m2",
        "C. 小七度 m7",
        "D. 小三度 m3"
      ],
      "explain": "小三度（m3）= 3 个半音，根音 C",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 小三度 m3",
      "B. 大七度 M7",
      "C. 大二度 M2",
      "D. 大六度 M6"
    ],
    "answer": "A",
    "explain": "小三度（m3）= 3 个半音，根音 E",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-017",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m3",
      "root": "E",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 小三度 m3",
        "B. 大七度 M7",
        "C. 大二度 M2",
        "D. 大六度 M6"
      ],
      "explain": "小三度（m3）= 3 个半音，根音 E",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 纯四度 P4",
      "B. 小二度 m2",
      "C. 小三度 m3",
      "D. 大六度 M6"
    ],
    "answer": "C",
    "explain": "小三度（m3）= 3 个半音，根音 D",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-018",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m3",
      "root": "D",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 纯四度 P4",
        "B. 小二度 m2",
        "C. 小三度 m3",
        "D. 大六度 M6"
      ],
      "explain": "小三度（m3）= 3 个半音，根音 D",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 小三度 m3",
      "B. 纯四度 P4",
      "C. 小七度 m7",
      "D. 大六度 M6"
    ],
    "answer": "A",
    "explain": "小三度（m3）= 3 个半音，根音 G",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-019",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m3",
      "root": "G",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 小三度 m3",
        "B. 纯四度 P4",
        "C. 小七度 m7",
        "D. 大六度 M6"
      ],
      "explain": "小三度（m3）= 3 个半音，根音 G",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 小六度 m6",
      "B. 小二度 m2",
      "C. 纯五度 P5",
      "D. 小三度 m3"
    ],
    "answer": "D",
    "explain": "小三度（m3）= 3 个半音，根音 F",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-020",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m3",
      "root": "F",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 小六度 m6",
        "B. 小二度 m2",
        "C. 纯五度 P5",
        "D. 小三度 m3"
      ],
      "explain": "小三度（m3）= 3 个半音，根音 F",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 三全音 TT",
      "B. 大三度 M3",
      "C. 小三度 m3",
      "D. 纯五度 P5"
    ],
    "answer": "B",
    "explain": "大三度（M3）= 4 个半音，根音 C",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-021",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M3",
      "root": "C",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 三全音 TT",
        "B. 大三度 M3",
        "C. 小三度 m3",
        "D. 纯五度 P5"
      ],
      "explain": "大三度（M3）= 4 个半音，根音 C",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 大三度 M3",
      "B. 纯八度 P8",
      "C. 纯五度 P5",
      "D. 纯四度 P4"
    ],
    "answer": "A",
    "explain": "大三度（M3）= 4 个半音，根音 D",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-022",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M3",
      "root": "D",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 大三度 M3",
        "B. 纯八度 P8",
        "C. 纯五度 P5",
        "D. 纯四度 P4"
      ],
      "explain": "大三度（M3）= 4 个半音，根音 D",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 纯四度 P4",
      "B. 大三度 M3",
      "C. 纯五度 P5",
      "D. 大七度 M7"
    ],
    "answer": "B",
    "explain": "大三度（M3）= 4 个半音，根音 A",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-023",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M3",
      "root": "A",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 纯四度 P4",
        "B. 大三度 M3",
        "C. 纯五度 P5",
        "D. 大七度 M7"
      ],
      "explain": "大三度（M3）= 4 个半音，根音 A",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 三全音 TT",
      "B. 小二度 m2",
      "C. 纯八度 P8",
      "D. 大三度 M3"
    ],
    "answer": "D",
    "explain": "大三度（M3）= 4 个半音，根音 F",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-024",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M3",
      "root": "F",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 三全音 TT",
        "B. 小二度 m2",
        "C. 纯八度 P8",
        "D. 大三度 M3"
      ],
      "explain": "大三度（M3）= 4 个半音，根音 F",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 大三度 M3",
      "B. 大七度 M7",
      "C. 小七度 m7",
      "D. 小二度 m2"
    ],
    "answer": "A",
    "explain": "大三度（M3）= 4 个半音，根音 E",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-025",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M3",
      "root": "E",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 大三度 M3",
        "B. 大七度 M7",
        "C. 小七度 m7",
        "D. 小二度 m2"
      ],
      "explain": "大三度（M3）= 4 个半音，根音 E",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 大六度 M6",
      "B. 大三度 M3",
      "C. 纯八度 P8",
      "D. 纯四度 P4"
    ],
    "answer": "D",
    "explain": "纯四度（P4）= 5 个半音，根音 C",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-026",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P4",
      "root": "C",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 大六度 M6",
        "B. 大三度 M3",
        "C. 纯八度 P8",
        "D. 纯四度 P4"
      ],
      "explain": "纯四度（P4）= 5 个半音，根音 C",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 小三度 m3",
      "B. 纯五度 P5",
      "C. 纯四度 P4",
      "D. 小七度 m7"
    ],
    "answer": "C",
    "explain": "纯四度（P4）= 5 个半音，根音 B",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-027",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P4",
      "root": "B",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 小三度 m3",
        "B. 纯五度 P5",
        "C. 纯四度 P4",
        "D. 小七度 m7"
      ],
      "explain": "纯四度（P4）= 5 个半音，根音 B",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 大六度 M6",
      "B. 纯四度 P4",
      "C. 小二度 m2",
      "D. 三全音 TT"
    ],
    "answer": "B",
    "explain": "纯四度（P4）= 5 个半音，根音 G",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-028",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P4",
      "root": "G",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 大六度 M6",
        "B. 纯四度 P4",
        "C. 小二度 m2",
        "D. 三全音 TT"
      ],
      "explain": "纯四度（P4）= 5 个半音，根音 G",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 纯四度 P4",
      "B. 小二度 m2",
      "C. 小七度 m7",
      "D. 纯五度 P5"
    ],
    "answer": "A",
    "explain": "纯四度（P4）= 5 个半音，根音 D",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-029",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P4",
      "root": "D",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 纯四度 P4",
        "B. 小二度 m2",
        "C. 小七度 m7",
        "D. 纯五度 P5"
      ],
      "explain": "纯四度（P4）= 5 个半音，根音 D",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 小二度 m2",
      "B. 小三度 m3",
      "C. 三全音 TT",
      "D. 纯四度 P4"
    ],
    "answer": "D",
    "explain": "纯四度（P4）= 5 个半音，根音 F",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-030",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P4",
      "root": "F",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 小二度 m2",
        "B. 小三度 m3",
        "C. 三全音 TT",
        "D. 纯四度 P4"
      ],
      "explain": "纯四度（P4）= 5 个半音，根音 F",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 2,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 大六度 M6",
      "B. 大七度 M7",
      "C. 三全音 TT",
      "D. 小二度 m2"
    ],
    "answer": "C",
    "explain": "三全音（TT）= 6 个半音，根音 G",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-031",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "TT",
      "root": "G",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 大六度 M6",
        "B. 大七度 M7",
        "C. 三全音 TT",
        "D. 小二度 m2"
      ],
      "explain": "三全音（TT）= 6 个半音，根音 G",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 2,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 大二度 M2",
      "B. 纯五度 P5",
      "C. 三全音 TT",
      "D. 纯四度 P4"
    ],
    "answer": "C",
    "explain": "三全音（TT）= 6 个半音，根音 A",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-032",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "TT",
      "root": "A",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 大二度 M2",
        "B. 纯五度 P5",
        "C. 三全音 TT",
        "D. 纯四度 P4"
      ],
      "explain": "三全音（TT）= 6 个半音，根音 A",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 2,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 小六度 m6",
      "B. 纯一度 P1",
      "C. 三全音 TT",
      "D. 大二度 M2"
    ],
    "answer": "C",
    "explain": "三全音（TT）= 6 个半音，根音 B",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-033",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "TT",
      "root": "B",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 小六度 m6",
        "B. 纯一度 P1",
        "C. 三全音 TT",
        "D. 大二度 M2"
      ],
      "explain": "三全音（TT）= 6 个半音，根音 B",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 2,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 小二度 m2",
      "B. 小七度 m7",
      "C. 大二度 M2",
      "D. 三全音 TT"
    ],
    "answer": "D",
    "explain": "三全音（TT）= 6 个半音，根音 E",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-034",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "TT",
      "root": "E",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 小二度 m2",
        "B. 小七度 m7",
        "C. 大二度 M2",
        "D. 三全音 TT"
      ],
      "explain": "三全音（TT）= 6 个半音，根音 E",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 2,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 三全音 TT",
      "B. 小三度 m3",
      "C. 大三度 M3",
      "D. 纯一度 P1"
    ],
    "answer": "A",
    "explain": "三全音（TT）= 6 个半音，根音 C",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-035",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "TT",
      "root": "C",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 三全音 TT",
        "B. 小三度 m3",
        "C. 大三度 M3",
        "D. 纯一度 P1"
      ],
      "explain": "三全音（TT）= 6 个半音，根音 C",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 2,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 纯五度 P5",
      "B. 三全音 TT",
      "C. 纯一度 P1",
      "D. 小六度 m6"
    ],
    "answer": "A",
    "explain": "纯五度（P5）= 7 个半音，根音 F",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-036",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P5",
      "root": "F",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 纯五度 P5",
        "B. 三全音 TT",
        "C. 纯一度 P1",
        "D. 小六度 m6"
      ],
      "explain": "纯五度（P5）= 7 个半音，根音 F",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 2,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 纯五度 P5",
      "B. 小二度 m2",
      "C. 小七度 m7",
      "D. 大六度 M6"
    ],
    "answer": "A",
    "explain": "纯五度（P5）= 7 个半音，根音 E",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-037",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P5",
      "root": "E",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 纯五度 P5",
        "B. 小二度 m2",
        "C. 小七度 m7",
        "D. 大六度 M6"
      ],
      "explain": "纯五度（P5）= 7 个半音，根音 E",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 2,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 纯八度 P8",
      "B. 纯五度 P5",
      "C. 纯四度 P4",
      "D. 大三度 M3"
    ],
    "answer": "B",
    "explain": "纯五度（P5）= 7 个半音，根音 A",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-038",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P5",
      "root": "A",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 纯八度 P8",
        "B. 纯五度 P5",
        "C. 纯四度 P4",
        "D. 大三度 M3"
      ],
      "explain": "纯五度（P5）= 7 个半音，根音 A",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 2,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 纯五度 P5",
      "B. 纯八度 P8",
      "C. 纯四度 P4",
      "D. 小二度 m2"
    ],
    "answer": "A",
    "explain": "纯五度（P5）= 7 个半音，根音 C",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-039",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P5",
      "root": "C",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 纯五度 P5",
        "B. 纯八度 P8",
        "C. 纯四度 P4",
        "D. 小二度 m2"
      ],
      "explain": "纯五度（P5）= 7 个半音，根音 C",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 2,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 小二度 m2",
      "B. 大六度 M6",
      "C. 纯五度 P5",
      "D. 纯八度 P8"
    ],
    "answer": "C",
    "explain": "纯五度（P5）= 7 个半音，根音 G",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-040",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P5",
      "root": "G",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 小二度 m2",
        "B. 大六度 M6",
        "C. 纯五度 P5",
        "D. 纯八度 P8"
      ],
      "explain": "纯五度（P5）= 7 个半音，根音 G",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 2,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 纯四度 P4",
      "B. 纯八度 P8",
      "C. 小六度 m6",
      "D. 小三度 m3"
    ],
    "answer": "C",
    "explain": "小六度（m6）= 8 个半音，根音 C",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-041",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m6",
      "root": "C",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 纯四度 P4",
        "B. 纯八度 P8",
        "C. 小六度 m6",
        "D. 小三度 m3"
      ],
      "explain": "小六度（m6）= 8 个半音，根音 C",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 2,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 纯四度 P4",
      "B. 大七度 M7",
      "C. 小七度 m7",
      "D. 小六度 m6"
    ],
    "answer": "D",
    "explain": "小六度（m6）= 8 个半音，根音 G",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-042",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m6",
      "root": "G",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 纯四度 P4",
        "B. 大七度 M7",
        "C. 小七度 m7",
        "D. 小六度 m6"
      ],
      "explain": "小六度（m6）= 8 个半音，根音 G",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 2,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 小二度 m2",
      "B. 大三度 M3",
      "C. 纯五度 P5",
      "D. 小六度 m6"
    ],
    "answer": "D",
    "explain": "小六度（m6）= 8 个半音，根音 B",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-043",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m6",
      "root": "B",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 小二度 m2",
        "B. 大三度 M3",
        "C. 纯五度 P5",
        "D. 小六度 m6"
      ],
      "explain": "小六度（m6）= 8 个半音，根音 B",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 2,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 纯五度 P5",
      "B. 小六度 m6",
      "C. 纯四度 P4",
      "D. 大七度 M7"
    ],
    "answer": "B",
    "explain": "小六度（m6）= 8 个半音，根音 D",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-044",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m6",
      "root": "D",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 纯五度 P5",
        "B. 小六度 m6",
        "C. 纯四度 P4",
        "D. 大七度 M7"
      ],
      "explain": "小六度（m6）= 8 个半音，根音 D",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 2,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 小六度 m6",
      "B. 纯八度 P8",
      "C. 纯一度 P1",
      "D. 三全音 TT"
    ],
    "answer": "A",
    "explain": "小六度（m6）= 8 个半音，根音 F",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-045",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m6",
      "root": "F",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 小六度 m6",
        "B. 纯八度 P8",
        "C. 纯一度 P1",
        "D. 三全音 TT"
      ],
      "explain": "小六度（m6）= 8 个半音，根音 F",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 小六度 m6",
      "B. 小三度 m3",
      "C. 大六度 M6",
      "D. 大三度 M3"
    ],
    "answer": "C",
    "explain": "大六度（M6）= 9 个半音，根音 D",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-046",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M6",
      "root": "D",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 小六度 m6",
        "B. 小三度 m3",
        "C. 大六度 M6",
        "D. 大三度 M3"
      ],
      "explain": "大六度（M6）= 9 个半音，根音 D",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 大六度 M6",
      "B. 小三度 m3",
      "C. 纯五度 P5",
      "D. 大二度 M2"
    ],
    "answer": "A",
    "explain": "大六度（M6）= 9 个半音，根音 B",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-047",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M6",
      "root": "B",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 大六度 M6",
        "B. 小三度 m3",
        "C. 纯五度 P5",
        "D. 大二度 M2"
      ],
      "explain": "大六度（M6）= 9 个半音，根音 B",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 大七度 M7",
      "B. 大六度 M6",
      "C. 小七度 m7",
      "D. 纯四度 P4"
    ],
    "answer": "B",
    "explain": "大六度（M6）= 9 个半音，根音 F",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-048",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M6",
      "root": "F",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 大七度 M7",
        "B. 大六度 M6",
        "C. 小七度 m7",
        "D. 纯四度 P4"
      ],
      "explain": "大六度（M6）= 9 个半音，根音 F",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 大六度 M6",
      "B. 小二度 m2",
      "C. 纯八度 P8",
      "D. 纯一度 P1"
    ],
    "answer": "A",
    "explain": "大六度（M6）= 9 个半音，根音 C",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-049",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M6",
      "root": "C",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 大六度 M6",
        "B. 小二度 m2",
        "C. 纯八度 P8",
        "D. 纯一度 P1"
      ],
      "explain": "大六度（M6）= 9 个半音，根音 C",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 小三度 m3",
      "B. 小二度 m2",
      "C. 小七度 m7",
      "D. 大六度 M6"
    ],
    "answer": "D",
    "explain": "大六度（M6）= 9 个半音，根音 A",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-050",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M6",
      "root": "A",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 小三度 m3",
        "B. 小二度 m2",
        "C. 小七度 m7",
        "D. 大六度 M6"
      ],
      "explain": "大六度（M6）= 9 个半音，根音 A",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 小二度 m2",
      "B. 小六度 m6",
      "C. 大六度 M6",
      "D. 小七度 m7"
    ],
    "answer": "D",
    "explain": "小七度（m7）= 10 个半音，根音 G",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-051",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m7",
      "root": "G",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 小二度 m2",
        "B. 小六度 m6",
        "C. 大六度 M6",
        "D. 小七度 m7"
      ],
      "explain": "小七度（m7）= 10 个半音，根音 G",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 三全音 TT",
      "B. 小七度 m7",
      "C. 纯八度 P8",
      "D. 纯四度 P4"
    ],
    "answer": "B",
    "explain": "小七度（m7）= 10 个半音，根音 E",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-052",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m7",
      "root": "E",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 三全音 TT",
        "B. 小七度 m7",
        "C. 纯八度 P8",
        "D. 纯四度 P4"
      ],
      "explain": "小七度（m7）= 10 个半音，根音 E",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 小七度 m7",
      "B. 纯四度 P4",
      "C. 小二度 m2",
      "D. 大六度 M6"
    ],
    "answer": "A",
    "explain": "小七度（m7）= 10 个半音，根音 B",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-053",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m7",
      "root": "B",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 小七度 m7",
        "B. 纯四度 P4",
        "C. 小二度 m2",
        "D. 大六度 M6"
      ],
      "explain": "小七度（m7）= 10 个半音，根音 B",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 三全音 TT",
      "B. 小六度 m6",
      "C. 小七度 m7",
      "D. 纯五度 P5"
    ],
    "answer": "C",
    "explain": "小七度（m7）= 10 个半音，根音 C",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-054",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m7",
      "root": "C",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 三全音 TT",
        "B. 小六度 m6",
        "C. 小七度 m7",
        "D. 纯五度 P5"
      ],
      "explain": "小七度（m7）= 10 个半音，根音 C",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 小七度 m7",
      "B. 纯八度 P8",
      "C. 大二度 M2",
      "D. 大三度 M3"
    ],
    "answer": "A",
    "explain": "小七度（m7）= 10 个半音，根音 D",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-055",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m7",
      "root": "D",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 小七度 m7",
        "B. 纯八度 P8",
        "C. 大二度 M2",
        "D. 大三度 M3"
      ],
      "explain": "小七度（m7）= 10 个半音，根音 D",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 小三度 m3",
      "B. 纯五度 P5",
      "C. 大七度 M7",
      "D. 大六度 M6"
    ],
    "answer": "C",
    "explain": "大七度（M7）= 11 个半音，根音 G",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-056",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M7",
      "root": "G",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 小三度 m3",
        "B. 纯五度 P5",
        "C. 大七度 M7",
        "D. 大六度 M6"
      ],
      "explain": "大七度（M7）= 11 个半音，根音 G",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 大七度 M7",
      "B. 小三度 m3",
      "C. 纯八度 P8",
      "D. 三全音 TT"
    ],
    "answer": "A",
    "explain": "大七度（M7）= 11 个半音，根音 B",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-057",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M7",
      "root": "B",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 大七度 M7",
        "B. 小三度 m3",
        "C. 纯八度 P8",
        "D. 三全音 TT"
      ],
      "explain": "大七度（M7）= 11 个半音，根音 B",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 大二度 M2",
      "B. 大六度 M6",
      "C. 三全音 TT",
      "D. 大七度 M7"
    ],
    "answer": "D",
    "explain": "大七度（M7）= 11 个半音，根音 D",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-058",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M7",
      "root": "D",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 大二度 M2",
        "B. 大六度 M6",
        "C. 三全音 TT",
        "D. 大七度 M7"
      ],
      "explain": "大七度（M7）= 11 个半音，根音 D",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 小七度 m7",
      "B. 大七度 M7",
      "C. 纯八度 P8",
      "D. 大六度 M6"
    ],
    "answer": "B",
    "explain": "大七度（M7）= 11 个半音，根音 A",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-059",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M7",
      "root": "A",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 小七度 m7",
        "B. 大七度 M7",
        "C. 纯八度 P8",
        "D. 大六度 M6"
      ],
      "explain": "大七度（M7）= 11 个半音，根音 A",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 小二度 m2",
      "B. 大七度 M7",
      "C. 三全音 TT",
      "D. 小三度 m3"
    ],
    "answer": "B",
    "explain": "大七度（M7）= 11 个半音，根音 C",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-060",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M7",
      "root": "C",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 小二度 m2",
        "B. 大七度 M7",
        "C. 三全音 TT",
        "D. 小三度 m3"
      ],
      "explain": "大七度（M7）= 11 个半音，根音 C",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 小六度 m6",
      "B. 纯八度 P8",
      "C. 大六度 M6",
      "D. 大三度 M3"
    ],
    "answer": "B",
    "explain": "纯八度（P8）= 12 个半音，根音 E",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-061",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P8",
      "root": "E",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 小六度 m6",
        "B. 纯八度 P8",
        "C. 大六度 M6",
        "D. 大三度 M3"
      ],
      "explain": "纯八度（P8）= 12 个半音，根音 E",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 小三度 m3",
      "B. 大七度 M7",
      "C. 纯八度 P8",
      "D. 纯五度 P5"
    ],
    "answer": "C",
    "explain": "纯八度（P8）= 12 个半音，根音 B",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-062",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P8",
      "root": "B",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 小三度 m3",
        "B. 大七度 M7",
        "C. 纯八度 P8",
        "D. 纯五度 P5"
      ],
      "explain": "纯八度（P8）= 12 个半音，根音 B",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 大二度 M2",
      "B. 纯一度 P1",
      "C. 小七度 m7",
      "D. 纯八度 P8"
    ],
    "answer": "D",
    "explain": "纯八度（P8）= 12 个半音，根音 C",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-063",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P8",
      "root": "C",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 大二度 M2",
        "B. 纯一度 P1",
        "C. 小七度 m7",
        "D. 纯八度 P8"
      ],
      "explain": "纯八度（P8）= 12 个半音，根音 C",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 大七度 M7",
      "B. 纯八度 P8",
      "C. 纯五度 P5",
      "D. 小二度 m2"
    ],
    "answer": "B",
    "explain": "纯八度（P8）= 12 个半音，根音 F",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-064",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P8",
      "root": "F",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 大七度 M7",
        "B. 纯八度 P8",
        "C. 纯五度 P5",
        "D. 小二度 m2"
      ],
      "explain": "纯八度（P8）= 12 个半音，根音 F",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
    "options": [
      "A. 小六度 m6",
      "B. 纯八度 P8",
      "C. 小三度 m3",
      "D. 大三度 M3"
    ],
    "answer": "B",
    "explain": "纯八度（P8）= 12 个半音，根音 A",
    "tags": [
      "听音",
      "音程",
      "旋律上行"
    ],
    "source": "正规考试标准",
    "id": "00-065",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P8",
      "root": "A",
      "octave": 4,
      "mode": "melodic",
      "down": false,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段上行旋律音程，选择它的名称：",
      "options": [
        "A. 小六度 m6",
        "B. 纯八度 P8",
        "C. 小三度 m3",
        "D. 大三度 M3"
      ],
      "explain": "纯八度（P8）= 12 个半音，根音 A",
      "tags": [
        "听音",
        "音程",
        "旋律上行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 小二度 m2",
      "B. 纯一度 P1",
      "C. 小六度 m6",
      "D. 大二度 M2"
    ],
    "answer": "B",
    "explain": "纯一度（P1）下行，根音 B 到低 0 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-066",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P1",
      "root": "B",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 小二度 m2",
        "B. 纯一度 P1",
        "C. 小六度 m6",
        "D. 大二度 M2"
      ],
      "explain": "纯一度（P1）下行，根音 B 到低 0 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 纯一度 P1",
      "B. 小七度 m7",
      "C. 大三度 M3",
      "D. 大二度 M2"
    ],
    "answer": "A",
    "explain": "纯一度（P1）下行，根音 F 到低 0 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-067",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P1",
      "root": "F",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 纯一度 P1",
        "B. 小七度 m7",
        "C. 大三度 M3",
        "D. 大二度 M2"
      ],
      "explain": "纯一度（P1）下行，根音 F 到低 0 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 小三度 m3",
      "B. 纯五度 P5",
      "C. 小六度 m6",
      "D. 纯一度 P1"
    ],
    "answer": "D",
    "explain": "纯一度（P1）下行，根音 A 到低 0 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-068",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P1",
      "root": "A",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 小三度 m3",
        "B. 纯五度 P5",
        "C. 小六度 m6",
        "D. 纯一度 P1"
      ],
      "explain": "纯一度（P1）下行，根音 A 到低 0 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 纯一度 P1",
      "B. 大七度 M7",
      "C. 小七度 m7",
      "D. 大三度 M3"
    ],
    "answer": "A",
    "explain": "纯一度（P1）下行，根音 E 到低 0 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-069",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P1",
      "root": "E",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 纯一度 P1",
        "B. 大七度 M7",
        "C. 小七度 m7",
        "D. 大三度 M3"
      ],
      "explain": "纯一度（P1）下行，根音 E 到低 0 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 大七度 M7",
      "B. 纯八度 P8",
      "C. 小三度 m3",
      "D. 小二度 m2"
    ],
    "answer": "D",
    "explain": "小二度（m2）下行，根音 B 到低 1 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-070",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m2",
      "root": "B",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 大七度 M7",
        "B. 纯八度 P8",
        "C. 小三度 m3",
        "D. 小二度 m2"
      ],
      "explain": "小二度（m2）下行，根音 B 到低 1 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 纯四度 P4",
      "B. 纯五度 P5",
      "C. 小二度 m2",
      "D. 小三度 m3"
    ],
    "answer": "C",
    "explain": "小二度（m2）下行，根音 D 到低 1 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-071",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m2",
      "root": "D",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 纯四度 P4",
        "B. 纯五度 P5",
        "C. 小二度 m2",
        "D. 小三度 m3"
      ],
      "explain": "小二度（m2）下行，根音 D 到低 1 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 大二度 M2",
      "B. 纯一度 P1",
      "C. 小六度 m6",
      "D. 小二度 m2"
    ],
    "answer": "D",
    "explain": "小二度（m2）下行，根音 C 到低 1 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-072",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m2",
      "root": "C",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 大二度 M2",
        "B. 纯一度 P1",
        "C. 小六度 m6",
        "D. 小二度 m2"
      ],
      "explain": "小二度（m2）下行，根音 C 到低 1 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 小二度 m2",
      "B. 大三度 M3",
      "C. 纯五度 P5",
      "D. 纯八度 P8"
    ],
    "answer": "A",
    "explain": "小二度（m2）下行，根音 G 到低 1 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-073",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m2",
      "root": "G",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 小二度 m2",
        "B. 大三度 M3",
        "C. 纯五度 P5",
        "D. 纯八度 P8"
      ],
      "explain": "小二度（m2）下行，根音 G 到低 1 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 纯五度 P5",
      "B. 纯四度 P4",
      "C. 大二度 M2",
      "D. 大六度 M6"
    ],
    "answer": "C",
    "explain": "大二度（M2）下行，根音 A 到低 2 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-074",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M2",
      "root": "A",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 纯五度 P5",
        "B. 纯四度 P4",
        "C. 大二度 M2",
        "D. 大六度 M6"
      ],
      "explain": "大二度（M2）下行，根音 A 到低 2 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 纯四度 P4",
      "B. 大七度 M7",
      "C. 三全音 TT",
      "D. 大二度 M2"
    ],
    "answer": "D",
    "explain": "大二度（M2）下行，根音 B 到低 2 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-075",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M2",
      "root": "B",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 纯四度 P4",
        "B. 大七度 M7",
        "C. 三全音 TT",
        "D. 大二度 M2"
      ],
      "explain": "大二度（M2）下行，根音 B 到低 2 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 纯五度 P5",
      "B. 小三度 m3",
      "C. 小七度 m7",
      "D. 大二度 M2"
    ],
    "answer": "D",
    "explain": "大二度（M2）下行，根音 D 到低 2 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-076",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M2",
      "root": "D",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 纯五度 P5",
        "B. 小三度 m3",
        "C. 小七度 m7",
        "D. 大二度 M2"
      ],
      "explain": "大二度（M2）下行，根音 D 到低 2 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 小三度 m3",
      "B. 大二度 M2",
      "C. 纯五度 P5",
      "D. 小二度 m2"
    ],
    "answer": "B",
    "explain": "大二度（M2）下行，根音 C 到低 2 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-077",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M2",
      "root": "C",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 小三度 m3",
        "B. 大二度 M2",
        "C. 纯五度 P5",
        "D. 小二度 m2"
      ],
      "explain": "大二度（M2）下行，根音 C 到低 2 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 小六度 m6",
      "B. 纯四度 P4",
      "C. 纯五度 P5",
      "D. 小三度 m3"
    ],
    "answer": "D",
    "explain": "小三度（m3）下行，根音 B 到低 3 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-078",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m3",
      "root": "B",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 小六度 m6",
        "B. 纯四度 P4",
        "C. 纯五度 P5",
        "D. 小三度 m3"
      ],
      "explain": "小三度（m3）下行，根音 B 到低 3 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 小六度 m6",
      "B. 小三度 m3",
      "C. 三全音 TT",
      "D. 纯五度 P5"
    ],
    "answer": "B",
    "explain": "小三度（m3）下行，根音 F 到低 3 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-079",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m3",
      "root": "F",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 小六度 m6",
        "B. 小三度 m3",
        "C. 三全音 TT",
        "D. 纯五度 P5"
      ],
      "explain": "小三度（m3）下行，根音 F 到低 3 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 小二度 m2",
      "B. 大六度 M6",
      "C. 大二度 M2",
      "D. 小三度 m3"
    ],
    "answer": "D",
    "explain": "小三度（m3）下行，根音 C 到低 3 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-080",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m3",
      "root": "C",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 小二度 m2",
        "B. 大六度 M6",
        "C. 大二度 M2",
        "D. 小三度 m3"
      ],
      "explain": "小三度（m3）下行，根音 C 到低 3 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 大七度 M7",
      "B. 小二度 m2",
      "C. 小七度 m7",
      "D. 小三度 m3"
    ],
    "answer": "D",
    "explain": "小三度（m3）下行，根音 G 到低 3 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-081",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m3",
      "root": "G",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 大七度 M7",
        "B. 小二度 m2",
        "C. 小七度 m7",
        "D. 小三度 m3"
      ],
      "explain": "小三度（m3）下行，根音 G 到低 3 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 大二度 M2",
      "B. 纯五度 P5",
      "C. 小三度 m3",
      "D. 大三度 M3"
    ],
    "answer": "D",
    "explain": "大三度（M3）下行，根音 B 到低 4 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-082",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M3",
      "root": "B",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 大二度 M2",
        "B. 纯五度 P5",
        "C. 小三度 m3",
        "D. 大三度 M3"
      ],
      "explain": "大三度（M3）下行，根音 B 到低 4 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 纯五度 P5",
      "B. 纯四度 P4",
      "C. 大三度 M3",
      "D. 大二度 M2"
    ],
    "answer": "C",
    "explain": "大三度（M3）下行，根音 E 到低 4 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-083",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M3",
      "root": "E",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 纯五度 P5",
        "B. 纯四度 P4",
        "C. 大三度 M3",
        "D. 大二度 M2"
      ],
      "explain": "大三度（M3）下行，根音 E 到低 4 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 小七度 m7",
      "B. 大三度 M3",
      "C. 纯八度 P8",
      "D. 大七度 M7"
    ],
    "answer": "B",
    "explain": "大三度（M3）下行，根音 C 到低 4 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-084",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M3",
      "root": "C",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 小七度 m7",
        "B. 大三度 M3",
        "C. 纯八度 P8",
        "D. 大七度 M7"
      ],
      "explain": "大三度（M3）下行，根音 C 到低 4 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 纯八度 P8",
      "B. 小六度 m6",
      "C. 小二度 m2",
      "D. 大三度 M3"
    ],
    "answer": "D",
    "explain": "大三度（M3）下行，根音 D 到低 4 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-085",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M3",
      "root": "D",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 纯八度 P8",
        "B. 小六度 m6",
        "C. 小二度 m2",
        "D. 大三度 M3"
      ],
      "explain": "大三度（M3）下行，根音 D 到低 4 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 三全音 TT",
      "B. 纯四度 P4",
      "C. 小二度 m2",
      "D. 大六度 M6"
    ],
    "answer": "B",
    "explain": "纯四度（P4）下行，根音 G 到低 5 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-086",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P4",
      "root": "G",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 三全音 TT",
        "B. 纯四度 P4",
        "C. 小二度 m2",
        "D. 大六度 M6"
      ],
      "explain": "纯四度（P4）下行，根音 G 到低 5 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 小三度 m3",
      "B. 纯四度 P4",
      "C. 小七度 m7",
      "D. 小二度 m2"
    ],
    "answer": "B",
    "explain": "纯四度（P4）下行，根音 E 到低 5 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-087",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P4",
      "root": "E",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 小三度 m3",
        "B. 纯四度 P4",
        "C. 小七度 m7",
        "D. 小二度 m2"
      ],
      "explain": "纯四度（P4）下行，根音 E 到低 5 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 大七度 M7",
      "B. 纯一度 P1",
      "C. 纯四度 P4",
      "D. 三全音 TT"
    ],
    "answer": "C",
    "explain": "纯四度（P4）下行，根音 C 到低 5 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-088",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P4",
      "root": "C",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 大七度 M7",
        "B. 纯一度 P1",
        "C. 纯四度 P4",
        "D. 三全音 TT"
      ],
      "explain": "纯四度（P4）下行，根音 C 到低 5 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 纯五度 P5",
      "B. 大三度 M3",
      "C. 纯四度 P4",
      "D. 大六度 M6"
    ],
    "answer": "C",
    "explain": "纯四度（P4）下行，根音 A 到低 5 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-089",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P4",
      "root": "A",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 纯五度 P5",
        "B. 大三度 M3",
        "C. 纯四度 P4",
        "D. 大六度 M6"
      ],
      "explain": "纯四度（P4）下行，根音 A 到低 5 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 2,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 纯一度 P1",
      "B. 大七度 M7",
      "C. 小二度 m2",
      "D. 三全音 TT"
    ],
    "answer": "D",
    "explain": "三全音（TT）下行，根音 F 到低 6 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-090",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "TT",
      "root": "F",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 纯一度 P1",
        "B. 大七度 M7",
        "C. 小二度 m2",
        "D. 三全音 TT"
      ],
      "explain": "三全音（TT）下行，根音 F 到低 6 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 2,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 纯四度 P4",
      "B. 小七度 m7",
      "C. 大六度 M6",
      "D. 三全音 TT"
    ],
    "answer": "D",
    "explain": "三全音（TT）下行，根音 D 到低 6 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-091",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "TT",
      "root": "D",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 纯四度 P4",
        "B. 小七度 m7",
        "C. 大六度 M6",
        "D. 三全音 TT"
      ],
      "explain": "三全音（TT）下行，根音 D 到低 6 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 2,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 纯八度 P8",
      "B. 大三度 M3",
      "C. 小六度 m6",
      "D. 三全音 TT"
    ],
    "answer": "D",
    "explain": "三全音（TT）下行，根音 G 到低 6 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-092",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "TT",
      "root": "G",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 纯八度 P8",
        "B. 大三度 M3",
        "C. 小六度 m6",
        "D. 三全音 TT"
      ],
      "explain": "三全音（TT）下行，根音 G 到低 6 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 2,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 小二度 m2",
      "B. 小六度 m6",
      "C. 三全音 TT",
      "D. 纯八度 P8"
    ],
    "answer": "C",
    "explain": "三全音（TT）下行，根音 C 到低 6 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-093",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "TT",
      "root": "C",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 小二度 m2",
        "B. 小六度 m6",
        "C. 三全音 TT",
        "D. 纯八度 P8"
      ],
      "explain": "三全音（TT）下行，根音 C 到低 6 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 2,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 纯五度 P5",
      "B. 纯八度 P8",
      "C. 小二度 m2",
      "D. 大三度 M3"
    ],
    "answer": "A",
    "explain": "纯五度（P5）下行，根音 B 到低 7 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-094",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P5",
      "root": "B",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 纯五度 P5",
        "B. 纯八度 P8",
        "C. 小二度 m2",
        "D. 大三度 M3"
      ],
      "explain": "纯五度（P5）下行，根音 B 到低 7 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 2,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 纯五度 P5",
      "B. 纯八度 P8",
      "C. 小七度 m7",
      "D. 小六度 m6"
    ],
    "answer": "A",
    "explain": "纯五度（P5）下行，根音 G 到低 7 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-095",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P5",
      "root": "G",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 纯五度 P5",
        "B. 纯八度 P8",
        "C. 小七度 m7",
        "D. 小六度 m6"
      ],
      "explain": "纯五度（P5）下行，根音 G 到低 7 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 2,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 小七度 m7",
      "B. 纯五度 P5",
      "C. 纯八度 P8",
      "D. 大六度 M6"
    ],
    "answer": "B",
    "explain": "纯五度（P5）下行，根音 D 到低 7 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-096",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P5",
      "root": "D",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 小七度 m7",
        "B. 纯五度 P5",
        "C. 纯八度 P8",
        "D. 大六度 M6"
      ],
      "explain": "纯五度（P5）下行，根音 D 到低 7 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 2,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 小二度 m2",
      "B. 纯四度 P4",
      "C. 纯五度 P5",
      "D. 纯一度 P1"
    ],
    "answer": "C",
    "explain": "纯五度（P5）下行，根音 E 到低 7 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-097",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P5",
      "root": "E",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 小二度 m2",
        "B. 纯四度 P4",
        "C. 纯五度 P5",
        "D. 纯一度 P1"
      ],
      "explain": "纯五度（P5）下行，根音 E 到低 7 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 2,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 小六度 m6",
      "B. 大六度 M6",
      "C. 纯五度 P5",
      "D. 大七度 M7"
    ],
    "answer": "A",
    "explain": "小六度（m6）下行，根音 F 到低 8 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-098",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m6",
      "root": "F",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 小六度 m6",
        "B. 大六度 M6",
        "C. 纯五度 P5",
        "D. 大七度 M7"
      ],
      "explain": "小六度（m6）下行，根音 F 到低 8 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 2,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 纯八度 P8",
      "B. 纯四度 P4",
      "C. 小三度 m3",
      "D. 小六度 m6"
    ],
    "answer": "D",
    "explain": "小六度（m6）下行，根音 B 到低 8 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-099",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m6",
      "root": "B",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 纯八度 P8",
        "B. 纯四度 P4",
        "C. 小三度 m3",
        "D. 小六度 m6"
      ],
      "explain": "小六度（m6）下行，根音 B 到低 8 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 2,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 小二度 m2",
      "B. 纯八度 P8",
      "C. 小六度 m6",
      "D. 纯四度 P4"
    ],
    "answer": "C",
    "explain": "小六度（m6）下行，根音 A 到低 8 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-100",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m6",
      "root": "A",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 小二度 m2",
        "B. 纯八度 P8",
        "C. 小六度 m6",
        "D. 纯四度 P4"
      ],
      "explain": "小六度（m6）下行，根音 A 到低 8 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 2,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 小六度 m6",
      "B. 纯四度 P4",
      "C. 大七度 M7",
      "D. 纯五度 P5"
    ],
    "answer": "A",
    "explain": "小六度（m6）下行，根音 D 到低 8 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-101",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m6",
      "root": "D",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 小六度 m6",
        "B. 纯四度 P4",
        "C. 大七度 M7",
        "D. 纯五度 P5"
      ],
      "explain": "小六度（m6）下行，根音 D 到低 8 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 大二度 M2",
      "B. 纯五度 P5",
      "C. 小六度 m6",
      "D. 大六度 M6"
    ],
    "answer": "D",
    "explain": "大六度（M6）下行，根音 D 到低 9 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-102",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M6",
      "root": "D",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 大二度 M2",
        "B. 纯五度 P5",
        "C. 小六度 m6",
        "D. 大六度 M6"
      ],
      "explain": "大六度（M6）下行，根音 D 到低 9 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 大三度 M3",
      "B. 纯八度 P8",
      "C. 小三度 m3",
      "D. 大六度 M6"
    ],
    "answer": "D",
    "explain": "大六度（M6）下行，根音 B 到低 9 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-103",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M6",
      "root": "B",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 大三度 M3",
        "B. 纯八度 P8",
        "C. 小三度 m3",
        "D. 大六度 M6"
      ],
      "explain": "大六度（M6）下行，根音 B 到低 9 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 纯四度 P4",
      "B. 纯五度 P5",
      "C. 纯一度 P1",
      "D. 大六度 M6"
    ],
    "answer": "D",
    "explain": "大六度（M6）下行，根音 G 到低 9 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-104",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M6",
      "root": "G",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 纯四度 P4",
        "B. 纯五度 P5",
        "C. 纯一度 P1",
        "D. 大六度 M6"
      ],
      "explain": "大六度（M6）下行，根音 G 到低 9 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 纯五度 P5",
      "B. 小二度 m2",
      "C. 大六度 M6",
      "D. 大二度 M2"
    ],
    "answer": "C",
    "explain": "大六度（M6）下行，根音 E 到低 9 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-105",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M6",
      "root": "E",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 纯五度 P5",
        "B. 小二度 m2",
        "C. 大六度 M6",
        "D. 大二度 M2"
      ],
      "explain": "大六度（M6）下行，根音 E 到低 9 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 小七度 m7",
      "B. 大二度 M2",
      "C. 纯一度 P1",
      "D. 纯四度 P4"
    ],
    "answer": "A",
    "explain": "小七度（m7）下行，根音 B 到低 10 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-106",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m7",
      "root": "B",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 小七度 m7",
        "B. 大二度 M2",
        "C. 纯一度 P1",
        "D. 纯四度 P4"
      ],
      "explain": "小七度（m7）下行，根音 B 到低 10 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 小七度 m7",
      "B. 大三度 M3",
      "C. 纯八度 P8",
      "D. 大二度 M2"
    ],
    "answer": "A",
    "explain": "小七度（m7）下行，根音 C 到低 10 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-107",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m7",
      "root": "C",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 小七度 m7",
        "B. 大三度 M3",
        "C. 纯八度 P8",
        "D. 大二度 M2"
      ],
      "explain": "小七度（m7）下行，根音 C 到低 10 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 小二度 m2",
      "B. 小三度 m3",
      "C. 小七度 m7",
      "D. 大七度 M7"
    ],
    "answer": "C",
    "explain": "小七度（m7）下行，根音 F 到低 10 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-108",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m7",
      "root": "F",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 小二度 m2",
        "B. 小三度 m3",
        "C. 小七度 m7",
        "D. 大七度 M7"
      ],
      "explain": "小七度（m7）下行，根音 F 到低 10 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 三全音 TT",
      "B. 纯五度 P5",
      "C. 大二度 M2",
      "D. 小七度 m7"
    ],
    "answer": "D",
    "explain": "小七度（m7）下行，根音 A 到低 10 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-109",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m7",
      "root": "A",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 三全音 TT",
        "B. 纯五度 P5",
        "C. 大二度 M2",
        "D. 小七度 m7"
      ],
      "explain": "小七度（m7）下行，根音 A 到低 10 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 大三度 M3",
      "B. 纯四度 P4",
      "C. 大七度 M7",
      "D. 小三度 m3"
    ],
    "answer": "C",
    "explain": "大七度（M7）下行，根音 D 到低 11 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-110",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M7",
      "root": "D",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 大三度 M3",
        "B. 纯四度 P4",
        "C. 大七度 M7",
        "D. 小三度 m3"
      ],
      "explain": "大七度（M7）下行，根音 D 到低 11 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 纯四度 P4",
      "B. 大二度 M2",
      "C. 大七度 M7",
      "D. 大六度 M6"
    ],
    "answer": "C",
    "explain": "大七度（M7）下行，根音 G 到低 11 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-111",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M7",
      "root": "G",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 纯四度 P4",
        "B. 大二度 M2",
        "C. 大七度 M7",
        "D. 大六度 M6"
      ],
      "explain": "大七度（M7）下行，根音 G 到低 11 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 小三度 m3",
      "B. 纯四度 P4",
      "C. 小六度 m6",
      "D. 大七度 M7"
    ],
    "answer": "D",
    "explain": "大七度（M7）下行，根音 F 到低 11 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-112",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M7",
      "root": "F",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 小三度 m3",
        "B. 纯四度 P4",
        "C. 小六度 m6",
        "D. 大七度 M7"
      ],
      "explain": "大七度（M7）下行，根音 F 到低 11 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 小二度 m2",
      "B. 小七度 m7",
      "C. 大七度 M7",
      "D. 纯八度 P8"
    ],
    "answer": "C",
    "explain": "大七度（M7）下行，根音 A 到低 11 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-113",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M7",
      "root": "A",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 小二度 m2",
        "B. 小七度 m7",
        "C. 大七度 M7",
        "D. 纯八度 P8"
      ],
      "explain": "大七度（M7）下行，根音 A 到低 11 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 小六度 m6",
      "B. 大三度 M3",
      "C. 三全音 TT",
      "D. 纯八度 P8"
    ],
    "answer": "D",
    "explain": "纯八度（P8）下行，根音 A 到低 12 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-114",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P8",
      "root": "A",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 小六度 m6",
        "B. 大三度 M3",
        "C. 三全音 TT",
        "D. 纯八度 P8"
      ],
      "explain": "纯八度（P8）下行，根音 A 到低 12 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 大七度 M7",
      "B. 纯四度 P4",
      "C. 纯八度 P8",
      "D. 纯一度 P1"
    ],
    "answer": "C",
    "explain": "纯八度（P8）下行，根音 C 到低 12 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-115",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P8",
      "root": "C",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 大七度 M7",
        "B. 纯四度 P4",
        "C. 纯八度 P8",
        "D. 纯一度 P1"
      ],
      "explain": "纯八度（P8）下行，根音 C 到低 12 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 大二度 M2",
      "B. 纯八度 P8",
      "C. 小二度 m2",
      "D. 三全音 TT"
    ],
    "answer": "B",
    "explain": "纯八度（P8）下行，根音 D 到低 12 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-116",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P8",
      "root": "D",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 大二度 M2",
        "B. 纯八度 P8",
        "C. 小二度 m2",
        "D. 三全音 TT"
      ],
      "explain": "纯八度（P8）下行，根音 D 到低 12 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
    "options": [
      "A. 大二度 M2",
      "B. 纯八度 P8",
      "C. 大七度 M7",
      "D. 大三度 M3"
    ],
    "answer": "B",
    "explain": "纯八度（P8）下行，根音 B 到低 12 半音",
    "tags": [
      "听音",
      "音程",
      "旋律下行"
    ],
    "source": "正规考试标准",
    "id": "00-117",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P8",
      "root": "B",
      "octave": 4,
      "mode": "melodic",
      "down": true,
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段下行旋律音程，选择它的名称：",
      "options": [
        "A. 大二度 M2",
        "B. 纯八度 P8",
        "C. 大七度 M7",
        "D. 大三度 M3"
      ],
      "explain": "纯八度（P8）下行，根音 B 到低 12 半音",
      "tags": [
        "听音",
        "音程",
        "旋律下行"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 大六度 M6",
      "B. 小三度 m3",
      "C. 纯一度 P1",
      "D. 三全音 TT"
    ],
    "answer": "C",
    "explain": "纯一度（P1）同时发声，0 个半音距离，根音 B",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-118",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P1",
      "root": "B",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 大六度 M6",
        "B. 小三度 m3",
        "C. 纯一度 P1",
        "D. 三全音 TT"
      ],
      "explain": "纯一度（P1）同时发声，0 个半音距离，根音 B",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 大二度 M2",
      "B. 大三度 M3",
      "C. 纯一度 P1",
      "D. 大六度 M6"
    ],
    "answer": "C",
    "explain": "纯一度（P1）同时发声，0 个半音距离，根音 A",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-119",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P1",
      "root": "A",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 大二度 M2",
        "B. 大三度 M3",
        "C. 纯一度 P1",
        "D. 大六度 M6"
      ],
      "explain": "纯一度（P1）同时发声，0 个半音距离，根音 A",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 小七度 m7",
      "B. 纯一度 P1",
      "C. 三全音 TT",
      "D. 纯八度 P8"
    ],
    "answer": "B",
    "explain": "纯一度（P1）同时发声，0 个半音距离，根音 G",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-120",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P1",
      "root": "G",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 小七度 m7",
        "B. 纯一度 P1",
        "C. 三全音 TT",
        "D. 纯八度 P8"
      ],
      "explain": "纯一度（P1）同时发声，0 个半音距离，根音 G",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 三全音 TT",
      "B. 小七度 m7",
      "C. 小三度 m3",
      "D. 纯一度 P1"
    ],
    "answer": "D",
    "explain": "纯一度（P1）同时发声，0 个半音距离，根音 D",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-121",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P1",
      "root": "D",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 三全音 TT",
        "B. 小七度 m7",
        "C. 小三度 m3",
        "D. 纯一度 P1"
      ],
      "explain": "纯一度（P1）同时发声，0 个半音距离，根音 D",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 纯八度 P8",
      "B. 小七度 m7",
      "C. 小二度 m2",
      "D. 纯五度 P5"
    ],
    "answer": "C",
    "explain": "小二度（m2）同时发声，1 个半音距离，根音 B",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-122",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m2",
      "root": "B",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 纯八度 P8",
        "B. 小七度 m7",
        "C. 小二度 m2",
        "D. 纯五度 P5"
      ],
      "explain": "小二度（m2）同时发声，1 个半音距离，根音 B",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 小二度 m2",
      "B. 纯五度 P5",
      "C. 纯四度 P4",
      "D. 三全音 TT"
    ],
    "answer": "A",
    "explain": "小二度（m2）同时发声，1 个半音距离，根音 C",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-123",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m2",
      "root": "C",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 小二度 m2",
        "B. 纯五度 P5",
        "C. 纯四度 P4",
        "D. 三全音 TT"
      ],
      "explain": "小二度（m2）同时发声，1 个半音距离，根音 C",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 大六度 M6",
      "B. 小二度 m2",
      "C. 纯四度 P4",
      "D. 小三度 m3"
    ],
    "answer": "B",
    "explain": "小二度（m2）同时发声，1 个半音距离，根音 F",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-124",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m2",
      "root": "F",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 大六度 M6",
        "B. 小二度 m2",
        "C. 纯四度 P4",
        "D. 小三度 m3"
      ],
      "explain": "小二度（m2）同时发声，1 个半音距离，根音 F",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 小二度 m2",
      "B. 小七度 m7",
      "C. 大六度 M6",
      "D. 大七度 M7"
    ],
    "answer": "A",
    "explain": "小二度（m2）同时发声，1 个半音距离，根音 G",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-125",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m2",
      "root": "G",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 小二度 m2",
        "B. 小七度 m7",
        "C. 大六度 M6",
        "D. 大七度 M7"
      ],
      "explain": "小二度（m2）同时发声，1 个半音距离，根音 G",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 小二度 m2",
      "B. 大二度 M2",
      "C. 三全音 TT",
      "D. 纯八度 P8"
    ],
    "answer": "B",
    "explain": "大二度（M2）同时发声，2 个半音距离，根音 B",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-126",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M2",
      "root": "B",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 小二度 m2",
        "B. 大二度 M2",
        "C. 三全音 TT",
        "D. 纯八度 P8"
      ],
      "explain": "大二度（M2）同时发声，2 个半音距离，根音 B",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 大二度 M2",
      "B. 纯五度 P5",
      "C. 纯八度 P8",
      "D. 大三度 M3"
    ],
    "answer": "A",
    "explain": "大二度（M2）同时发声，2 个半音距离，根音 E",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-127",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M2",
      "root": "E",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 大二度 M2",
        "B. 纯五度 P5",
        "C. 纯八度 P8",
        "D. 大三度 M3"
      ],
      "explain": "大二度（M2）同时发声，2 个半音距离，根音 E",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 大二度 M2",
      "B. 纯五度 P5",
      "C. 三全音 TT",
      "D. 小六度 m6"
    ],
    "answer": "A",
    "explain": "大二度（M2）同时发声，2 个半音距离，根音 C",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-128",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M2",
      "root": "C",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 大二度 M2",
        "B. 纯五度 P5",
        "C. 三全音 TT",
        "D. 小六度 m6"
      ],
      "explain": "大二度（M2）同时发声，2 个半音距离，根音 C",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 大二度 M2",
      "B. 大七度 M7",
      "C. 三全音 TT",
      "D. 纯一度 P1"
    ],
    "answer": "A",
    "explain": "大二度（M2）同时发声，2 个半音距离，根音 A",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-129",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M2",
      "root": "A",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 大二度 M2",
        "B. 大七度 M7",
        "C. 三全音 TT",
        "D. 纯一度 P1"
      ],
      "explain": "大二度（M2）同时发声，2 个半音距离，根音 A",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 纯五度 P5",
      "B. 小三度 m3",
      "C. 小二度 m2",
      "D. 纯八度 P8"
    ],
    "answer": "B",
    "explain": "小三度（m3）同时发声，3 个半音距离，根音 D",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-130",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m3",
      "root": "D",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 纯五度 P5",
        "B. 小三度 m3",
        "C. 小二度 m2",
        "D. 纯八度 P8"
      ],
      "explain": "小三度（m3）同时发声，3 个半音距离，根音 D",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 大二度 M2",
      "B. 小三度 m3",
      "C. 纯一度 P1",
      "D. 纯五度 P5"
    ],
    "answer": "B",
    "explain": "小三度（m3）同时发声，3 个半音距离，根音 F",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-131",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m3",
      "root": "F",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 大二度 M2",
        "B. 小三度 m3",
        "C. 纯一度 P1",
        "D. 纯五度 P5"
      ],
      "explain": "小三度（m3）同时发声，3 个半音距离，根音 F",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 小二度 m2",
      "B. 小三度 m3",
      "C. 大二度 M2",
      "D. 纯八度 P8"
    ],
    "answer": "B",
    "explain": "小三度（m3）同时发声，3 个半音距离，根音 C",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-132",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m3",
      "root": "C",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 小二度 m2",
        "B. 小三度 m3",
        "C. 大二度 M2",
        "D. 纯八度 P8"
      ],
      "explain": "小三度（m3）同时发声，3 个半音距离，根音 C",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 小三度 m3",
      "B. 小二度 m2",
      "C. 大七度 M7",
      "D. 纯一度 P1"
    ],
    "answer": "A",
    "explain": "小三度（m3）同时发声，3 个半音距离，根音 A",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-133",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m3",
      "root": "A",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 小三度 m3",
        "B. 小二度 m2",
        "C. 大七度 M7",
        "D. 纯一度 P1"
      ],
      "explain": "小三度（m3）同时发声，3 个半音距离，根音 A",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 大三度 M3",
      "B. 小七度 m7",
      "C. 纯四度 P4",
      "D. 大二度 M2"
    ],
    "answer": "A",
    "explain": "大三度（M3）同时发声，4 个半音距离，根音 F",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-134",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M3",
      "root": "F",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 大三度 M3",
        "B. 小七度 m7",
        "C. 纯四度 P4",
        "D. 大二度 M2"
      ],
      "explain": "大三度（M3）同时发声，4 个半音距离，根音 F",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 大三度 M3",
      "B. 小六度 m6",
      "C. 纯八度 P8",
      "D. 小三度 m3"
    ],
    "answer": "A",
    "explain": "大三度（M3）同时发声，4 个半音距离，根音 B",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-135",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M3",
      "root": "B",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 大三度 M3",
        "B. 小六度 m6",
        "C. 纯八度 P8",
        "D. 小三度 m3"
      ],
      "explain": "大三度（M3）同时发声，4 个半音距离，根音 B",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 纯八度 P8",
      "B. 大三度 M3",
      "C. 纯五度 P5",
      "D. 大七度 M7"
    ],
    "answer": "B",
    "explain": "大三度（M3）同时发声，4 个半音距离，根音 G",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-136",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M3",
      "root": "G",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 纯八度 P8",
        "B. 大三度 M3",
        "C. 纯五度 P5",
        "D. 大七度 M7"
      ],
      "explain": "大三度（M3）同时发声，4 个半音距离，根音 G",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 大三度 M3",
      "B. 大二度 M2",
      "C. 小七度 m7",
      "D. 三全音 TT"
    ],
    "answer": "A",
    "explain": "大三度（M3）同时发声，4 个半音距离，根音 D",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-137",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M3",
      "root": "D",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 大三度 M3",
        "B. 大二度 M2",
        "C. 小七度 m7",
        "D. 三全音 TT"
      ],
      "explain": "大三度（M3）同时发声，4 个半音距离，根音 D",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 纯四度 P4",
      "B. 大三度 M3",
      "C. 三全音 TT",
      "D. 小六度 m6"
    ],
    "answer": "A",
    "explain": "纯四度（P4）同时发声，5 个半音距离，根音 D",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-138",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P4",
      "root": "D",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 纯四度 P4",
        "B. 大三度 M3",
        "C. 三全音 TT",
        "D. 小六度 m6"
      ],
      "explain": "纯四度（P4）同时发声，5 个半音距离，根音 D",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 大六度 M6",
      "B. 纯四度 P4",
      "C. 小六度 m6",
      "D. 大三度 M3"
    ],
    "answer": "B",
    "explain": "纯四度（P4）同时发声，5 个半音距离，根音 C",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-139",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P4",
      "root": "C",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 大六度 M6",
        "B. 纯四度 P4",
        "C. 小六度 m6",
        "D. 大三度 M3"
      ],
      "explain": "纯四度（P4）同时发声，5 个半音距离，根音 C",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 纯四度 P4",
      "B. 大六度 M6",
      "C. 纯八度 P8",
      "D. 小二度 m2"
    ],
    "answer": "A",
    "explain": "纯四度（P4）同时发声，5 个半音距离，根音 A",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-140",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P4",
      "root": "A",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 纯四度 P4",
        "B. 大六度 M6",
        "C. 纯八度 P8",
        "D. 小二度 m2"
      ],
      "explain": "纯四度（P4）同时发声，5 个半音距离，根音 A",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 小二度 m2",
      "B. 小六度 m6",
      "C. 纯一度 P1",
      "D. 纯四度 P4"
    ],
    "answer": "D",
    "explain": "纯四度（P4）同时发声，5 个半音距离，根音 G",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-141",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P4",
      "root": "G",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 小二度 m2",
        "B. 小六度 m6",
        "C. 纯一度 P1",
        "D. 纯四度 P4"
      ],
      "explain": "纯四度（P4）同时发声，5 个半音距离，根音 G",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 2,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 大六度 M6",
      "B. 小二度 m2",
      "C. 三全音 TT",
      "D. 纯四度 P4"
    ],
    "answer": "C",
    "explain": "三全音（TT）同时发声，6 个半音距离，根音 E",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-142",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "TT",
      "root": "E",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 大六度 M6",
        "B. 小二度 m2",
        "C. 三全音 TT",
        "D. 纯四度 P4"
      ],
      "explain": "三全音（TT）同时发声，6 个半音距离，根音 E",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 2,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 三全音 TT",
      "B. 大三度 M3",
      "C. 小三度 m3",
      "D. 大七度 M7"
    ],
    "answer": "A",
    "explain": "三全音（TT）同时发声，6 个半音距离，根音 A",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-143",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "TT",
      "root": "A",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 三全音 TT",
        "B. 大三度 M3",
        "C. 小三度 m3",
        "D. 大七度 M7"
      ],
      "explain": "三全音（TT）同时发声，6 个半音距离，根音 A",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 2,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 大七度 M7",
      "B. 纯八度 P8",
      "C. 三全音 TT",
      "D. 纯五度 P5"
    ],
    "answer": "C",
    "explain": "三全音（TT）同时发声，6 个半音距离，根音 B",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-144",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "TT",
      "root": "B",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 大七度 M7",
        "B. 纯八度 P8",
        "C. 三全音 TT",
        "D. 纯五度 P5"
      ],
      "explain": "三全音（TT）同时发声，6 个半音距离，根音 B",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 2,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 小六度 m6",
      "B. 大三度 M3",
      "C. 三全音 TT",
      "D. 大二度 M2"
    ],
    "answer": "C",
    "explain": "三全音（TT）同时发声，6 个半音距离，根音 C",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-145",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "TT",
      "root": "C",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 小六度 m6",
        "B. 大三度 M3",
        "C. 三全音 TT",
        "D. 大二度 M2"
      ],
      "explain": "三全音（TT）同时发声，6 个半音距离，根音 C",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 2,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 大七度 M7",
      "B. 纯五度 P5",
      "C. 纯八度 P8",
      "D. 大三度 M3"
    ],
    "answer": "B",
    "explain": "纯五度（P5）同时发声，7 个半音距离，根音 F",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-146",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P5",
      "root": "F",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 大七度 M7",
        "B. 纯五度 P5",
        "C. 纯八度 P8",
        "D. 大三度 M3"
      ],
      "explain": "纯五度（P5）同时发声，7 个半音距离，根音 F",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 2,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 大三度 M3",
      "B. 大六度 M6",
      "C. 三全音 TT",
      "D. 纯五度 P5"
    ],
    "answer": "D",
    "explain": "纯五度（P5）同时发声，7 个半音距离，根音 E",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-147",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P5",
      "root": "E",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 大三度 M3",
        "B. 大六度 M6",
        "C. 三全音 TT",
        "D. 纯五度 P5"
      ],
      "explain": "纯五度（P5）同时发声，7 个半音距离，根音 E",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 2,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 小七度 m7",
      "B. 大二度 M2",
      "C. 纯五度 P5",
      "D. 大六度 M6"
    ],
    "answer": "C",
    "explain": "纯五度（P5）同时发声，7 个半音距离，根音 C",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-148",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P5",
      "root": "C",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 小七度 m7",
        "B. 大二度 M2",
        "C. 纯五度 P5",
        "D. 大六度 M6"
      ],
      "explain": "纯五度（P5）同时发声，7 个半音距离，根音 C",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 2,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 大二度 M2",
      "B. 小七度 m7",
      "C. 大六度 M6",
      "D. 纯五度 P5"
    ],
    "answer": "D",
    "explain": "纯五度（P5）同时发声，7 个半音距离，根音 B",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-149",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P5",
      "root": "B",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 大二度 M2",
        "B. 小七度 m7",
        "C. 大六度 M6",
        "D. 纯五度 P5"
      ],
      "explain": "纯五度（P5）同时发声，7 个半音距离，根音 B",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 2,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 三全音 TT",
      "B. 小六度 m6",
      "C. 大三度 M3",
      "D. 纯五度 P5"
    ],
    "answer": "B",
    "explain": "小六度（m6）同时发声，8 个半音距离，根音 D",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-150",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m6",
      "root": "D",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 三全音 TT",
        "B. 小六度 m6",
        "C. 大三度 M3",
        "D. 纯五度 P5"
      ],
      "explain": "小六度（m6）同时发声，8 个半音距离，根音 D",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 2,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 三全音 TT",
      "B. 小六度 m6",
      "C. 大三度 M3",
      "D. 小二度 m2"
    ],
    "answer": "B",
    "explain": "小六度（m6）同时发声，8 个半音距离，根音 B",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-151",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m6",
      "root": "B",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 三全音 TT",
        "B. 小六度 m6",
        "C. 大三度 M3",
        "D. 小二度 m2"
      ],
      "explain": "小六度（m6）同时发声，8 个半音距离，根音 B",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 2,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 大二度 M2",
      "B. 三全音 TT",
      "C. 小六度 m6",
      "D. 纯一度 P1"
    ],
    "answer": "C",
    "explain": "小六度（m6）同时发声，8 个半音距离，根音 C",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-152",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m6",
      "root": "C",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 大二度 M2",
        "B. 三全音 TT",
        "C. 小六度 m6",
        "D. 纯一度 P1"
      ],
      "explain": "小六度（m6）同时发声，8 个半音距离，根音 C",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 2,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 小六度 m6",
      "B. 大七度 M7",
      "C. 大六度 M6",
      "D. 小三度 m3"
    ],
    "answer": "A",
    "explain": "小六度（m6）同时发声，8 个半音距离，根音 F",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-153",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m6",
      "root": "F",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 小六度 m6",
        "B. 大七度 M7",
        "C. 大六度 M6",
        "D. 小三度 m3"
      ],
      "explain": "小六度（m6）同时发声，8 个半音距离，根音 F",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 大六度 M6",
      "B. 纯五度 P5",
      "C. 小七度 m7",
      "D. 大二度 M2"
    ],
    "answer": "A",
    "explain": "大六度（M6）同时发声，9 个半音距离，根音 B",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-154",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M6",
      "root": "B",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 大六度 M6",
        "B. 纯五度 P5",
        "C. 小七度 m7",
        "D. 大二度 M2"
      ],
      "explain": "大六度（M6）同时发声，9 个半音距离，根音 B",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 纯五度 P5",
      "B. 小三度 m3",
      "C. 大三度 M3",
      "D. 大六度 M6"
    ],
    "answer": "D",
    "explain": "大六度（M6）同时发声，9 个半音距离，根音 E",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-155",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M6",
      "root": "E",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 纯五度 P5",
        "B. 小三度 m3",
        "C. 大三度 M3",
        "D. 大六度 M6"
      ],
      "explain": "大六度（M6）同时发声，9 个半音距离，根音 E",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 大六度 M6",
      "B. 纯五度 P5",
      "C. 三全音 TT",
      "D. 纯八度 P8"
    ],
    "answer": "A",
    "explain": "大六度（M6）同时发声，9 个半音距离，根音 G",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-156",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M6",
      "root": "G",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 大六度 M6",
        "B. 纯五度 P5",
        "C. 三全音 TT",
        "D. 纯八度 P8"
      ],
      "explain": "大六度（M6）同时发声，9 个半音距离，根音 G",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 大六度 M6",
      "B. 小二度 m2",
      "C. 小六度 m6",
      "D. 纯一度 P1"
    ],
    "answer": "A",
    "explain": "大六度（M6）同时发声，9 个半音距离，根音 D",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-157",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M6",
      "root": "D",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 大六度 M6",
        "B. 小二度 m2",
        "C. 小六度 m6",
        "D. 纯一度 P1"
      ],
      "explain": "大六度（M6）同时发声，9 个半音距离，根音 D",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 小七度 m7",
      "B. 纯四度 P4",
      "C. 大三度 M3",
      "D. 小六度 m6"
    ],
    "answer": "A",
    "explain": "小七度（m7）同时发声，10 个半音距离，根音 A",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-158",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m7",
      "root": "A",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 小七度 m7",
        "B. 纯四度 P4",
        "C. 大三度 M3",
        "D. 小六度 m6"
      ],
      "explain": "小七度（m7）同时发声，10 个半音距离，根音 A",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 纯八度 P8",
      "B. 小七度 m7",
      "C. 大七度 M7",
      "D. 大二度 M2"
    ],
    "answer": "B",
    "explain": "小七度（m7）同时发声，10 个半音距离，根音 E",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-159",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m7",
      "root": "E",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 纯八度 P8",
        "B. 小七度 m7",
        "C. 大七度 M7",
        "D. 大二度 M2"
      ],
      "explain": "小七度（m7）同时发声，10 个半音距离，根音 E",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 纯八度 P8",
      "B. 小二度 m2",
      "C. 小七度 m7",
      "D. 纯四度 P4"
    ],
    "answer": "C",
    "explain": "小七度（m7）同时发声，10 个半音距离，根音 G",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-160",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m7",
      "root": "G",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 纯八度 P8",
        "B. 小二度 m2",
        "C. 小七度 m7",
        "D. 纯四度 P4"
      ],
      "explain": "小七度（m7）同时发声，10 个半音距离，根音 G",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 小六度 m6",
      "B. 小三度 m3",
      "C. 小七度 m7",
      "D. 大七度 M7"
    ],
    "answer": "C",
    "explain": "小七度（m7）同时发声，10 个半音距离，根音 D",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-161",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "m7",
      "root": "D",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 小六度 m6",
        "B. 小三度 m3",
        "C. 小七度 m7",
        "D. 大七度 M7"
      ],
      "explain": "小七度（m7）同时发声，10 个半音距离，根音 D",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 大三度 M3",
      "B. 大七度 M7",
      "C. 纯五度 P5",
      "D. 小二度 m2"
    ],
    "answer": "B",
    "explain": "大七度（M7）同时发声，11 个半音距离，根音 C",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-162",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M7",
      "root": "C",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 大三度 M3",
        "B. 大七度 M7",
        "C. 纯五度 P5",
        "D. 小二度 m2"
      ],
      "explain": "大七度（M7）同时发声，11 个半音距离，根音 C",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 小七度 m7",
      "B. 大七度 M7",
      "C. 小三度 m3",
      "D. 大二度 M2"
    ],
    "answer": "B",
    "explain": "大七度（M7）同时发声，11 个半音距离，根音 F",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-163",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M7",
      "root": "F",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 小七度 m7",
        "B. 大七度 M7",
        "C. 小三度 m3",
        "D. 大二度 M2"
      ],
      "explain": "大七度（M7）同时发声，11 个半音距离，根音 F",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 大七度 M7",
      "B. 纯四度 P4",
      "C. 大三度 M3",
      "D. 纯五度 P5"
    ],
    "answer": "A",
    "explain": "大七度（M7）同时发声，11 个半音距离，根音 A",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-164",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M7",
      "root": "A",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 大七度 M7",
        "B. 纯四度 P4",
        "C. 大三度 M3",
        "D. 纯五度 P5"
      ],
      "explain": "大七度（M7）同时发声，11 个半音距离，根音 A",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 大七度 M7",
      "B. 小二度 m2",
      "C. 大六度 M6",
      "D. 纯五度 P5"
    ],
    "answer": "A",
    "explain": "大七度（M7）同时发声，11 个半音距离，根音 D",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-165",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "M7",
      "root": "D",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 大七度 M7",
        "B. 小二度 m2",
        "C. 大六度 M6",
        "D. 纯五度 P5"
      ],
      "explain": "大七度（M7）同时发声，11 个半音距离，根音 D",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 纯八度 P8",
      "B. 大二度 M2",
      "C. 大三度 M3",
      "D. 纯一度 P1"
    ],
    "answer": "A",
    "explain": "纯八度（P8）同时发声，12 个半音距离，根音 A",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-166",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P8",
      "root": "A",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 纯八度 P8",
        "B. 大二度 M2",
        "C. 大三度 M3",
        "D. 纯一度 P1"
      ],
      "explain": "纯八度（P8）同时发声，12 个半音距离，根音 A",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 大六度 M6",
      "B. 纯八度 P8",
      "C. 大三度 M3",
      "D. 纯五度 P5"
    ],
    "answer": "B",
    "explain": "纯八度（P8）同时发声，12 个半音距离，根音 F",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-167",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P8",
      "root": "F",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 大六度 M6",
        "B. 纯八度 P8",
        "C. 大三度 M3",
        "D. 纯五度 P5"
      ],
      "explain": "纯八度（P8）同时发声，12 个半音距离，根音 F",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 小六度 m6",
      "B. 大七度 M7",
      "C. 大三度 M3",
      "D. 纯八度 P8"
    ],
    "answer": "D",
    "explain": "纯八度（P8）同时发声，12 个半音距离，根音 D",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-168",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P8",
      "root": "D",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 小六度 m6",
        "B. 大七度 M7",
        "C. 大三度 M3",
        "D. 纯八度 P8"
      ],
      "explain": "纯八度（P8）同时发声，12 个半音距离，根音 D",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "interval",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
    "options": [
      "A. 小七度 m7",
      "B. 纯八度 P8",
      "C. 三全音 TT",
      "D. 小二度 m2"
    ],
    "answer": "B",
    "explain": "纯八度（P8）同时发声，12 个半音距离，根音 E",
    "tags": [
      "听音",
      "音程",
      "和声"
    ],
    "source": "正规考试标准",
    "id": "00-169",
    "chapter": 0,
    "audio": {
      "kind": "interval",
      "interval": "P8",
      "root": "E",
      "octave": 4,
      "mode": "block",
      "duration": 1.5
    },
    "en": {
      "stem": "听音训练：播放一段和声音程（两音同时响），选择它的名称：",
      "options": [
        "A. 小七度 m7",
        "B. 纯八度 P8",
        "C. 三全音 TT",
        "D. 小二度 m2"
      ],
      "explain": "纯八度（P8）同时发声，12 个半音距离，根音 E",
      "tags": [
        "听音",
        "音程",
        "和声"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一个三和弦，选择它的性质：",
    "options": [
      "A. 减三和弦",
      "B. 增三和弦",
      "C. 小三和弦",
      "D. 大三和弦"
    ],
    "answer": "D",
    "explain": "A:maj → 大三和弦，原位（根音最低）",
    "tags": [
      "听音",
      "和弦",
      "三和弦",
      "原位"
    ],
    "source": "正规考试标准",
    "id": "00-170",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "A:maj",
      "mode": "block",
      "duration": 1.8
    },
    "en": {
      "stem": "听音训练：播放一个三和弦，选择它的性质：",
      "options": [
        "A. 减三和弦",
        "B. 增三和弦",
        "C. 小三和弦",
        "D. 大三和弦"
      ],
      "explain": "A:maj → 大三和弦，原位（根音最低）",
      "tags": [
        "听音",
        "和弦",
        "三和弦",
        "原位"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一个三和弦，选择它的性质：",
    "options": [
      "A. 大三和弦",
      "B. 小三和弦",
      "C. 增三和弦",
      "D. 减三和弦"
    ],
    "answer": "A",
    "explain": "B:maj → 大三和弦，原位（根音最低）",
    "tags": [
      "听音",
      "和弦",
      "三和弦",
      "原位"
    ],
    "source": "正规考试标准",
    "id": "00-171",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "B:maj",
      "mode": "block",
      "duration": 1.8
    },
    "en": {
      "stem": "听音训练：播放一个三和弦，选择它的性质：",
      "options": [
        "A. 大三和弦",
        "B. 小三和弦",
        "C. 增三和弦",
        "D. 减三和弦"
      ],
      "explain": "B:maj → 大三和弦，原位（根音最低）",
      "tags": [
        "听音",
        "和弦",
        "三和弦",
        "原位"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一个三和弦，选择它的性质：",
    "options": [
      "A. 大三和弦",
      "B. 减三和弦",
      "C. 小三和弦",
      "D. 增三和弦"
    ],
    "answer": "A",
    "explain": "C:maj → 大三和弦，原位（根音最低）",
    "tags": [
      "听音",
      "和弦",
      "三和弦",
      "原位"
    ],
    "source": "正规考试标准",
    "id": "00-172",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "C:maj",
      "mode": "block",
      "duration": 1.8
    },
    "en": {
      "stem": "听音训练：播放一个三和弦，选择它的性质：",
      "options": [
        "A. 大三和弦",
        "B. 减三和弦",
        "C. 小三和弦",
        "D. 增三和弦"
      ],
      "explain": "C:maj → 大三和弦，原位（根音最低）",
      "tags": [
        "听音",
        "和弦",
        "三和弦",
        "原位"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一个三和弦，选择它的性质：",
    "options": [
      "A. 小三和弦",
      "B. 增三和弦",
      "C. 大三和弦",
      "D. 减三和弦"
    ],
    "answer": "C",
    "explain": "F:maj → 大三和弦，原位（根音最低）",
    "tags": [
      "听音",
      "和弦",
      "三和弦",
      "原位"
    ],
    "source": "正规考试标准",
    "id": "00-173",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "F:maj",
      "mode": "block",
      "duration": 1.8
    },
    "en": {
      "stem": "听音训练：播放一个三和弦，选择它的性质：",
      "options": [
        "A. 小三和弦",
        "B. 增三和弦",
        "C. 大三和弦",
        "D. 减三和弦"
      ],
      "explain": "F:maj → 大三和弦，原位（根音最低）",
      "tags": [
        "听音",
        "和弦",
        "三和弦",
        "原位"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一个三和弦，选择它的性质：",
    "options": [
      "A. 大三和弦",
      "B. 减三和弦",
      "C. 增三和弦",
      "D. 小三和弦"
    ],
    "answer": "A",
    "explain": "E:maj → 大三和弦，原位（根音最低）",
    "tags": [
      "听音",
      "和弦",
      "三和弦",
      "原位"
    ],
    "source": "正规考试标准",
    "id": "00-174",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "E:maj",
      "mode": "block",
      "duration": 1.8
    },
    "en": {
      "stem": "听音训练：播放一个三和弦，选择它的性质：",
      "options": [
        "A. 大三和弦",
        "B. 减三和弦",
        "C. 增三和弦",
        "D. 小三和弦"
      ],
      "explain": "E:maj → 大三和弦，原位（根音最低）",
      "tags": [
        "听音",
        "和弦",
        "三和弦",
        "原位"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一个三和弦，选择它的性质：",
    "options": [
      "A. 增三和弦",
      "B. 减三和弦",
      "C. 小三和弦",
      "D. 大三和弦"
    ],
    "answer": "C",
    "explain": "D:min → 小三和弦，原位（根音最低）",
    "tags": [
      "听音",
      "和弦",
      "三和弦",
      "原位"
    ],
    "source": "正规考试标准",
    "id": "00-175",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "D:min",
      "mode": "block",
      "duration": 1.8
    },
    "en": {
      "stem": "听音训练：播放一个三和弦，选择它的性质：",
      "options": [
        "A. 增三和弦",
        "B. 减三和弦",
        "C. 小三和弦",
        "D. 大三和弦"
      ],
      "explain": "D:min → 小三和弦，原位（根音最低）",
      "tags": [
        "听音",
        "和弦",
        "三和弦",
        "原位"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一个三和弦，选择它的性质：",
    "options": [
      "A. 小三和弦",
      "B. 增三和弦",
      "C. 减三和弦",
      "D. 大三和弦"
    ],
    "answer": "A",
    "explain": "B:min → 小三和弦，原位（根音最低）",
    "tags": [
      "听音",
      "和弦",
      "三和弦",
      "原位"
    ],
    "source": "正规考试标准",
    "id": "00-176",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "B:min",
      "mode": "block",
      "duration": 1.8
    },
    "en": {
      "stem": "听音训练：播放一个三和弦，选择它的性质：",
      "options": [
        "A. 小三和弦",
        "B. 增三和弦",
        "C. 减三和弦",
        "D. 大三和弦"
      ],
      "explain": "B:min → 小三和弦，原位（根音最低）",
      "tags": [
        "听音",
        "和弦",
        "三和弦",
        "原位"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一个三和弦，选择它的性质：",
    "options": [
      "A. 增三和弦",
      "B. 小三和弦",
      "C. 减三和弦",
      "D. 大三和弦"
    ],
    "answer": "B",
    "explain": "C:min → 小三和弦，原位（根音最低）",
    "tags": [
      "听音",
      "和弦",
      "三和弦",
      "原位"
    ],
    "source": "正规考试标准",
    "id": "00-177",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "C:min",
      "mode": "block",
      "duration": 1.8
    },
    "en": {
      "stem": "听音训练：播放一个三和弦，选择它的性质：",
      "options": [
        "A. 增三和弦",
        "B. 小三和弦",
        "C. 减三和弦",
        "D. 大三和弦"
      ],
      "explain": "C:min → 小三和弦，原位（根音最低）",
      "tags": [
        "听音",
        "和弦",
        "三和弦",
        "原位"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一个三和弦，选择它的性质：",
    "options": [
      "A. 大三和弦",
      "B. 增三和弦",
      "C. 减三和弦",
      "D. 小三和弦"
    ],
    "answer": "D",
    "explain": "E:min → 小三和弦，原位（根音最低）",
    "tags": [
      "听音",
      "和弦",
      "三和弦",
      "原位"
    ],
    "source": "正规考试标准",
    "id": "00-178",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "E:min",
      "mode": "block",
      "duration": 1.8
    },
    "en": {
      "stem": "听音训练：播放一个三和弦，选择它的性质：",
      "options": [
        "A. 大三和弦",
        "B. 增三和弦",
        "C. 减三和弦",
        "D. 小三和弦"
      ],
      "explain": "E:min → 小三和弦，原位（根音最低）",
      "tags": [
        "听音",
        "和弦",
        "三和弦",
        "原位"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "level": 1,
    "difficulty": 1,
    "stem": "听音训练：播放一个三和弦，选择它的性质：",
    "options": [
      "A. 增三和弦",
      "B. 小三和弦",
      "C. 大三和弦",
      "D. 减三和弦"
    ],
    "answer": "B",
    "explain": "A:min → 小三和弦，原位（根音最低）",
    "tags": [
      "听音",
      "和弦",
      "三和弦",
      "原位"
    ],
    "source": "正规考试标准",
    "id": "00-179",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "A:min",
      "mode": "block",
      "duration": 1.8
    },
    "en": {
      "stem": "听音训练：播放一个三和弦，选择它的性质：",
      "options": [
        "A. 增三和弦",
        "B. 小三和弦",
        "C. 大三和弦",
        "D. 减三和弦"
      ],
      "explain": "A:min → 小三和弦，原位（根音最低）",
      "tags": [
        "听音",
        "和弦",
        "三和弦",
        "原位"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "level": 1,
    "difficulty": 2,
    "stem": "听音训练：播放一个三和弦，选择它的性质：",
    "options": [
      "A. 减三和弦",
      "B. 增三和弦",
      "C. 大三和弦",
      "D. 小三和弦"
    ],
    "answer": "A",
    "explain": "E:dim → 减三和弦，原位（根音最低）",
    "tags": [
      "听音",
      "和弦",
      "三和弦",
      "原位"
    ],
    "source": "正规考试标准",
    "id": "00-180",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "E:dim",
      "mode": "block",
      "duration": 1.8
    },
    "en": {
      "stem": "听音训练：播放一个三和弦，选择它的性质：",
      "options": [
        "A. 减三和弦",
        "B. 增三和弦",
        "C. 大三和弦",
        "D. 小三和弦"
      ],
      "explain": "E:dim → 减三和弦，原位（根音最低）",
      "tags": [
        "听音",
        "和弦",
        "三和弦",
        "原位"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "level": 1,
    "difficulty": 2,
    "stem": "听音训练：播放一个三和弦，选择它的性质：",
    "options": [
      "A. 增三和弦",
      "B. 大三和弦",
      "C. 减三和弦",
      "D. 小三和弦"
    ],
    "answer": "C",
    "explain": "B:dim → 减三和弦，原位（根音最低）",
    "tags": [
      "听音",
      "和弦",
      "三和弦",
      "原位"
    ],
    "source": "正规考试标准",
    "id": "00-181",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "B:dim",
      "mode": "block",
      "duration": 1.8
    },
    "en": {
      "stem": "听音训练：播放一个三和弦，选择它的性质：",
      "options": [
        "A. 增三和弦",
        "B. 大三和弦",
        "C. 减三和弦",
        "D. 小三和弦"
      ],
      "explain": "B:dim → 减三和弦，原位（根音最低）",
      "tags": [
        "听音",
        "和弦",
        "三和弦",
        "原位"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "level": 1,
    "difficulty": 2,
    "stem": "听音训练：播放一个三和弦，选择它的性质：",
    "options": [
      "A. 增三和弦",
      "B. 小三和弦",
      "C. 减三和弦",
      "D. 大三和弦"
    ],
    "answer": "C",
    "explain": "A:dim → 减三和弦，原位（根音最低）",
    "tags": [
      "听音",
      "和弦",
      "三和弦",
      "原位"
    ],
    "source": "正规考试标准",
    "id": "00-182",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "A:dim",
      "mode": "block",
      "duration": 1.8
    },
    "en": {
      "stem": "听音训练：播放一个三和弦，选择它的性质：",
      "options": [
        "A. 增三和弦",
        "B. 小三和弦",
        "C. 减三和弦",
        "D. 大三和弦"
      ],
      "explain": "A:dim → 减三和弦，原位（根音最低）",
      "tags": [
        "听音",
        "和弦",
        "三和弦",
        "原位"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "level": 1,
    "difficulty": 2,
    "stem": "听音训练：播放一个三和弦，选择它的性质：",
    "options": [
      "A. 增三和弦",
      "B. 减三和弦",
      "C. 大三和弦",
      "D. 小三和弦"
    ],
    "answer": "B",
    "explain": "G:dim → 减三和弦，原位（根音最低）",
    "tags": [
      "听音",
      "和弦",
      "三和弦",
      "原位"
    ],
    "source": "正规考试标准",
    "id": "00-183",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "G:dim",
      "mode": "block",
      "duration": 1.8
    },
    "en": {
      "stem": "听音训练：播放一个三和弦，选择它的性质：",
      "options": [
        "A. 增三和弦",
        "B. 减三和弦",
        "C. 大三和弦",
        "D. 小三和弦"
      ],
      "explain": "G:dim → 减三和弦，原位（根音最低）",
      "tags": [
        "听音",
        "和弦",
        "三和弦",
        "原位"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "level": 1,
    "difficulty": 2,
    "stem": "听音训练：播放一个三和弦，选择它的性质：",
    "options": [
      "A. 减三和弦",
      "B. 大三和弦",
      "C. 小三和弦",
      "D. 增三和弦"
    ],
    "answer": "A",
    "explain": "F:dim → 减三和弦，原位（根音最低）",
    "tags": [
      "听音",
      "和弦",
      "三和弦",
      "原位"
    ],
    "source": "正规考试标准",
    "id": "00-184",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "F:dim",
      "mode": "block",
      "duration": 1.8
    },
    "en": {
      "stem": "听音训练：播放一个三和弦，选择它的性质：",
      "options": [
        "A. 减三和弦",
        "B. 大三和弦",
        "C. 小三和弦",
        "D. 增三和弦"
      ],
      "explain": "F:dim → 减三和弦，原位（根音最低）",
      "tags": [
        "听音",
        "和弦",
        "三和弦",
        "原位"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "level": 1,
    "difficulty": 2,
    "stem": "听音训练：播放一个三和弦，选择它的性质：",
    "options": [
      "A. 增三和弦",
      "B. 减三和弦",
      "C. 小三和弦",
      "D. 大三和弦"
    ],
    "answer": "A",
    "explain": "D:aug → 增三和弦，原位（根音最低）",
    "tags": [
      "听音",
      "和弦",
      "三和弦",
      "原位"
    ],
    "source": "正规考试标准",
    "id": "00-185",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "D:aug",
      "mode": "block",
      "duration": 1.8
    },
    "en": {
      "stem": "听音训练：播放一个三和弦，选择它的性质：",
      "options": [
        "A. 增三和弦",
        "B. 减三和弦",
        "C. 小三和弦",
        "D. 大三和弦"
      ],
      "explain": "D:aug → 增三和弦，原位（根音最低）",
      "tags": [
        "听音",
        "和弦",
        "三和弦",
        "原位"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "level": 1,
    "difficulty": 2,
    "stem": "听音训练：播放一个三和弦，选择它的性质：",
    "options": [
      "A. 减三和弦",
      "B. 大三和弦",
      "C. 小三和弦",
      "D. 增三和弦"
    ],
    "answer": "D",
    "explain": "G:aug → 增三和弦，原位（根音最低）",
    "tags": [
      "听音",
      "和弦",
      "三和弦",
      "原位"
    ],
    "source": "正规考试标准",
    "id": "00-186",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "G:aug",
      "mode": "block",
      "duration": 1.8
    },
    "en": {
      "stem": "听音训练：播放一个三和弦，选择它的性质：",
      "options": [
        "A. 减三和弦",
        "B. 大三和弦",
        "C. 小三和弦",
        "D. 增三和弦"
      ],
      "explain": "G:aug → 增三和弦，原位（根音最低）",
      "tags": [
        "听音",
        "和弦",
        "三和弦",
        "原位"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "level": 1,
    "difficulty": 2,
    "stem": "听音训练：播放一个三和弦，选择它的性质：",
    "options": [
      "A. 大三和弦",
      "B. 增三和弦",
      "C. 小三和弦",
      "D. 减三和弦"
    ],
    "answer": "B",
    "explain": "B:aug → 增三和弦，原位（根音最低）",
    "tags": [
      "听音",
      "和弦",
      "三和弦",
      "原位"
    ],
    "source": "正规考试标准",
    "id": "00-187",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "B:aug",
      "mode": "block",
      "duration": 1.8
    },
    "en": {
      "stem": "听音训练：播放一个三和弦，选择它的性质：",
      "options": [
        "A. 大三和弦",
        "B. 增三和弦",
        "C. 小三和弦",
        "D. 减三和弦"
      ],
      "explain": "B:aug → 增三和弦，原位（根音最低）",
      "tags": [
        "听音",
        "和弦",
        "三和弦",
        "原位"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "level": 1,
    "difficulty": 2,
    "stem": "听音训练：播放一个三和弦，选择它的性质：",
    "options": [
      "A. 大三和弦",
      "B. 增三和弦",
      "C. 小三和弦",
      "D. 减三和弦"
    ],
    "answer": "B",
    "explain": "F:aug → 增三和弦，原位（根音最低）",
    "tags": [
      "听音",
      "和弦",
      "三和弦",
      "原位"
    ],
    "source": "正规考试标准",
    "id": "00-188",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "F:aug",
      "mode": "block",
      "duration": 1.8
    },
    "en": {
      "stem": "听音训练：播放一个三和弦，选择它的性质：",
      "options": [
        "A. 大三和弦",
        "B. 增三和弦",
        "C. 小三和弦",
        "D. 减三和弦"
      ],
      "explain": "F:aug → 增三和弦，原位（根音最低）",
      "tags": [
        "听音",
        "和弦",
        "三和弦",
        "原位"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "level": 1,
    "difficulty": 2,
    "stem": "听音训练：播放一个三和弦，选择它的性质：",
    "options": [
      "A. 大三和弦",
      "B. 小三和弦",
      "C. 减三和弦",
      "D. 增三和弦"
    ],
    "answer": "D",
    "explain": "A:aug → 增三和弦，原位（根音最低）",
    "tags": [
      "听音",
      "和弦",
      "三和弦",
      "原位"
    ],
    "source": "正规考试标准",
    "id": "00-189",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "A:aug",
      "mode": "block",
      "duration": 1.8
    },
    "en": {
      "stem": "听音训练：播放一个三和弦，选择它的性质：",
      "options": [
        "A. 大三和弦",
        "B. 小三和弦",
        "C. 减三和弦",
        "D. 增三和弦"
      ],
      "explain": "A:aug → 增三和弦，原位（根音最低）",
      "tags": [
        "听音",
        "和弦",
        "三和弦",
        "原位"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一个七和弦，选择它的性质：",
    "options": [
      "A. 小七和弦",
      "B. 半减七和弦",
      "C. 减七和弦",
      "D. 属七和弦"
    ],
    "answer": "D",
    "explain": "G:7 → 属七和弦，原位（根音最低）",
    "tags": [
      "听音",
      "和弦",
      "七和弦",
      "原位"
    ],
    "source": "正规考试标准",
    "id": "00-190",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "G:7",
      "mode": "block",
      "duration": 2
    },
    "en": {
      "stem": "听音训练：播放一个七和弦，选择它的性质：",
      "options": [
        "A. 小七和弦",
        "B. 半减七和弦",
        "C. 减七和弦",
        "D. 属七和弦"
      ],
      "explain": "G:7 → 属七和弦，原位（根音最低）",
      "tags": [
        "听音",
        "和弦",
        "七和弦",
        "原位"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一个七和弦，选择它的性质：",
    "options": [
      "A. 小七和弦",
      "B. 减七和弦",
      "C. 半减七和弦",
      "D. 属七和弦"
    ],
    "answer": "D",
    "explain": "E:7 → 属七和弦，原位（根音最低）",
    "tags": [
      "听音",
      "和弦",
      "七和弦",
      "原位"
    ],
    "source": "正规考试标准",
    "id": "00-191",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "E:7",
      "mode": "block",
      "duration": 2
    },
    "en": {
      "stem": "听音训练：播放一个七和弦，选择它的性质：",
      "options": [
        "A. 小七和弦",
        "B. 减七和弦",
        "C. 半减七和弦",
        "D. 属七和弦"
      ],
      "explain": "E:7 → 属七和弦，原位（根音最低）",
      "tags": [
        "听音",
        "和弦",
        "七和弦",
        "原位"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一个七和弦，选择它的性质：",
    "options": [
      "A. 减七和弦",
      "B. 属七和弦",
      "C. 小七和弦",
      "D. 半减七和弦"
    ],
    "answer": "B",
    "explain": "C:7 → 属七和弦，原位（根音最低）",
    "tags": [
      "听音",
      "和弦",
      "七和弦",
      "原位"
    ],
    "source": "正规考试标准",
    "id": "00-192",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "C:7",
      "mode": "block",
      "duration": 2
    },
    "en": {
      "stem": "听音训练：播放一个七和弦，选择它的性质：",
      "options": [
        "A. 减七和弦",
        "B. 属七和弦",
        "C. 小七和弦",
        "D. 半减七和弦"
      ],
      "explain": "C:7 → 属七和弦，原位（根音最低）",
      "tags": [
        "听音",
        "和弦",
        "七和弦",
        "原位"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一个七和弦，选择它的性质：",
    "options": [
      "A. 半减七和弦",
      "B. 小七和弦",
      "C. 属七和弦",
      "D. 减七和弦"
    ],
    "answer": "C",
    "explain": "F:7 → 属七和弦，原位（根音最低）",
    "tags": [
      "听音",
      "和弦",
      "七和弦",
      "原位"
    ],
    "source": "正规考试标准",
    "id": "00-193",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "F:7",
      "mode": "block",
      "duration": 2
    },
    "en": {
      "stem": "听音训练：播放一个七和弦，选择它的性质：",
      "options": [
        "A. 半减七和弦",
        "B. 小七和弦",
        "C. 属七和弦",
        "D. 减七和弦"
      ],
      "explain": "F:7 → 属七和弦，原位（根音最低）",
      "tags": [
        "听音",
        "和弦",
        "七和弦",
        "原位"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一个七和弦，选择它的性质：",
    "options": [
      "A. 小七和弦",
      "B. 半减七和弦",
      "C. 减七和弦",
      "D. 属七和弦"
    ],
    "answer": "D",
    "explain": "A:7 → 属七和弦，原位（根音最低）",
    "tags": [
      "听音",
      "和弦",
      "七和弦",
      "原位"
    ],
    "source": "正规考试标准",
    "id": "00-194",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "A:7",
      "mode": "block",
      "duration": 2
    },
    "en": {
      "stem": "听音训练：播放一个七和弦，选择它的性质：",
      "options": [
        "A. 小七和弦",
        "B. 半减七和弦",
        "C. 减七和弦",
        "D. 属七和弦"
      ],
      "explain": "A:7 → 属七和弦，原位（根音最低）",
      "tags": [
        "听音",
        "和弦",
        "七和弦",
        "原位"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一个七和弦，选择它的性质：",
    "options": [
      "A. 减七和弦",
      "B. 小七和弦",
      "C. 半减七和弦",
      "D. 属七和弦"
    ],
    "answer": "B",
    "explain": "B:m7 → 小七和弦，原位（根音最低）",
    "tags": [
      "听音",
      "和弦",
      "七和弦",
      "原位"
    ],
    "source": "正规考试标准",
    "id": "00-195",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "B:m7",
      "mode": "block",
      "duration": 2
    },
    "en": {
      "stem": "听音训练：播放一个七和弦，选择它的性质：",
      "options": [
        "A. 减七和弦",
        "B. 小七和弦",
        "C. 半减七和弦",
        "D. 属七和弦"
      ],
      "explain": "B:m7 → 小七和弦，原位（根音最低）",
      "tags": [
        "听音",
        "和弦",
        "七和弦",
        "原位"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一个七和弦，选择它的性质：",
    "options": [
      "A. 小七和弦",
      "B. 减七和弦",
      "C. 半减七和弦",
      "D. 属七和弦"
    ],
    "answer": "A",
    "explain": "C:m7 → 小七和弦，原位（根音最低）",
    "tags": [
      "听音",
      "和弦",
      "七和弦",
      "原位"
    ],
    "source": "正规考试标准",
    "id": "00-196",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "C:m7",
      "mode": "block",
      "duration": 2
    },
    "en": {
      "stem": "听音训练：播放一个七和弦，选择它的性质：",
      "options": [
        "A. 小七和弦",
        "B. 减七和弦",
        "C. 半减七和弦",
        "D. 属七和弦"
      ],
      "explain": "C:m7 → 小七和弦，原位（根音最低）",
      "tags": [
        "听音",
        "和弦",
        "七和弦",
        "原位"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一个七和弦，选择它的性质：",
    "options": [
      "A. 小七和弦",
      "B. 减七和弦",
      "C. 半减七和弦",
      "D. 属七和弦"
    ],
    "answer": "A",
    "explain": "E:m7 → 小七和弦，原位（根音最低）",
    "tags": [
      "听音",
      "和弦",
      "七和弦",
      "原位"
    ],
    "source": "正规考试标准",
    "id": "00-197",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "E:m7",
      "mode": "block",
      "duration": 2
    },
    "en": {
      "stem": "听音训练：播放一个七和弦，选择它的性质：",
      "options": [
        "A. 小七和弦",
        "B. 减七和弦",
        "C. 半减七和弦",
        "D. 属七和弦"
      ],
      "explain": "E:m7 → 小七和弦，原位（根音最低）",
      "tags": [
        "听音",
        "和弦",
        "七和弦",
        "原位"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一个七和弦，选择它的性质：",
    "options": [
      "A. 小七和弦",
      "B. 半减七和弦",
      "C. 属七和弦",
      "D. 减七和弦"
    ],
    "answer": "A",
    "explain": "A:m7 → 小七和弦，原位（根音最低）",
    "tags": [
      "听音",
      "和弦",
      "七和弦",
      "原位"
    ],
    "source": "正规考试标准",
    "id": "00-198",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "A:m7",
      "mode": "block",
      "duration": 2
    },
    "en": {
      "stem": "听音训练：播放一个七和弦，选择它的性质：",
      "options": [
        "A. 小七和弦",
        "B. 半减七和弦",
        "C. 属七和弦",
        "D. 减七和弦"
      ],
      "explain": "A:m7 → 小七和弦，原位（根音最低）",
      "tags": [
        "听音",
        "和弦",
        "七和弦",
        "原位"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "level": 1,
    "difficulty": 3,
    "stem": "听音训练：播放一个七和弦，选择它的性质：",
    "options": [
      "A. 半减七和弦",
      "B. 减七和弦",
      "C. 小七和弦",
      "D. 属七和弦"
    ],
    "answer": "C",
    "explain": "G:m7 → 小七和弦，原位（根音最低）",
    "tags": [
      "听音",
      "和弦",
      "七和弦",
      "原位"
    ],
    "source": "正规考试标准",
    "id": "00-199",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "G:m7",
      "mode": "block",
      "duration": 2
    },
    "en": {
      "stem": "听音训练：播放一个七和弦，选择它的性质：",
      "options": [
        "A. 半减七和弦",
        "B. 减七和弦",
        "C. 小七和弦",
        "D. 属七和弦"
      ],
      "explain": "G:m7 → 小七和弦，原位（根音最低）",
      "tags": [
        "听音",
        "和弦",
        "七和弦",
        "原位"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "level": 1,
    "difficulty": 4,
    "stem": "听音训练：播放一个七和弦，选择它的性质：",
    "options": [
      "A. 减七和弦",
      "B. 小七和弦",
      "C. 半减七和弦",
      "D. 属七和弦"
    ],
    "answer": "A",
    "explain": "B:dim7 → 减七和弦，原位（根音最低）",
    "tags": [
      "听音",
      "和弦",
      "七和弦",
      "原位"
    ],
    "source": "正规考试标准",
    "id": "00-200",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "B:dim7",
      "mode": "block",
      "duration": 2
    },
    "en": {
      "stem": "听音训练：播放一个七和弦，选择它的性质：",
      "options": [
        "A. 减七和弦",
        "B. 小七和弦",
        "C. 半减七和弦",
        "D. 属七和弦"
      ],
      "explain": "B:dim7 → 减七和弦，原位（根音最低）",
      "tags": [
        "听音",
        "和弦",
        "七和弦",
        "原位"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "level": 1,
    "difficulty": 4,
    "stem": "听音训练：播放一个七和弦，选择它的性质：",
    "options": [
      "A. 减七和弦",
      "B. 属七和弦",
      "C. 半减七和弦",
      "D. 小七和弦"
    ],
    "answer": "A",
    "explain": "F:dim7 → 减七和弦，原位（根音最低）",
    "tags": [
      "听音",
      "和弦",
      "七和弦",
      "原位"
    ],
    "source": "正规考试标准",
    "id": "00-201",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "F:dim7",
      "mode": "block",
      "duration": 2
    },
    "en": {
      "stem": "听音训练：播放一个七和弦，选择它的性质：",
      "options": [
        "A. 减七和弦",
        "B. 属七和弦",
        "C. 半减七和弦",
        "D. 小七和弦"
      ],
      "explain": "F:dim7 → 减七和弦，原位（根音最低）",
      "tags": [
        "听音",
        "和弦",
        "七和弦",
        "原位"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "level": 1,
    "difficulty": 4,
    "stem": "听音训练：播放一个七和弦，选择它的性质：",
    "options": [
      "A. 属七和弦",
      "B. 半减七和弦",
      "C. 减七和弦",
      "D. 小七和弦"
    ],
    "answer": "B",
    "explain": "E:dim7 → 减七和弦，原位（根音最低）",
    "tags": [
      "听音",
      "和弦",
      "七和弦",
      "原位"
    ],
    "source": "正规考试标准",
    "id": "00-202",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "E:dim7",
      "mode": "block",
      "duration": 2
    },
    "en": {
      "stem": "听音训练：播放一个七和弦，选择它的性质：",
      "options": [
        "A. 属七和弦",
        "B. 半减七和弦",
        "C. 减七和弦",
        "D. 小七和弦"
      ],
      "explain": "E:dim7 → 减七和弦，原位（根音最低）",
      "tags": [
        "听音",
        "和弦",
        "七和弦",
        "原位"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "level": 1,
    "difficulty": 4,
    "stem": "听音训练：播放一个七和弦，选择它的性质：",
    "options": [
      "A. 半减七和弦",
      "B. 小七和弦",
      "C. 属七和弦",
      "D. 减七和弦"
    ],
    "answer": "A",
    "explain": "C:dim7 → 减七和弦，原位（根音最低）",
    "tags": [
      "听音",
      "和弦",
      "七和弦",
      "原位"
    ],
    "source": "正规考试标准",
    "id": "00-203",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "C:dim7",
      "mode": "block",
      "duration": 2
    },
    "en": {
      "stem": "听音训练：播放一个七和弦，选择它的性质：",
      "options": [
        "A. 半减七和弦",
        "B. 小七和弦",
        "C. 属七和弦",
        "D. 减七和弦"
      ],
      "explain": "C:dim7 → 减七和弦，原位（根音最低）",
      "tags": [
        "听音",
        "和弦",
        "七和弦",
        "原位"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "level": 1,
    "difficulty": 4,
    "stem": "听音训练：播放一个七和弦，选择它的性质：",
    "options": [
      "A. 半减七和弦",
      "B. 属七和弦",
      "C. 小七和弦",
      "D. 减七和弦"
    ],
    "answer": "A",
    "explain": "A:dim7 → 减七和弦，原位（根音最低）",
    "tags": [
      "听音",
      "和弦",
      "七和弦",
      "原位"
    ],
    "source": "正规考试标准",
    "id": "00-204",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "A:dim7",
      "mode": "block",
      "duration": 2
    },
    "en": {
      "stem": "听音训练：播放一个七和弦，选择它的性质：",
      "options": [
        "A. 半减七和弦",
        "B. 属七和弦",
        "C. 小七和弦",
        "D. 减七和弦"
      ],
      "explain": "A:dim7 → 减七和弦，原位（根音最低）",
      "tags": [
        "听音",
        "和弦",
        "七和弦",
        "原位"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "level": 1,
    "difficulty": 4,
    "stem": "听音训练：播放一个七和弦，选择它的性质：",
    "options": [
      "A. 小七和弦",
      "B. 半减七和弦",
      "C. 减七和弦",
      "D. 属七和弦"
    ],
    "answer": "B",
    "explain": "E:m7b5 → 半减七和弦，原位（根音最低）",
    "tags": [
      "听音",
      "和弦",
      "七和弦",
      "原位"
    ],
    "source": "正规考试标准",
    "id": "00-205",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "E:m7b5",
      "mode": "block",
      "duration": 2
    },
    "en": {
      "stem": "听音训练：播放一个七和弦，选择它的性质：",
      "options": [
        "A. 小七和弦",
        "B. 半减七和弦",
        "C. 减七和弦",
        "D. 属七和弦"
      ],
      "explain": "E:m7b5 → 半减七和弦，原位（根音最低）",
      "tags": [
        "听音",
        "和弦",
        "七和弦",
        "原位"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "level": 1,
    "difficulty": 4,
    "stem": "听音训练：播放一个七和弦，选择它的性质：",
    "options": [
      "A. 减七和弦",
      "B. 属七和弦",
      "C. 半减七和弦",
      "D. 小七和弦"
    ],
    "answer": "C",
    "explain": "C:m7b5 → 半减七和弦，原位（根音最低）",
    "tags": [
      "听音",
      "和弦",
      "七和弦",
      "原位"
    ],
    "source": "正规考试标准",
    "id": "00-206",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "C:m7b5",
      "mode": "block",
      "duration": 2
    },
    "en": {
      "stem": "听音训练：播放一个七和弦，选择它的性质：",
      "options": [
        "A. 减七和弦",
        "B. 属七和弦",
        "C. 半减七和弦",
        "D. 小七和弦"
      ],
      "explain": "C:m7b5 → 半减七和弦，原位（根音最低）",
      "tags": [
        "听音",
        "和弦",
        "七和弦",
        "原位"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "level": 1,
    "difficulty": 4,
    "stem": "听音训练：播放一个七和弦，选择它的性质：",
    "options": [
      "A. 减七和弦",
      "B. 小七和弦",
      "C. 半减七和弦",
      "D. 属七和弦"
    ],
    "answer": "C",
    "explain": "A:m7b5 → 半减七和弦，原位（根音最低）",
    "tags": [
      "听音",
      "和弦",
      "七和弦",
      "原位"
    ],
    "source": "正规考试标准",
    "id": "00-207",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "A:m7b5",
      "mode": "block",
      "duration": 2
    },
    "en": {
      "stem": "听音训练：播放一个七和弦，选择它的性质：",
      "options": [
        "A. 减七和弦",
        "B. 小七和弦",
        "C. 半减七和弦",
        "D. 属七和弦"
      ],
      "explain": "A:m7b5 → 半减七和弦，原位（根音最低）",
      "tags": [
        "听音",
        "和弦",
        "七和弦",
        "原位"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "level": 1,
    "difficulty": 4,
    "stem": "听音训练：播放一个七和弦，选择它的性质：",
    "options": [
      "A. 减七和弦",
      "B. 半减七和弦",
      "C. 属七和弦",
      "D. 小七和弦"
    ],
    "answer": "B",
    "explain": "G:m7b5 → 半减七和弦，原位（根音最低）",
    "tags": [
      "听音",
      "和弦",
      "七和弦",
      "原位"
    ],
    "source": "正规考试标准",
    "id": "00-208",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "G:m7b5",
      "mode": "block",
      "duration": 2
    },
    "en": {
      "stem": "听音训练：播放一个七和弦，选择它的性质：",
      "options": [
        "A. 减七和弦",
        "B. 半减七和弦",
        "C. 属七和弦",
        "D. 小七和弦"
      ],
      "explain": "G:m7b5 → 半减七和弦，原位（根音最低）",
      "tags": [
        "听音",
        "和弦",
        "七和弦",
        "原位"
      ]
    }
  },
  {
    "type": "ear",
    "kind": "chord",
    "level": 1,
    "difficulty": 4,
    "stem": "听音训练：播放一个七和弦，选择它的性质：",
    "options": [
      "A. 半减七和弦",
      "B. 小七和弦",
      "C. 属七和弦",
      "D. 减七和弦"
    ],
    "answer": "A",
    "explain": "D:m7b5 → 半减七和弦，原位（根音最低）",
    "tags": [
      "听音",
      "和弦",
      "七和弦",
      "原位"
    ],
    "source": "正规考试标准",
    "id": "00-209",
    "chapter": 0,
    "audio": {
      "kind": "chord",
      "spec": "D:m7b5",
      "mode": "block",
      "duration": 2
    },
    "en": {
      "stem": "听音训练：播放一个七和弦，选择它的性质：",
      "options": [
        "A. 半减七和弦",
        "B. 小七和弦",
        "C. 属七和弦",
        "D. 减七和弦"
      ],
      "explain": "D:m7b5 → 半减七和弦，原位（根音最低）",
      "tags": [
        "听音",
        "和弦",
        "七和弦",
        "原位"
      ]
    }
  }
];
window.QUESTIONS_EAR=Q;
})();
