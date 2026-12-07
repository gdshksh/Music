/* Ch0B 构写练习 500 题 (chapter:10) */
(function(){
"use strict";
var Q=[
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0115",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 Bb，请写出纯四度 上方的音名：",
    "answer": "E♭",
    "explain": "Bb 为根音的 纯四度(5半音) → E♭",
    "audio": {
      "kind": "interval",
      "interval": "P4",
      "root": "Bb",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0080",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 G，请写出小三度 上方的音名：",
    "answer": "B♭",
    "explain": "G 为根音的 小三度(3半音) → B♭",
    "audio": {
      "kind": "interval",
      "interval": "m3",
      "root": "G",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0185",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Em 的第一转位音（格式如 C - E - G）：",
    "answer": "G - B - E",
    "explain": "Em 的第一转位 = G - B - E",
    "audio": {
      "kind": "chord",
      "spec": "E:min",
      "inv": 1,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0266",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Bmaj 的第一转位音（格式如 C - E - G）：",
    "answer": "E♭ - G♭ - B",
    "explain": "Bmaj 的第一转位 = E♭ - G♭ - B",
    "audio": {
      "kind": "chord",
      "spec": "B:maj",
      "inv": 1,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0207",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Gbmaj 的第二转位音（格式如 C - E - G）：",
    "answer": "D♭ - G♭ - B♭",
    "explain": "Gbmaj 的第二转位 = D♭ - G♭ - B♭",
    "audio": {
      "kind": "chord",
      "spec": "Gb:maj",
      "inv": 2,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0341",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 Eb，请写出小七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "Eb - Gb - Bb - Db",
    "explain": "Ebmin7 = Eb - Gb - Bb - Db",
    "audio": {
      "kind": "chord",
      "spec": "Eb:min7",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0088",
    "chapter": 10,
    "difficulty": 3,
    "stem": "给定根音 G，请写出大七度 上方的音名：",
    "answer": "G♭",
    "explain": "G 为根音的 大七度(11半音) → G♭",
    "audio": {
      "kind": "interval",
      "interval": "M7",
      "root": "G",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0269",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Bm 的第一转位音（格式如 C - E - G）：",
    "answer": "D - G♭ - B",
    "explain": "Bm 的第一转位 = D - G♭ - B",
    "audio": {
      "kind": "chord",
      "spec": "B:min",
      "inv": 1,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0218",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Gmaj 的第一转位音（格式如 C - E - G）：",
    "answer": "B - D - G",
    "explain": "Gmaj 的第一转位 = B - D - G",
    "audio": {
      "kind": "chord",
      "spec": "G:maj",
      "inv": 1,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0256",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 Bb，请写出小三和弦的三个音（格式如 C - E - G）：",
    "answer": "Bb - Db - F",
    "explain": "Bbm = Bb - Db - F",
    "audio": {
      "kind": "chord",
      "spec": "Bb:min",
      "inv": 0,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0440",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Abmaj7 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "G - A♭ - C - E♭",
    "explain": "Abmaj7 的第三转位 = G - A♭ - C - E♭",
    "audio": {
      "kind": "chord",
      "spec": "Ab:maj7",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0015",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 Db，请写出大三度 上方的音名：",
    "answer": "F",
    "explain": "Db 为根音的 大三度(4半音) → F",
    "audio": {
      "kind": "interval",
      "interval": "M3",
      "root": "Db",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0165",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Ddim 的第二转位音（格式如 C - E - G）：",
    "answer": "A♭ - D - F",
    "explain": "Ddim 的第二转位 = A♭ - D - F",
    "audio": {
      "kind": "chord",
      "spec": "D:dim",
      "inv": 2,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0311",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Dbm7b5 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "G - B - D♭ - E",
    "explain": "Dbm7b5 的第二转位 = G - B - D♭ - E",
    "audio": {
      "kind": "chord",
      "spec": "Db:m7b5",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0016",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 Db，请写出纯四度 上方的音名：",
    "answer": "G♭",
    "explain": "Db 为根音的 纯四度(5半音) → G♭",
    "audio": {
      "kind": "interval",
      "interval": "P4",
      "root": "Db",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0033",
    "chapter": 10,
    "difficulty": 3,
    "stem": "给定根音 D，请写出大七度 上方的音名：",
    "answer": "D♭",
    "explain": "D 为根音的 大七度(11半音) → D♭",
    "audio": {
      "kind": "interval",
      "interval": "M7",
      "root": "D",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0067",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 Gb，请写出小二度 上方的音名：",
    "answer": "G",
    "explain": "Gb 为根音的 小二度(1半音) → G",
    "audio": {
      "kind": "interval",
      "interval": "m2",
      "root": "Gb",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0299",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Dbmaj7 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "A♭ - C - D♭ - F",
    "explain": "Dbmaj7 的第二转位 = A♭ - C - D♭ - F",
    "audio": {
      "kind": "chord",
      "spec": "Db:maj7",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0045",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 E，请写出小二度 上方的音名：",
    "answer": "F",
    "explain": "E 为根音的 小二度(1半音) → F",
    "audio": {
      "kind": "interval",
      "interval": "m2",
      "root": "E",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0384",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Fm7 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "E♭ - F - A♭ - C",
    "explain": "Fmin7 的第三转位 = E♭ - F - A♭ - C",
    "audio": {
      "kind": "chord",
      "spec": "F:min7",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0355",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Ebdim7 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "A - C - E♭ - G♭",
    "explain": "Ebdim7 的第二转位 = A - C - E♭ - G♭",
    "audio": {
      "kind": "chord",
      "spec": "Eb:dim7",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0499",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Bmaj7 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "G♭ - B♭ - B - E♭",
    "explain": "Bmaj7 的第二转位 = G♭ - B♭ - B - E♭",
    "audio": {
      "kind": "chord",
      "spec": "B:maj7",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0339",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Ebmaj7 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "B♭ - D - E♭ - G",
    "explain": "Ebmaj7 的第二转位 = B♭ - D - E♭ - G",
    "audio": {
      "kind": "chord",
      "spec": "Eb:maj7",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0071",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 Gb，请写出纯四度 上方的音名：",
    "answer": "B",
    "explain": "Gb 为根音的 纯四度(5半音) → B",
    "audio": {
      "kind": "interval",
      "interval": "P4",
      "root": "Gb",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0368",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 E7 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "D - E - A♭ - B",
    "explain": "Edom7 的第三转位 = D - E - A♭ - B",
    "audio": {
      "kind": "chord",
      "spec": "E:dom7",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0276",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Baug 的第二转位音（格式如 C - E - G）：",
    "answer": "G - B - E♭",
    "explain": "Baug 的第二转位 = G - B - E♭",
    "audio": {
      "kind": "chord",
      "spec": "B:aug",
      "inv": 2,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0404",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Gbm7 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "E - G♭ - A - D♭",
    "explain": "Gbmin7 的第三转位 = E - G♭ - A - D♭",
    "audio": {
      "kind": "chord",
      "spec": "Gb:min7",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0027",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 D，请写出纯四度 上方的音名：",
    "answer": "G",
    "explain": "D 为根音的 纯四度(5半音) → G",
    "audio": {
      "kind": "interval",
      "interval": "P4",
      "root": "D",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0109",
    "chapter": 10,
    "difficulty": 3,
    "stem": "给定根音 A，请写出小七度 上方的音名：",
    "answer": "G",
    "explain": "A 为根音的 小七度(10半音) → G",
    "audio": {
      "kind": "interval",
      "interval": "m7",
      "root": "A",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0201",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Fdim 的第二转位音（格式如 C - E - G）：",
    "answer": "B - F - A♭",
    "explain": "Fdim 的第二转位 = B - F - A♭",
    "audio": {
      "kind": "chord",
      "spec": "F:dim",
      "inv": 2,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0380",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Fmaj7 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "E - F - A - C",
    "explain": "Fmaj7 的第三转位 = E - F - A - C",
    "audio": {
      "kind": "chord",
      "spec": "F:maj7",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0338",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Ebmaj7 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "G - B♭ - D - E♭",
    "explain": "Ebmaj7 的第一转位 = G - B♭ - D - E♭",
    "audio": {
      "kind": "chord",
      "spec": "Eb:maj7",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0236",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Abdim 的第一转位音（格式如 C - E - G）：",
    "answer": "B - D - A♭",
    "explain": "Abdim 的第一转位 = B - D - A♭",
    "audio": {
      "kind": "chord",
      "spec": "Ab:dim",
      "inv": 1,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0068",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 Gb，请写出大二度 上方的音名：",
    "answer": "A♭",
    "explain": "Gb 为根音的 大二度(2半音) → A♭",
    "audio": {
      "kind": "interval",
      "interval": "M2",
      "root": "Gb",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0470",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Am7b5 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "C - E♭ - G - A",
    "explain": "Am7b5 的第一转位 = C - E♭ - G - A",
    "audio": {
      "kind": "chord",
      "spec": "A:m7b5",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0314",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Dbdim7 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "E - G - B♭ - D♭",
    "explain": "Dbdim7 的第一转位 = E - G - B♭ - D♭",
    "audio": {
      "kind": "chord",
      "spec": "Db:dim7",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0108",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 A，请写出大六度 上方的音名：",
    "answer": "G♭",
    "explain": "A 为根音的 大六度(9半音) → G♭",
    "audio": {
      "kind": "interval",
      "interval": "M6",
      "root": "A",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0370",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Em7b5 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "G - B♭ - D - E",
    "explain": "Em7b5 的第一转位 = G - B♭ - D - E",
    "audio": {
      "kind": "chord",
      "spec": "E:m7b5",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0446",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Ab7 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "C - E♭ - G♭ - A♭",
    "explain": "Abdom7 的第一转位 = C - E♭ - G♭ - A♭",
    "audio": {
      "kind": "chord",
      "spec": "Ab:dom7",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0429",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 G，请写出半减七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "G - Bb - Db - F",
    "explain": "Gm7b5 = G - Bb - Db - F",
    "audio": {
      "kind": "chord",
      "spec": "G:m7b5",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0008",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 C，请写出小六度 上方的音名：",
    "answer": "A♭",
    "explain": "C 为根音的 小六度(8半音) → A♭",
    "audio": {
      "kind": "interval",
      "interval": "m6",
      "root": "C",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0146",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Dbmaj 的第一转位音（格式如 C - E - G）：",
    "answer": "F - A♭ - D♭",
    "explain": "Dbmaj 的第一转位 = F - A♭ - D♭",
    "audio": {
      "kind": "chord",
      "spec": "Db:maj",
      "inv": 1,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0361",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 E，请写出小七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "E - G - B - D",
    "explain": "Emin7 = E - G - B - D",
    "audio": {
      "kind": "chord",
      "spec": "E:min7",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0084",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 G，请写出纯五度 上方的音名：",
    "answer": "D",
    "explain": "G 为根音的 纯五度(7半音) → D",
    "audio": {
      "kind": "interval",
      "interval": "P5",
      "root": "G",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0038",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 Eb，请写出纯四度 上方的音名：",
    "answer": "A♭",
    "explain": "Eb 为根音的 纯四度(5半音) → A♭",
    "audio": {
      "kind": "interval",
      "interval": "P4",
      "root": "Eb",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0119",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 Bb，请写出大六度 上方的音名：",
    "answer": "G",
    "explain": "Bb 为根音的 大六度(9半音) → G",
    "audio": {
      "kind": "interval",
      "interval": "M6",
      "root": "Bb",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0513",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 B，请写出减七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "B - D - F - Ab",
    "explain": "Bdim7 = B - D - F - Ab",
    "audio": {
      "kind": "chord",
      "spec": "B:dim7",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0081",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 G，请写出大三度 上方的音名：",
    "answer": "B",
    "explain": "G 为根音的 大三度(4半音) → B",
    "audio": {
      "kind": "interval",
      "interval": "M3",
      "root": "G",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0514",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Bdim7 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "D - F - A♭ - B",
    "explain": "Bdim7 的第一转位 = D - F - A♭ - B",
    "audio": {
      "kind": "chord",
      "spec": "B:dim7",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0180",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Ebaug 的第二转位音（格式如 C - E - G）：",
    "answer": "B - E♭ - G",
    "explain": "Ebaug 的第二转位 = B - E♭ - G",
    "audio": {
      "kind": "chord",
      "spec": "Eb:aug",
      "inv": 2,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0331",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Dm7b5 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "A♭ - C - D - F",
    "explain": "Dm7b5 的第二转位 = A♭ - C - D - F",
    "audio": {
      "kind": "chord",
      "spec": "D:m7b5",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0353",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 Eb，请写出减七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "Eb - Gb - Bbb - Dbb",
    "explain": "Ebdim7 = Eb - Gb - Bbb - Dbb",
    "audio": {
      "kind": "chord",
      "spec": "Eb:dim7",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0100",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 A，请写出小二度 上方的音名：",
    "answer": "B♭",
    "explain": "A 为根音的 小二度(1半音) → B♭",
    "audio": {
      "kind": "interval",
      "interval": "m2",
      "root": "A",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0406",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Gb7 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "B♭ - D♭ - E - G♭",
    "explain": "Gbdom7 的第一转位 = B♭ - D♭ - E - G♭",
    "audio": {
      "kind": "chord",
      "spec": "Gb:dom7",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0357",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 E，请写出大七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "E - G# - B - D#",
    "explain": "Emaj7 = E - G# - B - D#",
    "audio": {
      "kind": "chord",
      "spec": "E:maj7",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0342",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Ebm7 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "G♭ - B♭ - D♭ - E♭",
    "explain": "Ebmin7 的第一转位 = G♭ - B♭ - D♭ - E♭",
    "audio": {
      "kind": "chord",
      "spec": "Eb:min7",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0294",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Cdim7 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "E♭ - G♭ - A - C",
    "explain": "Cdim7 的第一转位 = E♭ - G♭ - A - C",
    "audio": {
      "kind": "chord",
      "spec": "C:dim7",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0006",
    "chapter": 10,
    "difficulty": 3,
    "stem": "给定根音 C，请写出三全音 上方的音名：",
    "answer": "G♭",
    "explain": "C 为根音的 三全音(6半音) → G♭",
    "audio": {
      "kind": "interval",
      "interval": "TT",
      "root": "C",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0516",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Bdim7 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "A♭ - B - D - F",
    "explain": "Bdim7 的第三转位 = A♭ - B - D - F",
    "audio": {
      "kind": "chord",
      "spec": "B:dim7",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0281",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 C，请写出小七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "C - Eb - G - Bb",
    "explain": "Cmin7 = C - Eb - G - Bb",
    "audio": {
      "kind": "chord",
      "spec": "C:min7",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0007",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 C，请写出纯五度 上方的音名：",
    "answer": "G",
    "explain": "C 为根音的 纯五度(7半音) → G",
    "audio": {
      "kind": "interval",
      "interval": "P5",
      "root": "C",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0099",
    "chapter": 10,
    "difficulty": 3,
    "stem": "给定根音 Ab，请写出大七度 上方的音名：",
    "answer": "G",
    "explain": "Ab 为根音的 大七度(11半音) → G",
    "audio": {
      "kind": "interval",
      "interval": "M7",
      "root": "Ab",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0476",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Adim7 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "G♭ - A - C - E♭",
    "explain": "Adim7 的第三转位 = G♭ - A - C - E♭",
    "audio": {
      "kind": "chord",
      "spec": "A:dim7",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0327",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 D7 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "A - C - D - G♭",
    "explain": "Ddom7 的第二转位 = A - C - D - G♭",
    "audio": {
      "kind": "chord",
      "spec": "D:dom7",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0121",
    "chapter": 10,
    "difficulty": 3,
    "stem": "给定根音 Bb，请写出大七度 上方的音名：",
    "answer": "A",
    "explain": "Bb 为根音的 大七度(11半音) → A",
    "audio": {
      "kind": "interval",
      "interval": "M7",
      "root": "Bb",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0407",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Gb7 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "D♭ - E - G♭ - B♭",
    "explain": "Gbdom7 的第二转位 = D♭ - E - G♭ - B♭",
    "audio": {
      "kind": "chord",
      "spec": "Gb:dom7",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0295",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Cdim7 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "G♭ - A - C - E♭",
    "explain": "Cdim7 的第二转位 = G♭ - A - C - E♭",
    "audio": {
      "kind": "chord",
      "spec": "C:dim7",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0452",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Abm7b5 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "G♭ - A♭ - B - D",
    "explain": "Abm7b5 的第三转位 = G♭ - A♭ - B - D",
    "audio": {
      "kind": "chord",
      "spec": "Ab:m7b5",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0457",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 A，请写出大七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "A - C# - E - G#",
    "explain": "Amaj7 = A - C# - E - G#",
    "audio": {
      "kind": "chord",
      "spec": "A:maj7",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0074",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 Gb，请写出小六度 上方的音名：",
    "answer": "D",
    "explain": "Gb 为根音的 小六度(8半音) → D",
    "audio": {
      "kind": "interval",
      "interval": "m6",
      "root": "Gb",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0271",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 B，请写出减三和弦的三个音（格式如 C - E - G）：",
    "answer": "B - D - F",
    "explain": "Bdim = B - D - F",
    "audio": {
      "kind": "chord",
      "spec": "B:dim",
      "inv": 0,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0403",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Gbm7 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "D♭ - E - G♭ - A",
    "explain": "Gbmin7 的第二转位 = D♭ - E - G♭ - A",
    "audio": {
      "kind": "chord",
      "spec": "Gb:min7",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0225",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Gdim 的第二转位音（格式如 C - E - G）：",
    "answer": "D♭ - G - B♭",
    "explain": "Gdim 的第二转位 = D♭ - G - B♭",
    "audio": {
      "kind": "chord",
      "spec": "G:dim",
      "inv": 2,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0249",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Adim 的第二转位音（格式如 C - E - G）：",
    "answer": "E♭ - A - C",
    "explain": "Adim 的第二转位 = E♭ - A - C",
    "audio": {
      "kind": "chord",
      "spec": "A:dim",
      "inv": 2,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0154",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 Db，请写出增三和弦的三个音（格式如 C - E - G）：",
    "answer": "Db - F - A",
    "explain": "Dbaug = Db - F - A",
    "audio": {
      "kind": "chord",
      "spec": "Db:aug",
      "inv": 0,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0471",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Am7b5 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "E♭ - G - A - C",
    "explain": "Am7b5 的第二转位 = E♭ - G - A - C",
    "audio": {
      "kind": "chord",
      "spec": "A:m7b5",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0241",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 A，请写出大三和弦的三个音（格式如 C - E - G）：",
    "answer": "A - C# - E",
    "explain": "Amaj = A - C# - E",
    "audio": {
      "kind": "chord",
      "spec": "A:maj",
      "inv": 0,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0248",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Adim 的第一转位音（格式如 C - E - G）：",
    "answer": "C - E♭ - A",
    "explain": "Adim 的第一转位 = C - E♭ - A",
    "audio": {
      "kind": "chord",
      "spec": "A:dim",
      "inv": 1,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0052",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 E，请写出小六度 上方的音名：",
    "answer": "C",
    "explain": "E 为根音的 小六度(8半音) → C",
    "audio": {
      "kind": "interval",
      "interval": "m6",
      "root": "E",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0350",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Ebm7b5 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "G♭ - A - D♭ - E♭",
    "explain": "Ebm7b5 的第一转位 = G♭ - A - D♭ - E♭",
    "audio": {
      "kind": "chord",
      "spec": "Eb:m7b5",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0267",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Bmaj 的第二转位音（格式如 C - E - G）：",
    "answer": "G♭ - B - E♭",
    "explain": "Bmaj 的第二转位 = G♭ - B - E♭",
    "audio": {
      "kind": "chord",
      "spec": "B:maj",
      "inv": 2,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0344",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Ebm7 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "D♭ - E♭ - G♭ - B♭",
    "explain": "Ebmin7 的第三转位 = D♭ - E♭ - G♭ - B♭",
    "audio": {
      "kind": "chord",
      "spec": "Eb:min7",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0313",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 Db，请写出减七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "Db - Fb - Abb - Cbb",
    "explain": "Dbdim7 = Db - Fb - Abb - Cbb",
    "audio": {
      "kind": "chord",
      "spec": "Db:dim7",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0498",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Bmaj7 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "E♭ - G♭ - B♭ - B",
    "explain": "Bmaj7 的第一转位 = E♭ - G♭ - B♭ - B",
    "audio": {
      "kind": "chord",
      "spec": "B:maj7",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0086",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 G，请写出大六度 上方的音名：",
    "answer": "E",
    "explain": "G 为根音的 大六度(9半音) → E",
    "audio": {
      "kind": "interval",
      "interval": "M6",
      "root": "G",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0382",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Fm7 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "A♭ - C - E♭ - F",
    "explain": "Fmin7 的第一转位 = A♭ - C - E♭ - F",
    "audio": {
      "kind": "chord",
      "spec": "F:min7",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0083",
    "chapter": 10,
    "difficulty": 3,
    "stem": "给定根音 G，请写出三全音 上方的音名：",
    "answer": "D♭",
    "explain": "G 为根音的 三全音(6半音) → D♭",
    "audio": {
      "kind": "interval",
      "interval": "TT",
      "root": "G",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0340",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Ebmaj7 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "D - E♭ - G - B♭",
    "explain": "Ebmaj7 的第三转位 = D - E♭ - G - B♭",
    "audio": {
      "kind": "chord",
      "spec": "Eb:maj7",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0075",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 Gb，请写出大六度 上方的音名：",
    "answer": "E♭",
    "explain": "Gb 为根音的 大六度(9半音) → E♭",
    "audio": {
      "kind": "interval",
      "interval": "M6",
      "root": "Gb",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0449",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 Ab，请写出半减七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "Ab - Cb - Ebb - Gb",
    "explain": "Abm7b5 = Ab - Cb - Ebb - Gb",
    "audio": {
      "kind": "chord",
      "spec": "Ab:m7b5",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0174",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Ebm 的第二转位音（格式如 C - E - G）：",
    "answer": "B♭ - E♭ - G♭",
    "explain": "Ebm 的第二转位 = B♭ - E♭ - G♭",
    "audio": {
      "kind": "chord",
      "spec": "Eb:min",
      "inv": 2,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0179",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Ebaug 的第一转位音（格式如 C - E - G）：",
    "answer": "G - B - E♭",
    "explain": "Ebaug 的第一转位 = G - B - E♭",
    "audio": {
      "kind": "chord",
      "spec": "Eb:aug",
      "inv": 1,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0152",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Dbdim 的第一转位音（格式如 C - E - G）：",
    "answer": "E - G - D♭",
    "explain": "Dbdim 的第一转位 = E - G - D♭",
    "audio": {
      "kind": "chord",
      "spec": "Db:dim",
      "inv": 1,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0113",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 Bb，请写出小三度 上方的音名：",
    "answer": "D♭",
    "explain": "Bb 为根音的 小三度(3半音) → D♭",
    "audio": {
      "kind": "interval",
      "interval": "m3",
      "root": "Bb",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0131",
    "chapter": 10,
    "difficulty": 3,
    "stem": "给定根音 B，请写出小七度 上方的音名：",
    "answer": "A",
    "explain": "B 为根音的 小七度(10半音) → A",
    "audio": {
      "kind": "interval",
      "interval": "m7",
      "root": "B",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0481",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 Bb，请写出小七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "Bb - Db - F - Ab",
    "explain": "Bbmin7 = Bb - Db - F - Ab",
    "audio": {
      "kind": "chord",
      "spec": "Bb:min7",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0352",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Ebm7b5 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "D♭ - E♭ - G♭ - A",
    "explain": "Ebm7b5 的第三转位 = D♭ - E♭ - G♭ - A",
    "audio": {
      "kind": "chord",
      "spec": "Eb:m7b5",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0251",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Aaug 的第一转位音（格式如 C - E - G）：",
    "answer": "D♭ - F - A",
    "explain": "Aaug 的第一转位 = D♭ - F - A",
    "audio": {
      "kind": "chord",
      "spec": "A:aug",
      "inv": 1,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0393",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 F，请写出减七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "F - Ab - Cb - Ebb",
    "explain": "Fdim7 = F - Ab - Cb - Ebb",
    "audio": {
      "kind": "chord",
      "spec": "F:dim7",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0260",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Bbdim 的第一转位音（格式如 C - E - G）：",
    "answer": "D♭ - E - B♭",
    "explain": "Bbdim 的第一转位 = D♭ - E - B♭",
    "audio": {
      "kind": "chord",
      "spec": "Bb:dim",
      "inv": 1,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0323",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Dm7 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "A - C - D - F",
    "explain": "Dmin7 的第二转位 = A - C - D - F",
    "audio": {
      "kind": "chord",
      "spec": "D:min7",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0447",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Ab7 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "E♭ - G♭ - A♭ - C",
    "explain": "Abdom7 的第二转位 = E♭ - G♭ - A♭ - C",
    "audio": {
      "kind": "chord",
      "spec": "Ab:dom7",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0198",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Fm 的第二转位音（格式如 C - E - G）：",
    "answer": "C - F - A♭",
    "explain": "Fm 的第二转位 = C - F - A♭",
    "audio": {
      "kind": "chord",
      "spec": "F:min",
      "inv": 2,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0495",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Bbdim7 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "E - G - B♭ - D♭",
    "explain": "Bbdim7 的第二转位 = E - G - B♭ - D♭",
    "audio": {
      "kind": "chord",
      "spec": "Bb:dim7",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0279",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Cmaj7 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "G - B - C - E",
    "explain": "Cmaj7 的第二转位 = G - B - C - E",
    "audio": {
      "kind": "chord",
      "spec": "C:maj7",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0211",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 Gb，请写出减三和弦的三个音（格式如 C - E - G）：",
    "answer": "Gb - Bbb - Dbb",
    "explain": "Gbdim = Gb - Bbb - Dbb",
    "audio": {
      "kind": "chord",
      "spec": "Gb:dim",
      "inv": 0,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0479",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Bbmaj7 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "F - A - B♭ - D",
    "explain": "Bbmaj7 的第二转位 = F - A - B♭ - D",
    "audio": {
      "kind": "chord",
      "spec": "Bb:maj7",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0246",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Am 的第二转位音（格式如 C - E - G）：",
    "answer": "E - A - C",
    "explain": "Am 的第二转位 = E - A - C",
    "audio": {
      "kind": "chord",
      "spec": "A:min",
      "inv": 2,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0423",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Gm7 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "D - F - G - B♭",
    "explain": "Gmin7 的第二转位 = D - F - G - B♭",
    "audio": {
      "kind": "chord",
      "spec": "G:min7",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0061",
    "chapter": 10,
    "difficulty": 3,
    "stem": "给定根音 F，请写出三全音 上方的音名：",
    "answer": "B",
    "explain": "F 为根音的 三全音(6半音) → B",
    "audio": {
      "kind": "interval",
      "interval": "TT",
      "root": "F",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0214",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 Gb，请写出增三和弦的三个音（格式如 C - E - G）：",
    "answer": "Gb - Bb - D",
    "explain": "Gbaug = Gb - Bb - D",
    "audio": {
      "kind": "chord",
      "spec": "Gb:aug",
      "inv": 0,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0219",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Gmaj 的第二转位音（格式如 C - E - G）：",
    "answer": "D - G - B",
    "explain": "Gmaj 的第二转位 = D - G - B",
    "audio": {
      "kind": "chord",
      "spec": "G:maj",
      "inv": 2,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0296",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Cdim7 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "A - C - E♭ - G♭",
    "explain": "Cdim7 的第三转位 = A - C - E♭ - G♭",
    "audio": {
      "kind": "chord",
      "spec": "C:dim7",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0178",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 Eb，请写出增三和弦的三个音（格式如 C - E - G）：",
    "answer": "Eb - G - B",
    "explain": "Ebaug = Eb - G - B",
    "audio": {
      "kind": "chord",
      "spec": "Eb:aug",
      "inv": 0,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0188",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Edim 的第一转位音（格式如 C - E - G）：",
    "answer": "G - B♭ - E",
    "explain": "Edim 的第一转位 = G - B♭ - E",
    "audio": {
      "kind": "chord",
      "spec": "E:dim",
      "inv": 1,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0134",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Cmaj 的第一转位音（格式如 C - E - G）：",
    "answer": "E - G - C",
    "explain": "Cmaj 的第一转位 = E - G - C",
    "audio": {
      "kind": "chord",
      "spec": "C:maj",
      "inv": 1,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0190",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 E，请写出增三和弦的三个音（格式如 C - E - G）：",
    "answer": "E - G# - B#",
    "explain": "Eaug = E - G# - B#",
    "audio": {
      "kind": "chord",
      "spec": "E:aug",
      "inv": 0,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0145",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 Db，请写出大三和弦的三个音（格式如 C - E - G）：",
    "answer": "Db - F - Ab",
    "explain": "Dbmaj = Db - F - Ab",
    "audio": {
      "kind": "chord",
      "spec": "Db:maj",
      "inv": 0,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0066",
    "chapter": 10,
    "difficulty": 3,
    "stem": "给定根音 F，请写出大七度 上方的音名：",
    "answer": "E",
    "explain": "F 为根音的 大七度(11半音) → E",
    "audio": {
      "kind": "interval",
      "interval": "M7",
      "root": "F",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0102",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 A，请写出小三度 上方的音名：",
    "answer": "C",
    "explain": "A 为根音的 小三度(3半音) → C",
    "audio": {
      "kind": "interval",
      "interval": "m3",
      "root": "A",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0312",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Dbm7b5 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "B - D♭ - E - G",
    "explain": "Dbm7b5 的第三转位 = B - D♭ - E - G",
    "audio": {
      "kind": "chord",
      "spec": "Db:m7b5",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0435",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Gdim7 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "D♭ - E - G - B♭",
    "explain": "Gdim7 的第二转位 = D♭ - E - G - B♭",
    "audio": {
      "kind": "chord",
      "spec": "G:dim7",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0231",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Abmaj 的第二转位音（格式如 C - E - G）：",
    "answer": "E♭ - A♭ - C",
    "explain": "Abmaj 的第二转位 = E♭ - A♭ - C",
    "audio": {
      "kind": "chord",
      "spec": "Ab:maj",
      "inv": 2,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0200",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Fdim 的第一转位音（格式如 C - E - G）：",
    "answer": "A♭ - B - F",
    "explain": "Fdim 的第一转位 = A♭ - B - F",
    "audio": {
      "kind": "chord",
      "spec": "F:dim",
      "inv": 1,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0235",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 Ab，请写出减三和弦的三个音（格式如 C - E - G）：",
    "answer": "Ab - Cb - Ebb",
    "explain": "Abdim = Ab - Cb - Ebb",
    "audio": {
      "kind": "chord",
      "spec": "Ab:dim",
      "inv": 0,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0469",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 A，请写出半减七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "A - C - Eb - G",
    "explain": "Am7b5 = A - C - Eb - G",
    "audio": {
      "kind": "chord",
      "spec": "A:m7b5",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0186",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Em 的第二转位音（格式如 C - E - G）：",
    "answer": "B - E - G",
    "explain": "Em 的第二转位 = B - E - G",
    "audio": {
      "kind": "chord",
      "spec": "E:min",
      "inv": 2,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0422",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Gm7 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "B♭ - D - F - G",
    "explain": "Gmin7 的第一转位 = B♭ - D - F - G",
    "audio": {
      "kind": "chord",
      "spec": "G:min7",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0512",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Bm7b5 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "A - B - D - F",
    "explain": "Bm7b5 的第三转位 = A - B - D - F",
    "audio": {
      "kind": "chord",
      "spec": "B:m7b5",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0144",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Caug 的第二转位音（格式如 C - E - G）：",
    "answer": "A♭ - C - E",
    "explain": "Caug 的第二转位 = A♭ - C - E",
    "audio": {
      "kind": "chord",
      "spec": "C:aug",
      "inv": 2,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0245",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Am 的第一转位音（格式如 C - E - G）：",
    "answer": "C - E - A",
    "explain": "Am 的第一转位 = C - E - A",
    "audio": {
      "kind": "chord",
      "spec": "A:min",
      "inv": 1,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0001",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 C，请写出小二度 上方的音名：",
    "answer": "D♭",
    "explain": "C 为根音的 小二度(1半音) → D♭",
    "audio": {
      "kind": "interval",
      "interval": "m2",
      "root": "C",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0387",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 F7 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "C - E♭ - F - A",
    "explain": "Fdom7 的第二转位 = C - E♭ - F - A",
    "audio": {
      "kind": "chord",
      "spec": "F:dom7",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0408",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Gb7 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "E - G♭ - B♭ - D♭",
    "explain": "Gbdom7 的第三转位 = E - G♭ - B♭ - D♭",
    "audio": {
      "kind": "chord",
      "spec": "Gb:dom7",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0437",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 Ab，请写出大七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "Ab - C - Eb - G",
    "explain": "Abmaj7 = Ab - C - Eb - G",
    "audio": {
      "kind": "chord",
      "spec": "Ab:maj7",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0394",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Fdim7 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "A♭ - B - D - F",
    "explain": "Fdim7 的第一转位 = A♭ - B - D - F",
    "audio": {
      "kind": "chord",
      "spec": "F:dim7",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0397",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 Gb，请写出大七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "Gb - Bb - Db - F",
    "explain": "Gbmaj7 = Gb - Bb - Db - F",
    "audio": {
      "kind": "chord",
      "spec": "Gb:maj7",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0114",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 Bb，请写出大三度 上方的音名：",
    "answer": "D",
    "explain": "Bb 为根音的 大三度(4半音) → D",
    "audio": {
      "kind": "interval",
      "interval": "M3",
      "root": "Bb",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0232",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 Ab，请写出小三和弦的三个音（格式如 C - E - G）：",
    "answer": "Ab - Cb - Eb",
    "explain": "Abm = Ab - Cb - Eb",
    "audio": {
      "kind": "chord",
      "spec": "Ab:min",
      "inv": 0,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0181",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 E，请写出大三和弦的三个音（格式如 C - E - G）：",
    "answer": "E - G# - B",
    "explain": "Emaj = E - G# - B",
    "audio": {
      "kind": "chord",
      "spec": "E:maj",
      "inv": 0,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0175",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 Eb，请写出减三和弦的三个音（格式如 C - E - G）：",
    "answer": "Eb - Gb - Bbb",
    "explain": "Ebdim = Eb - Gb - Bbb",
    "audio": {
      "kind": "chord",
      "spec": "Eb:dim",
      "inv": 0,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0456",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Abdim7 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "F - A♭ - B - D",
    "explain": "Abdim7 的第三转位 = F - A♭ - B - D",
    "audio": {
      "kind": "chord",
      "spec": "Ab:dim7",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0468",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 A7 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "G - A - D♭ - E",
    "explain": "Adom7 的第三转位 = G - A - D♭ - E",
    "audio": {
      "kind": "chord",
      "spec": "A:dom7",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0092",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 Ab，请写出大三度 上方的音名：",
    "answer": "C",
    "explain": "Ab 为根音的 大三度(4半音) → C",
    "audio": {
      "kind": "interval",
      "interval": "M3",
      "root": "Ab",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0104",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 A，请写出纯四度 上方的音名：",
    "answer": "D",
    "explain": "A 为根音的 纯四度(5半音) → D",
    "audio": {
      "kind": "interval",
      "interval": "P4",
      "root": "A",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0265",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 B，请写出大三和弦的三个音（格式如 C - E - G）：",
    "answer": "B - D# - F#",
    "explain": "Bmaj = B - D# - F#",
    "audio": {
      "kind": "chord",
      "spec": "B:maj",
      "inv": 0,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0304",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Dbm7 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "B - D♭ - E - A♭",
    "explain": "Dbmin7 的第三转位 = B - D♭ - E - A♭",
    "audio": {
      "kind": "chord",
      "spec": "Db:min7",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0396",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Fdim7 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "D - F - A♭ - B",
    "explain": "Fdim7 的第三转位 = D - F - A♭ - B",
    "audio": {
      "kind": "chord",
      "spec": "F:dim7",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0307",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Db7 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "A♭ - B - D♭ - F",
    "explain": "Dbdom7 的第二转位 = A♭ - B - D♭ - F",
    "audio": {
      "kind": "chord",
      "spec": "Db:dom7",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0503",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Bm7 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "G♭ - A - B - D",
    "explain": "Bmin7 的第二转位 = G♭ - A - B - D",
    "audio": {
      "kind": "chord",
      "spec": "B:min7",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0135",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Cmaj 的第二转位音（格式如 C - E - G）：",
    "answer": "G - C - E",
    "explain": "Cmaj 的第二转位 = G - C - E",
    "audio": {
      "kind": "chord",
      "spec": "C:maj",
      "inv": 2,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0504",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Bm7 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "A - B - D - G♭",
    "explain": "Bmin7 的第三转位 = A - B - D - G♭",
    "audio": {
      "kind": "chord",
      "spec": "B:min7",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0315",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Dbdim7 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "G - B♭ - D♭ - E",
    "explain": "Dbdim7 的第二转位 = G - B♭ - D♭ - E",
    "audio": {
      "kind": "chord",
      "spec": "Db:dim7",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0176",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Ebdim 的第一转位音（格式如 C - E - G）：",
    "answer": "G♭ - A - E♭",
    "explain": "Ebdim 的第一转位 = G♭ - A - E♭",
    "audio": {
      "kind": "chord",
      "spec": "Eb:dim",
      "inv": 1,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0147",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Dbmaj 的第二转位音（格式如 C - E - G）：",
    "answer": "A♭ - D♭ - F",
    "explain": "Dbmaj 的第二转位 = A♭ - D♭ - F",
    "audio": {
      "kind": "chord",
      "spec": "Db:maj",
      "inv": 2,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0329",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 D，请写出半减七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "D - F - Ab - C",
    "explain": "Dm7b5 = D - F - Ab - C",
    "audio": {
      "kind": "chord",
      "spec": "D:m7b5",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0191",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Eaug 的第一转位音（格式如 C - E - G）：",
    "answer": "A♭ - C - E",
    "explain": "Eaug 的第一转位 = A♭ - C - E",
    "audio": {
      "kind": "chord",
      "spec": "E:aug",
      "inv": 1,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0359",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Emaj7 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "B - E♭ - E - A♭",
    "explain": "Emaj7 的第二转位 = B - E♭ - E - A♭",
    "audio": {
      "kind": "chord",
      "spec": "E:maj7",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0233",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Abm 的第一转位音（格式如 C - E - G）：",
    "answer": "B - E♭ - A♭",
    "explain": "Abm 的第一转位 = B - E♭ - A♭",
    "audio": {
      "kind": "chord",
      "spec": "Ab:min",
      "inv": 1,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0378",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Fmaj7 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "A - C - E - F",
    "explain": "Fmaj7 的第一转位 = A - C - E - F",
    "audio": {
      "kind": "chord",
      "spec": "F:maj7",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0354",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Ebdim7 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "G♭ - A - C - E♭",
    "explain": "Ebdim7 的第一转位 = G♭ - A - C - E♭",
    "audio": {
      "kind": "chord",
      "spec": "Eb:dim7",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0365",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 E，请写出属七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "E - G# - B - D",
    "explain": "Edom7 = E - G# - B - D",
    "audio": {
      "kind": "chord",
      "spec": "E:dom7",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0461",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 A，请写出小七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "A - C - E - G",
    "explain": "Amin7 = A - C - E - G",
    "audio": {
      "kind": "chord",
      "spec": "A:min7",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0221",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Gm 的第一转位音（格式如 C - E - G）：",
    "answer": "B♭ - D - G",
    "explain": "Gm 的第一转位 = B♭ - D - G",
    "audio": {
      "kind": "chord",
      "spec": "G:min",
      "inv": 1,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0017",
    "chapter": 10,
    "difficulty": 3,
    "stem": "给定根音 Db，请写出三全音 上方的音名：",
    "answer": "G",
    "explain": "Db 为根音的 三全音(6半音) → G",
    "audio": {
      "kind": "interval",
      "interval": "TT",
      "root": "Db",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0012",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 Db，请写出小二度 上方的音名：",
    "answer": "D",
    "explain": "Db 为根音的 小二度(1半音) → D",
    "audio": {
      "kind": "interval",
      "interval": "m2",
      "root": "Db",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0334",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Ddim7 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "F - A♭ - B - D",
    "explain": "Ddim7 的第一转位 = F - A♭ - B - D",
    "audio": {
      "kind": "chord",
      "spec": "D:dim7",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0317",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 D，请写出大七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "D - F# - A - C#",
    "explain": "Dmaj7 = D - F# - A - C#",
    "audio": {
      "kind": "chord",
      "spec": "D:maj7",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0208",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 Gb，请写出小三和弦的三个音（格式如 C - E - G）：",
    "answer": "Gb - Bbb - Db",
    "explain": "Gbm = Gb - Bbb - Db",
    "audio": {
      "kind": "chord",
      "spec": "Gb:min",
      "inv": 0,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0464",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Am7 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "G - A - C - E",
    "explain": "Amin7 的第三转位 = G - A - C - E",
    "audio": {
      "kind": "chord",
      "spec": "A:min7",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0124",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 B，请写出小三度 上方的音名：",
    "answer": "D",
    "explain": "B 为根音的 小三度(3半音) → D",
    "audio": {
      "kind": "interval",
      "interval": "m3",
      "root": "B",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0044",
    "chapter": 10,
    "difficulty": 3,
    "stem": "给定根音 Eb，请写出大七度 上方的音名：",
    "answer": "D",
    "explain": "Eb 为根音的 大七度(11半音) → D",
    "audio": {
      "kind": "interval",
      "interval": "M7",
      "root": "Eb",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0343",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Ebm7 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "B♭ - D♭ - E♭ - G♭",
    "explain": "Ebmin7 的第二转位 = B♭ - D♭ - E♭ - G♭",
    "audio": {
      "kind": "chord",
      "spec": "Eb:min7",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0155",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Dbaug 的第一转位音（格式如 C - E - G）：",
    "answer": "F - A - D♭",
    "explain": "Dbaug 的第一转位 = F - A - D♭",
    "audio": {
      "kind": "chord",
      "spec": "Db:aug",
      "inv": 1,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0046",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 E，请写出大二度 上方的音名：",
    "answer": "G♭",
    "explain": "E 为根音的 大二度(2半音) → G♭",
    "audio": {
      "kind": "interval",
      "interval": "M2",
      "root": "E",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0034",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 Eb，请写出小二度 上方的音名：",
    "answer": "E",
    "explain": "Eb 为根音的 小二度(1半音) → E",
    "audio": {
      "kind": "interval",
      "interval": "m2",
      "root": "Eb",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0166",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 D，请写出增三和弦的三个音（格式如 C - E - G）：",
    "answer": "D - F# - A#",
    "explain": "Daug = D - F# - A#",
    "audio": {
      "kind": "chord",
      "spec": "D:aug",
      "inv": 0,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0413",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 Gb，请写出减七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "Gb - Bbb - Dbb - Fbb",
    "explain": "Gbdim7 = Gb - Bbb - Dbb - Fbb",
    "audio": {
      "kind": "chord",
      "spec": "Gb:dim7",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0039",
    "chapter": 10,
    "difficulty": 3,
    "stem": "给定根音 Eb，请写出三全音 上方的音名：",
    "answer": "A",
    "explain": "Eb 为根音的 三全音(6半音) → A",
    "audio": {
      "kind": "interval",
      "interval": "TT",
      "root": "Eb",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0402",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Gbm7 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "A - D♭ - E - G♭",
    "explain": "Gbmin7 的第一转位 = A - D♭ - E - G♭",
    "audio": {
      "kind": "chord",
      "spec": "Gb:min7",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0234",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Abm 的第二转位音（格式如 C - E - G）：",
    "answer": "E♭ - A♭ - B",
    "explain": "Abm 的第二转位 = E♭ - A♭ - B",
    "audio": {
      "kind": "chord",
      "spec": "Ab:min",
      "inv": 2,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0058",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 F，请写出小三度 上方的音名：",
    "answer": "A♭",
    "explain": "F 为根音的 小三度(3半音) → A♭",
    "audio": {
      "kind": "interval",
      "interval": "m3",
      "root": "F",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0395",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Fdim7 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "B - D - F - A♭",
    "explain": "Fdim7 的第二转位 = B - D - F - A♭",
    "audio": {
      "kind": "chord",
      "spec": "F:dim7",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0305",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 Db，请写出属七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "Db - F - Ab - Cb",
    "explain": "Dbdom7 = Db - F - Ab - Cb",
    "audio": {
      "kind": "chord",
      "spec": "Db:dom7",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0383",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Fm7 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "C - E♭ - F - A♭",
    "explain": "Fmin7 的第二转位 = C - E♭ - F - A♭",
    "audio": {
      "kind": "chord",
      "spec": "F:min7",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0230",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Abmaj 的第一转位音（格式如 C - E - G）：",
    "answer": "C - E♭ - A♭",
    "explain": "Abmaj 的第一转位 = C - E♭ - A♭",
    "audio": {
      "kind": "chord",
      "spec": "Ab:maj",
      "inv": 1,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0301",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 Db，请写出小七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "Db - Fb - Ab - Cb",
    "explain": "Dbmin7 = Db - Fb - Ab - Cb",
    "audio": {
      "kind": "chord",
      "spec": "Db:min7",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0346",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Eb7 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "G - B♭ - D♭ - E♭",
    "explain": "Ebdom7 的第一转位 = G - B♭ - D♭ - E♭",
    "audio": {
      "kind": "chord",
      "spec": "Eb:dom7",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0433",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 G，请写出减七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "G - Bb - Db - Fb",
    "explain": "Gdim7 = G - Bb - Db - Fb",
    "audio": {
      "kind": "chord",
      "spec": "G:dim7",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0150",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Dbm 的第二转位音（格式如 C - E - G）：",
    "answer": "A♭ - D♭ - E",
    "explain": "Dbm 的第二转位 = A♭ - D♭ - E",
    "audio": {
      "kind": "chord",
      "spec": "Db:min",
      "inv": 2,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0171",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Ebmaj 的第二转位音（格式如 C - E - G）：",
    "answer": "B♭ - E♭ - G",
    "explain": "Ebmaj 的第二转位 = B♭ - E♭ - G",
    "audio": {
      "kind": "chord",
      "spec": "Eb:maj",
      "inv": 2,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0258",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Bbm 的第二转位音（格式如 C - E - G）：",
    "answer": "F - B♭ - D♭",
    "explain": "Bbm 的第二转位 = F - B♭ - D♭",
    "audio": {
      "kind": "chord",
      "spec": "Bb:min",
      "inv": 2,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0199",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 F，请写出减三和弦的三个音（格式如 C - E - G）：",
    "answer": "F - Ab - Cb",
    "explain": "Fdim = F - Ab - Cb",
    "audio": {
      "kind": "chord",
      "spec": "F:dim",
      "inv": 0,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0072",
    "chapter": 10,
    "difficulty": 3,
    "stem": "给定根音 Gb，请写出三全音 上方的音名：",
    "answer": "C",
    "explain": "Gb 为根音的 三全音(6半音) → C",
    "audio": {
      "kind": "interval",
      "interval": "TT",
      "root": "Gb",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0472",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Am7b5 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "G - A - C - E♭",
    "explain": "Am7b5 的第三转位 = G - A - C - E♭",
    "audio": {
      "kind": "chord",
      "spec": "A:m7b5",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0463",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Am7 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "E - G - A - C",
    "explain": "Amin7 的第二转位 = E - G - A - C",
    "audio": {
      "kind": "chord",
      "spec": "A:min7",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0162",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Dm 的第二转位音（格式如 C - E - G）：",
    "answer": "A - D - F",
    "explain": "Dm 的第二转位 = A - D - F",
    "audio": {
      "kind": "chord",
      "spec": "D:min",
      "inv": 2,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0167",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Daug 的第一转位音（格式如 C - E - G）：",
    "answer": "G♭ - B♭ - D",
    "explain": "Daug 的第一转位 = G♭ - B♭ - D",
    "audio": {
      "kind": "chord",
      "spec": "D:aug",
      "inv": 1,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0274",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 B，请写出增三和弦的三个音（格式如 C - E - G）：",
    "answer": "B - D# - F##",
    "explain": "Baug = B - D# - F##",
    "audio": {
      "kind": "chord",
      "spec": "B:aug",
      "inv": 0,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0216",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Gbaug 的第二转位音（格式如 C - E - G）：",
    "answer": "D - G♭ - B♭",
    "explain": "Gbaug 的第二转位 = D - G♭ - B♭",
    "audio": {
      "kind": "chord",
      "spec": "Gb:aug",
      "inv": 2,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0391",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Fm7b5 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "B - E♭ - F - A♭",
    "explain": "Fm7b5 的第二转位 = B - E♭ - F - A♭",
    "audio": {
      "kind": "chord",
      "spec": "F:m7b5",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0137",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Cm 的第一转位音（格式如 C - E - G）：",
    "answer": "E♭ - G - C",
    "explain": "Cm 的第一转位 = E♭ - G - C",
    "audio": {
      "kind": "chord",
      "spec": "C:min",
      "inv": 1,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0212",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Gbdim 的第一转位音（格式如 C - E - G）：",
    "answer": "A - C - G♭",
    "explain": "Gbdim 的第一转位 = A - C - G♭",
    "audio": {
      "kind": "chord",
      "spec": "Gb:dim",
      "inv": 1,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0488",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Bb7 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "A♭ - B♭ - D - F",
    "explain": "Bbdom7 的第三转位 = A♭ - B♭ - D - F",
    "audio": {
      "kind": "chord",
      "spec": "Bb:dom7",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0420",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Gmaj7 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "G♭ - G - B - D",
    "explain": "Gmaj7 的第三转位 = G♭ - G - B - D",
    "audio": {
      "kind": "chord",
      "spec": "G:maj7",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0308",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Db7 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "B - D♭ - F - A♭",
    "explain": "Dbdom7 的第三转位 = B - D♭ - F - A♭",
    "audio": {
      "kind": "chord",
      "spec": "Db:dom7",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0416",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Gbdim7 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "E♭ - G♭ - A - C",
    "explain": "Gbdim7 的第三转位 = E♭ - G♭ - A - C",
    "audio": {
      "kind": "chord",
      "spec": "Gb:dim7",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0252",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Aaug 的第二转位音（格式如 C - E - G）：",
    "answer": "F - A - D♭",
    "explain": "Aaug 的第二转位 = F - A - D♭",
    "audio": {
      "kind": "chord",
      "spec": "A:aug",
      "inv": 2,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0239",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Abaug 的第一转位音（格式如 C - E - G）：",
    "answer": "C - E - A♭",
    "explain": "Abaug 的第一转位 = C - E - A♭",
    "audio": {
      "kind": "chord",
      "spec": "Ab:aug",
      "inv": 1,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0019",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 Db，请写出小六度 上方的音名：",
    "answer": "A",
    "explain": "Db 为根音的 小六度(8半音) → A",
    "audio": {
      "kind": "interval",
      "interval": "m6",
      "root": "Db",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0030",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 D，请写出小六度 上方的音名：",
    "answer": "B♭",
    "explain": "D 为根音的 小六度(8半音) → B♭",
    "audio": {
      "kind": "interval",
      "interval": "m6",
      "root": "D",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0125",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 B，请写出大三度 上方的音名：",
    "answer": "E♭",
    "explain": "B 为根音的 大三度(4半音) → E♭",
    "audio": {
      "kind": "interval",
      "interval": "M3",
      "root": "B",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0467",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 A7 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "E - G - A - D♭",
    "explain": "Adom7 的第二转位 = E - G - A - D♭",
    "audio": {
      "kind": "chord",
      "spec": "A:dom7",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0011",
    "chapter": 10,
    "difficulty": 3,
    "stem": "给定根音 C，请写出大七度 上方的音名：",
    "answer": "B",
    "explain": "C 为根音的 大七度(11半音) → B",
    "audio": {
      "kind": "interval",
      "interval": "M7",
      "root": "C",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0035",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 Eb，请写出大二度 上方的音名：",
    "answer": "F",
    "explain": "Eb 为根音的 大二度(2半音) → F",
    "audio": {
      "kind": "interval",
      "interval": "M2",
      "root": "Eb",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0431",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Gm7b5 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "D♭ - F - G - B♭",
    "explain": "Gm7b5 的第二转位 = D♭ - F - G - B♭",
    "audio": {
      "kind": "chord",
      "spec": "G:m7b5",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0379",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Fmaj7 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "C - E - F - A",
    "explain": "Fmaj7 的第二转位 = C - E - F - A",
    "audio": {
      "kind": "chord",
      "spec": "F:maj7",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0477",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 Bb，请写出大七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "Bb - D - F - A",
    "explain": "Bbmaj7 = Bb - D - F - A",
    "audio": {
      "kind": "chord",
      "spec": "Bb:maj7",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0226",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 G，请写出增三和弦的三个音（格式如 C - E - G）：",
    "answer": "G - B - D#",
    "explain": "Gaug = G - B - D#",
    "audio": {
      "kind": "chord",
      "spec": "G:aug",
      "inv": 0,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0020",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 Db，请写出大六度 上方的音名：",
    "answer": "B♭",
    "explain": "Db 为根音的 大六度(9半音) → B♭",
    "audio": {
      "kind": "interval",
      "interval": "M6",
      "root": "Db",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0398",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Gbmaj7 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "B♭ - D♭ - F - G♭",
    "explain": "Gbmaj7 的第一转位 = B♭ - D♭ - F - G♭",
    "audio": {
      "kind": "chord",
      "spec": "Gb:maj7",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0064",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 F，请写出大六度 上方的音名：",
    "answer": "D",
    "explain": "F 为根音的 大六度(9半音) → D",
    "audio": {
      "kind": "interval",
      "interval": "M6",
      "root": "F",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0502",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Bm7 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "D - G♭ - A - B",
    "explain": "Bmin7 的第一转位 = D - G♭ - A - B",
    "audio": {
      "kind": "chord",
      "spec": "B:min7",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0047",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 E，请写出小三度 上方的音名：",
    "answer": "G",
    "explain": "E 为根音的 小三度(3半音) → G",
    "audio": {
      "kind": "interval",
      "interval": "m3",
      "root": "E",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0060",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 F，请写出纯四度 上方的音名：",
    "answer": "B♭",
    "explain": "F 为根音的 纯四度(5半音) → B♭",
    "audio": {
      "kind": "interval",
      "interval": "P4",
      "root": "F",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0297",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 Db，请写出大七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "Db - F - Ab - C",
    "explain": "Dbmaj7 = Db - F - Ab - C",
    "audio": {
      "kind": "chord",
      "spec": "Db:maj7",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0286",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 C7 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "E - G - B♭ - C",
    "explain": "Cdom7 的第一转位 = E - G - B♭ - C",
    "audio": {
      "kind": "chord",
      "spec": "C:dom7",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0302",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Dbm7 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "E - A♭ - B - D♭",
    "explain": "Dbmin7 的第一转位 = E - A♭ - B - D♭",
    "audio": {
      "kind": "chord",
      "spec": "Db:min7",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0454",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Abdim7 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "B - D - F - A♭",
    "explain": "Abdim7 的第一转位 = B - D - F - A♭",
    "audio": {
      "kind": "chord",
      "spec": "Ab:dim7",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0506",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 B7 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "E♭ - G♭ - A - B",
    "explain": "Bdom7 的第一转位 = E♭ - G♭ - A - B",
    "audio": {
      "kind": "chord",
      "spec": "B:dom7",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0386",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 F7 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "A - C - E♭ - F",
    "explain": "Fdom7 的第一转位 = A - C - E♭ - F",
    "audio": {
      "kind": "chord",
      "spec": "F:dom7",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0490",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Bbm7b5 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "D♭ - E - A♭ - B♭",
    "explain": "Bbm7b5 的第一转位 = D♭ - E - A♭ - B♭",
    "audio": {
      "kind": "chord",
      "spec": "Bb:m7b5",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0149",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Dbm 的第一转位音（格式如 C - E - G）：",
    "answer": "E - A♭ - D♭",
    "explain": "Dbm 的第一转位 = E - A♭ - D♭",
    "audio": {
      "kind": "chord",
      "spec": "Db:min",
      "inv": 1,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0270",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Bm 的第二转位音（格式如 C - E - G）：",
    "answer": "G♭ - B - D",
    "explain": "Bm 的第二转位 = G♭ - B - D",
    "audio": {
      "kind": "chord",
      "spec": "B:min",
      "inv": 2,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0143",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Caug 的第一转位音（格式如 C - E - G）：",
    "answer": "E - A♭ - C",
    "explain": "Caug 的第一转位 = E - A♭ - C",
    "audio": {
      "kind": "chord",
      "spec": "C:aug",
      "inv": 1,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0009",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 C，请写出大六度 上方的音名：",
    "answer": "A",
    "explain": "C 为根音的 大六度(9半音) → A",
    "audio": {
      "kind": "interval",
      "interval": "M6",
      "root": "C",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0136",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 C，请写出小三和弦的三个音（格式如 C - E - G）：",
    "answer": "C - Eb - G",
    "explain": "Cm = C - Eb - G",
    "audio": {
      "kind": "chord",
      "spec": "C:min",
      "inv": 0,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0139",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 C，请写出减三和弦的三个音（格式如 C - E - G）：",
    "answer": "C - Eb - Gb",
    "explain": "Cdim = C - Eb - Gb",
    "audio": {
      "kind": "chord",
      "spec": "C:dim",
      "inv": 0,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0326",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 D7 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "G♭ - A - C - D",
    "explain": "Ddom7 的第一转位 = G♭ - A - C - D",
    "audio": {
      "kind": "chord",
      "spec": "D:dom7",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0405",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 Gb，请写出属七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "Gb - Bb - Db - Fb",
    "explain": "Gbdom7 = Gb - Bb - Db - Fb",
    "audio": {
      "kind": "chord",
      "spec": "Gb:dom7",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0336",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Ddim7 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "B - D - F - A♭",
    "explain": "Ddim7 的第三转位 = B - D - F - A♭",
    "audio": {
      "kind": "chord",
      "spec": "D:dim7",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0389",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 F，请写出半减七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "F - Ab - Cb - Eb",
    "explain": "Fm7b5 = F - Ab - Cb - Eb",
    "audio": {
      "kind": "chord",
      "spec": "F:m7b5",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0097",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 Ab，请写出大六度 上方的音名：",
    "answer": "F",
    "explain": "Ab 为根音的 大六度(9半音) → F",
    "audio": {
      "kind": "interval",
      "interval": "M6",
      "root": "Ab",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0421",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 G，请写出小七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "G - Bb - D - F",
    "explain": "Gmin7 = G - Bb - D - F",
    "audio": {
      "kind": "chord",
      "spec": "G:min7",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0209",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Gbm 的第一转位音（格式如 C - E - G）：",
    "answer": "A - D♭ - G♭",
    "explain": "Gbm 的第一转位 = A - D♭ - G♭",
    "audio": {
      "kind": "chord",
      "spec": "Gb:min",
      "inv": 1,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0240",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Abaug 的第二转位音（格式如 C - E - G）：",
    "answer": "E - A♭ - C",
    "explain": "Abaug 的第二转位 = E - A♭ - C",
    "audio": {
      "kind": "chord",
      "spec": "Ab:aug",
      "inv": 2,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0116",
    "chapter": 10,
    "difficulty": 3,
    "stem": "给定根音 Bb，请写出三全音 上方的音名：",
    "answer": "E",
    "explain": "Bb 为根音的 三全音(6半音) → E",
    "audio": {
      "kind": "interval",
      "interval": "TT",
      "root": "Bb",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0228",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Gaug 的第二转位音（格式如 C - E - G）：",
    "answer": "E♭ - G - B",
    "explain": "Gaug 的第二转位 = E♭ - G - B",
    "audio": {
      "kind": "chord",
      "spec": "G:aug",
      "inv": 2,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0309",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 Db，请写出半减七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "Db - Fb - Abb - Cb",
    "explain": "Dbm7b5 = Db - Fb - Abb - Cb",
    "audio": {
      "kind": "chord",
      "spec": "Db:m7b5",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0223",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 G，请写出减三和弦的三个音（格式如 C - E - G）：",
    "answer": "G - Bb - Db",
    "explain": "Gdim = G - Bb - Db",
    "audio": {
      "kind": "chord",
      "spec": "G:dim",
      "inv": 0,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0004",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 C，请写出大三度 上方的音名：",
    "answer": "E",
    "explain": "C 为根音的 大三度(4半音) → E",
    "audio": {
      "kind": "interval",
      "interval": "M3",
      "root": "C",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0460",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Amaj7 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "A♭ - A - D♭ - E",
    "explain": "Amaj7 的第三转位 = A♭ - A - D♭ - E",
    "audio": {
      "kind": "chord",
      "spec": "A:maj7",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0330",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Dm7b5 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "F - A♭ - C - D",
    "explain": "Dm7b5 的第一转位 = F - A♭ - C - D",
    "audio": {
      "kind": "chord",
      "spec": "D:m7b5",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0202",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 F，请写出增三和弦的三个音（格式如 C - E - G）：",
    "answer": "F - A - C#",
    "explain": "Faug = F - A - C#",
    "audio": {
      "kind": "chord",
      "spec": "F:aug",
      "inv": 0,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0053",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 E，请写出大六度 上方的音名：",
    "answer": "D♭",
    "explain": "E 为根音的 大六度(9半音) → D♭",
    "audio": {
      "kind": "interval",
      "interval": "M6",
      "root": "E",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0419",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Gmaj7 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "D - G♭ - G - B",
    "explain": "Gmaj7 的第二转位 = D - G♭ - G - B",
    "audio": {
      "kind": "chord",
      "spec": "G:maj7",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0264",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Bbaug 的第二转位音（格式如 C - E - G）：",
    "answer": "G♭ - B♭ - D",
    "explain": "Bbaug 的第二转位 = G♭ - B♭ - D",
    "audio": {
      "kind": "chord",
      "spec": "Bb:aug",
      "inv": 2,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0324",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Dm7 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "C - D - F - A",
    "explain": "Dmin7 的第三转位 = C - D - F - A",
    "audio": {
      "kind": "chord",
      "spec": "D:min7",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0091",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 Ab，请写出小三度 上方的音名：",
    "answer": "B",
    "explain": "Ab 为根音的 小三度(3半音) → B",
    "audio": {
      "kind": "interval",
      "interval": "m3",
      "root": "Ab",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0366",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 E7 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "A♭ - B - D - E",
    "explain": "Edom7 的第一转位 = A♭ - B - D - E",
    "audio": {
      "kind": "chord",
      "spec": "E:dom7",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0285",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 C，请写出属七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "C - E - G - Bb",
    "explain": "Cdom7 = C - E - G - Bb",
    "audio": {
      "kind": "chord",
      "spec": "C:dom7",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0494",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Bbdim7 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "D♭ - E - G - B♭",
    "explain": "Bbdim7 的第一转位 = D♭ - E - G - B♭",
    "audio": {
      "kind": "chord",
      "spec": "Bb:dim7",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0022",
    "chapter": 10,
    "difficulty": 3,
    "stem": "给定根音 Db，请写出大七度 上方的音名：",
    "answer": "C",
    "explain": "Db 为根音的 大七度(11半音) → C",
    "audio": {
      "kind": "interval",
      "interval": "M7",
      "root": "Db",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0337",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 Eb，请写出大七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "Eb - G - Bb - D",
    "explain": "Ebmaj7 = Eb - G - Bb - D",
    "audio": {
      "kind": "chord",
      "spec": "Eb:maj7",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0401",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 Gb，请写出小七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "Gb - Bbb - Db - Fb",
    "explain": "Gbmin7 = Gb - Bbb - Db - Fb",
    "audio": {
      "kind": "chord",
      "spec": "Gb:min7",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0070",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 Gb，请写出大三度 上方的音名：",
    "answer": "B♭",
    "explain": "Gb 为根音的 大三度(4半音) → B♭",
    "audio": {
      "kind": "interval",
      "interval": "M3",
      "root": "Gb",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0078",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 G，请写出小二度 上方的音名：",
    "answer": "A♭",
    "explain": "G 为根音的 小二度(1半音) → A♭",
    "audio": {
      "kind": "interval",
      "interval": "m2",
      "root": "G",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0106",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 A，请写出纯五度 上方的音名：",
    "answer": "E",
    "explain": "A 为根音的 纯五度(7半音) → E",
    "audio": {
      "kind": "interval",
      "interval": "P5",
      "root": "A",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0140",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Cdim 的第一转位音（格式如 C - E - G）：",
    "answer": "E♭ - G♭ - C",
    "explain": "Cdim 的第一转位 = E♭ - G♭ - C",
    "audio": {
      "kind": "chord",
      "spec": "C:dim",
      "inv": 1,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0478",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Bbmaj7 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "D - F - A - B♭",
    "explain": "Bbmaj7 的第一转位 = D - F - A - B♭",
    "audio": {
      "kind": "chord",
      "spec": "Bb:maj7",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0345",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 Eb，请写出属七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "Eb - G - Bb - Db",
    "explain": "Ebdom7 = Eb - G - Bb - Db",
    "audio": {
      "kind": "chord",
      "spec": "Eb:dom7",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0196",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 F，请写出小三和弦的三个音（格式如 C - E - G）：",
    "answer": "F - Ab - C",
    "explain": "Fm = F - Ab - C",
    "audio": {
      "kind": "chord",
      "spec": "F:min",
      "inv": 0,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0347",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Eb7 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "B♭ - D♭ - E♭ - G",
    "explain": "Ebdom7 的第二转位 = B♭ - D♭ - E♭ - G",
    "audio": {
      "kind": "chord",
      "spec": "Eb:dom7",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0290",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Cm7b5 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "E♭ - G♭ - B♭ - C",
    "explain": "Cm7b5 的第一转位 = E♭ - G♭ - B♭ - C",
    "audio": {
      "kind": "chord",
      "spec": "C:m7b5",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0362",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Em7 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "G - B - D - E",
    "explain": "Emin7 的第一转位 = G - B - D - E",
    "audio": {
      "kind": "chord",
      "spec": "E:min7",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0089",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 Ab，请写出小二度 上方的音名：",
    "answer": "A",
    "explain": "Ab 为根音的 小二度(1半音) → A",
    "audio": {
      "kind": "interval",
      "interval": "m2",
      "root": "Ab",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0453",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 Ab，请写出减七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "Ab - Cb - Ebb - Gbb",
    "explain": "Abdim7 = Ab - Cb - Ebb - Gbb",
    "audio": {
      "kind": "chord",
      "spec": "Ab:dim7",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0441",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 Ab，请写出小七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "Ab - Cb - Eb - Gb",
    "explain": "Abmin7 = Ab - Cb - Eb - Gb",
    "audio": {
      "kind": "chord",
      "spec": "Ab:min7",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0051",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 E，请写出纯五度 上方的音名：",
    "answer": "B",
    "explain": "E 为根音的 纯五度(7半音) → B",
    "audio": {
      "kind": "interval",
      "interval": "P5",
      "root": "E",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0215",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Gbaug 的第一转位音（格式如 C - E - G）：",
    "answer": "B♭ - D - G♭",
    "explain": "Gbaug 的第一转位 = B♭ - D - G♭",
    "audio": {
      "kind": "chord",
      "spec": "Gb:aug",
      "inv": 1,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0025",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 D，请写出小三度 上方的音名：",
    "answer": "F",
    "explain": "D 为根音的 小三度(3半音) → F",
    "audio": {
      "kind": "interval",
      "interval": "m3",
      "root": "D",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0222",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Gm 的第二转位音（格式如 C - E - G）：",
    "answer": "D - G - B♭",
    "explain": "Gm 的第二转位 = D - G - B♭",
    "audio": {
      "kind": "chord",
      "spec": "G:min",
      "inv": 2,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0509",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 B，请写出半减七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "B - D - F - A",
    "explain": "Bm7b5 = B - D - F - A",
    "audio": {
      "kind": "chord",
      "spec": "B:m7b5",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0349",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 Eb，请写出半减七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "Eb - Gb - Bbb - Db",
    "explain": "Ebm7b5 = Eb - Gb - Bbb - Db",
    "audio": {
      "kind": "chord",
      "spec": "Eb:m7b5",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0442",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Abm7 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "B - E♭ - G♭ - A♭",
    "explain": "Abmin7 的第一转位 = B - E♭ - G♭ - A♭",
    "audio": {
      "kind": "chord",
      "spec": "Ab:min7",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0400",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Gbmaj7 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "F - G♭ - B♭ - D♭",
    "explain": "Gbmaj7 的第三转位 = F - G♭ - B♭ - D♭",
    "audio": {
      "kind": "chord",
      "spec": "Gb:maj7",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0272",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Bdim 的第一转位音（格式如 C - E - G）：",
    "answer": "D - F - B",
    "explain": "Bdim 的第一转位 = D - F - B",
    "audio": {
      "kind": "chord",
      "spec": "B:dim",
      "inv": 1,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0021",
    "chapter": 10,
    "difficulty": 3,
    "stem": "给定根音 Db，请写出小七度 上方的音名：",
    "answer": "B",
    "explain": "Db 为根音的 小七度(10半音) → B",
    "audio": {
      "kind": "interval",
      "interval": "m7",
      "root": "Db",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0414",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Gbdim7 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "A - C - E♭ - G♭",
    "explain": "Gbdim7 的第一转位 = A - C - E♭ - G♭",
    "audio": {
      "kind": "chord",
      "spec": "Gb:dim7",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0412",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Gbm7b5 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "E - G♭ - A - C",
    "explain": "Gbm7b5 的第三转位 = E - G♭ - A - C",
    "audio": {
      "kind": "chord",
      "spec": "Gb:m7b5",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0505",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 B，请写出属七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "B - D# - F# - A",
    "explain": "Bdom7 = B - D# - F# - A",
    "audio": {
      "kind": "chord",
      "spec": "B:dom7",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0283",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Cm7 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "G - B♭ - C - E♭",
    "explain": "Cmin7 的第二转位 = G - B♭ - C - E♭",
    "audio": {
      "kind": "chord",
      "spec": "C:min7",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0112",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 Bb，请写出大二度 上方的音名：",
    "answer": "C",
    "explain": "Bb 为根音的 大二度(2半音) → C",
    "audio": {
      "kind": "interval",
      "interval": "M2",
      "root": "Bb",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0268",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 B，请写出小三和弦的三个音（格式如 C - E - G）：",
    "answer": "B - D - F#",
    "explain": "Bm = B - D - F#",
    "audio": {
      "kind": "chord",
      "spec": "B:min",
      "inv": 0,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0182",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Emaj 的第一转位音（格式如 C - E - G）：",
    "answer": "A♭ - B - E",
    "explain": "Emaj 的第一转位 = A♭ - B - E",
    "audio": {
      "kind": "chord",
      "spec": "E:maj",
      "inv": 1,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0156",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Dbaug 的第二转位音（格式如 C - E - G）：",
    "answer": "A - D♭ - F",
    "explain": "Dbaug 的第二转位 = A - D♭ - F",
    "audio": {
      "kind": "chord",
      "spec": "Db:aug",
      "inv": 2,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0489",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 Bb，请写出半减七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "Bb - Db - Fb - Ab",
    "explain": "Bbm7b5 = Bb - Db - Fb - Ab",
    "audio": {
      "kind": "chord",
      "spec": "Bb:m7b5",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0275",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Baug 的第一转位音（格式如 C - E - G）：",
    "answer": "E♭ - G - B",
    "explain": "Baug 的第一转位 = E♭ - G - B",
    "audio": {
      "kind": "chord",
      "spec": "B:aug",
      "inv": 1,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0253",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 Bb，请写出大三和弦的三个音（格式如 C - E - G）：",
    "answer": "Bb - D - F",
    "explain": "Bbmaj = Bb - D - F",
    "audio": {
      "kind": "chord",
      "spec": "Bb:maj",
      "inv": 0,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0500",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Bmaj7 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "B♭ - B - E♭ - G♭",
    "explain": "Bmaj7 的第三转位 = B♭ - B - E♭ - G♭",
    "audio": {
      "kind": "chord",
      "spec": "B:maj7",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0227",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Gaug 的第一转位音（格式如 C - E - G）：",
    "answer": "B - E♭ - G",
    "explain": "Gaug 的第一转位 = B - E♭ - G",
    "audio": {
      "kind": "chord",
      "spec": "G:aug",
      "inv": 1,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0042",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 Eb，请写出大六度 上方的音名：",
    "answer": "C",
    "explain": "Eb 为根音的 大六度(9半音) → C",
    "audio": {
      "kind": "interval",
      "interval": "M6",
      "root": "Eb",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0438",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Abmaj7 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "C - E♭ - G - A♭",
    "explain": "Abmaj7 的第一转位 = C - E♭ - G - A♭",
    "audio": {
      "kind": "chord",
      "spec": "Ab:maj7",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0153",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Dbdim 的第二转位音（格式如 C - E - G）：",
    "answer": "G - D♭ - E",
    "explain": "Dbdim 的第二转位 = G - D♭ - E",
    "audio": {
      "kind": "chord",
      "spec": "Db:dim",
      "inv": 2,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0425",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 G，请写出属七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "G - B - D - F",
    "explain": "Gdom7 = G - B - D - F",
    "audio": {
      "kind": "chord",
      "spec": "G:dom7",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0430",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Gm7b5 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "B♭ - D♭ - F - G",
    "explain": "Gm7b5 的第一转位 = B♭ - D♭ - F - G",
    "audio": {
      "kind": "chord",
      "spec": "G:m7b5",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0473",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 A，请写出减七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "A - C - Eb - Gb",
    "explain": "Adim7 = A - C - Eb - Gb",
    "audio": {
      "kind": "chord",
      "spec": "A:dim7",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0262",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 Bb，请写出增三和弦的三个音（格式如 C - E - G）：",
    "answer": "Bb - D - F#",
    "explain": "Bbaug = Bb - D - F#",
    "audio": {
      "kind": "chord",
      "spec": "Bb:aug",
      "inv": 0,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0105",
    "chapter": 10,
    "difficulty": 3,
    "stem": "给定根音 A，请写出三全音 上方的音名：",
    "answer": "E♭",
    "explain": "A 为根音的 三全音(6半音) → E♭",
    "audio": {
      "kind": "interval",
      "interval": "TT",
      "root": "A",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0103",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 A，请写出大三度 上方的音名：",
    "answer": "D♭",
    "explain": "A 为根音的 大三度(4半音) → D♭",
    "audio": {
      "kind": "interval",
      "interval": "M3",
      "root": "A",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0418",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Gmaj7 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "B - D - G♭ - G",
    "explain": "Gmaj7 的第一转位 = B - D - G♭ - G",
    "audio": {
      "kind": "chord",
      "spec": "G:maj7",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0484",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Bbm7 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "A♭ - B♭ - D♭ - F",
    "explain": "Bbmin7 的第三转位 = A♭ - B♭ - D♭ - F",
    "audio": {
      "kind": "chord",
      "spec": "Bb:min7",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0197",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Fm 的第一转位音（格式如 C - E - G）：",
    "answer": "A♭ - C - F",
    "explain": "Fm 的第一转位 = A♭ - C - F",
    "audio": {
      "kind": "chord",
      "spec": "F:min",
      "inv": 1,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0507",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 B7 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "G♭ - A - B - E♭",
    "explain": "Bdom7 的第二转位 = G♭ - A - B - E♭",
    "audio": {
      "kind": "chord",
      "spec": "B:dom7",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0257",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Bbm 的第一转位音（格式如 C - E - G）：",
    "answer": "D♭ - F - B♭",
    "explain": "Bbm 的第一转位 = D♭ - F - B♭",
    "audio": {
      "kind": "chord",
      "spec": "Bb:min",
      "inv": 1,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0056",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 F，请写出小二度 上方的音名：",
    "answer": "G♭",
    "explain": "F 为根音的 小二度(1半音) → G♭",
    "audio": {
      "kind": "interval",
      "interval": "m2",
      "root": "F",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0023",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 D，请写出小二度 上方的音名：",
    "answer": "E♭",
    "explain": "D 为根音的 小二度(1半音) → E♭",
    "audio": {
      "kind": "interval",
      "interval": "m2",
      "root": "D",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0090",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 Ab，请写出大二度 上方的音名：",
    "answer": "B♭",
    "explain": "Ab 为根音的 大二度(2半音) → B♭",
    "audio": {
      "kind": "interval",
      "interval": "M2",
      "root": "Ab",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0291",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Cm7b5 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "G♭ - B♭ - C - E♭",
    "explain": "Cm7b5 的第二转位 = G♭ - B♭ - C - E♭",
    "audio": {
      "kind": "chord",
      "spec": "C:m7b5",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0063",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 F，请写出小六度 上方的音名：",
    "answer": "D♭",
    "explain": "F 为根音的 小六度(8半音) → D♭",
    "audio": {
      "kind": "interval",
      "interval": "m6",
      "root": "F",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0333",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 D，请写出减七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "D - F - Ab - Cb",
    "explain": "Ddim7 = D - F - Ab - Cb",
    "audio": {
      "kind": "chord",
      "spec": "D:dim7",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0126",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 B，请写出纯四度 上方的音名：",
    "answer": "E",
    "explain": "B 为根音的 纯四度(5半音) → E",
    "audio": {
      "kind": "interval",
      "interval": "P4",
      "root": "B",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0332",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Dm7b5 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "C - D - F - A♭",
    "explain": "Dm7b5 的第三转位 = C - D - F - A♭",
    "audio": {
      "kind": "chord",
      "spec": "D:m7b5",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0210",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Gbm 的第二转位音（格式如 C - E - G）：",
    "answer": "D♭ - G♭ - A",
    "explain": "Gbm 的第二转位 = D♭ - G♭ - A",
    "audio": {
      "kind": "chord",
      "spec": "Gb:min",
      "inv": 2,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0079",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 G，请写出大二度 上方的音名：",
    "answer": "A",
    "explain": "G 为根音的 大二度(2半音) → A",
    "audio": {
      "kind": "interval",
      "interval": "M2",
      "root": "G",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0485",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 Bb，请写出属七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "Bb - D - F - Ab",
    "explain": "Bbdom7 = Bb - D - F - Ab",
    "audio": {
      "kind": "chord",
      "spec": "Bb:dom7",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0450",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Abm7b5 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "B - D - G♭ - A♭",
    "explain": "Abm7b5 的第一转位 = B - D - G♭ - A♭",
    "audio": {
      "kind": "chord",
      "spec": "Ab:m7b5",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0050",
    "chapter": 10,
    "difficulty": 3,
    "stem": "给定根音 E，请写出三全音 上方的音名：",
    "answer": "B♭",
    "explain": "E 为根音的 三全音(6半音) → B♭",
    "audio": {
      "kind": "interval",
      "interval": "TT",
      "root": "E",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0319",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Dmaj7 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "A - D♭ - D - G♭",
    "explain": "Dmaj7 的第二转位 = A - D♭ - D - G♭",
    "audio": {
      "kind": "chord",
      "spec": "D:maj7",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0515",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Bdim7 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "F - A♭ - B - D",
    "explain": "Bdim7 的第二转位 = F - A♭ - B - D",
    "audio": {
      "kind": "chord",
      "spec": "B:dim7",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0172",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 Eb，请写出小三和弦的三个音（格式如 C - E - G）：",
    "answer": "Eb - Gb - Bb",
    "explain": "Ebm = Eb - Gb - Bb",
    "audio": {
      "kind": "chord",
      "spec": "Eb:min",
      "inv": 0,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0385",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 F，请写出属七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "F - A - C - Eb",
    "explain": "Fdom7 = F - A - C - Eb",
    "audio": {
      "kind": "chord",
      "spec": "F:dom7",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0151",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 Db，请写出减三和弦的三个音（格式如 C - E - G）：",
    "answer": "Db - Fb - Abb",
    "explain": "Dbdim = Db - Fb - Abb",
    "audio": {
      "kind": "chord",
      "spec": "Db:dim",
      "inv": 0,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0173",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Ebm 的第一转位音（格式如 C - E - G）：",
    "answer": "G♭ - B♭ - E♭",
    "explain": "Ebm 的第一转位 = G♭ - B♭ - E♭",
    "audio": {
      "kind": "chord",
      "spec": "Eb:min",
      "inv": 1,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0029",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 D，请写出纯五度 上方的音名：",
    "answer": "A",
    "explain": "D 为根音的 纯五度(7半音) → A",
    "audio": {
      "kind": "interval",
      "interval": "P5",
      "root": "D",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0510",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Bm7b5 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "D - F - A - B",
    "explain": "Bm7b5 的第一转位 = D - F - A - B",
    "audio": {
      "kind": "chord",
      "spec": "B:m7b5",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0444",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Abm7 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "G♭ - A♭ - B - E♭",
    "explain": "Abmin7 的第三转位 = G♭ - A♭ - B - E♭",
    "audio": {
      "kind": "chord",
      "spec": "Ab:min7",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0117",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 Bb，请写出纯五度 上方的音名：",
    "answer": "F",
    "explain": "Bb 为根音的 纯五度(7半音) → F",
    "audio": {
      "kind": "interval",
      "interval": "P5",
      "root": "Bb",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0195",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Fmaj 的第二转位音（格式如 C - E - G）：",
    "answer": "C - F - A",
    "explain": "Fmaj 的第二转位 = C - F - A",
    "audio": {
      "kind": "chord",
      "spec": "F:maj",
      "inv": 2,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0501",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 B，请写出小七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "B - D - F# - A",
    "explain": "Bmin7 = B - D - F# - A",
    "audio": {
      "kind": "chord",
      "spec": "B:min7",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0320",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Dmaj7 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "D♭ - D - G♭ - A",
    "explain": "Dmaj7 的第三转位 = D♭ - D - G♭ - A",
    "audio": {
      "kind": "chord",
      "spec": "D:maj7",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0031",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 D，请写出大六度 上方的音名：",
    "answer": "B",
    "explain": "D 为根音的 大六度(9半音) → B",
    "audio": {
      "kind": "interval",
      "interval": "M6",
      "root": "D",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0377",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 F，请写出大七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "F - A - C - E",
    "explain": "Fmaj7 = F - A - C - E",
    "audio": {
      "kind": "chord",
      "spec": "F:maj7",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0077",
    "chapter": 10,
    "difficulty": 3,
    "stem": "给定根音 Gb，请写出大七度 上方的音名：",
    "answer": "F",
    "explain": "Gb 为根音的 大七度(11半音) → F",
    "audio": {
      "kind": "interval",
      "interval": "M7",
      "root": "Gb",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0254",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Bbmaj 的第一转位音（格式如 C - E - G）：",
    "answer": "D - F - B♭",
    "explain": "Bbmaj 的第一转位 = D - F - B♭",
    "audio": {
      "kind": "chord",
      "spec": "Bb:maj",
      "inv": 1,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0363",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Em7 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "B - D - E - G",
    "explain": "Emin7 的第二转位 = B - D - E - G",
    "audio": {
      "kind": "chord",
      "spec": "E:min7",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0300",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Dbmaj7 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "C - D♭ - F - A♭",
    "explain": "Dbmaj7 的第三转位 = C - D♭ - F - A♭",
    "audio": {
      "kind": "chord",
      "spec": "Db:maj7",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0292",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Cm7b5 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "B♭ - C - E♭ - G♭",
    "explain": "Cm7b5 的第三转位 = B♭ - C - E♭ - G♭",
    "audio": {
      "kind": "chord",
      "spec": "C:m7b5",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0148",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 Db，请写出小三和弦的三个音（格式如 C - E - G）：",
    "answer": "Db - Fb - Ab",
    "explain": "Dbm = Db - Fb - Ab",
    "audio": {
      "kind": "chord",
      "spec": "Db:min",
      "inv": 0,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0005",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 C，请写出纯四度 上方的音名：",
    "answer": "F",
    "explain": "C 为根音的 纯四度(5半音) → F",
    "audio": {
      "kind": "interval",
      "interval": "P4",
      "root": "C",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0076",
    "chapter": 10,
    "difficulty": 3,
    "stem": "给定根音 Gb，请写出小七度 上方的音名：",
    "answer": "E",
    "explain": "Gb 为根音的 小七度(10半音) → E",
    "audio": {
      "kind": "interval",
      "interval": "m7",
      "root": "Gb",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0492",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Bbm7b5 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "A♭ - B♭ - D♭ - E",
    "explain": "Bbm7b5 的第三转位 = A♭ - B♭ - D♭ - E",
    "audio": {
      "kind": "chord",
      "spec": "Bb:m7b5",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0335",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Ddim7 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "A♭ - B - D - F",
    "explain": "Ddim7 的第二转位 = A♭ - B - D - F",
    "audio": {
      "kind": "chord",
      "spec": "D:dim7",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0059",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 F，请写出大三度 上方的音名：",
    "answer": "A",
    "explain": "F 为根音的 大三度(4半音) → A",
    "audio": {
      "kind": "interval",
      "interval": "M3",
      "root": "F",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0284",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Cm7 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "B♭ - C - E♭ - G",
    "explain": "Cmin7 的第三转位 = B♭ - C - E♭ - G",
    "audio": {
      "kind": "chord",
      "spec": "C:min7",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0316",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Dbdim7 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "B♭ - D♭ - E - G",
    "explain": "Dbdim7 的第三转位 = B♭ - D♭ - E - G",
    "audio": {
      "kind": "chord",
      "spec": "Db:dim7",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0193",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 F，请写出大三和弦的三个音（格式如 C - E - G）：",
    "answer": "F - A - C",
    "explain": "Fmaj = F - A - C",
    "audio": {
      "kind": "chord",
      "spec": "F:maj",
      "inv": 0,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0483",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Bbm7 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "F - A♭ - B♭ - D♭",
    "explain": "Bbmin7 的第二转位 = F - A♭ - B♭ - D♭",
    "audio": {
      "kind": "chord",
      "spec": "Bb:min7",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0048",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 E，请写出大三度 上方的音名：",
    "answer": "A♭",
    "explain": "E 为根音的 大三度(4半音) → A♭",
    "audio": {
      "kind": "interval",
      "interval": "M3",
      "root": "E",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0127",
    "chapter": 10,
    "difficulty": 3,
    "stem": "给定根音 B，请写出三全音 上方的音名：",
    "answer": "F",
    "explain": "B 为根音的 三全音(6半音) → F",
    "audio": {
      "kind": "interval",
      "interval": "TT",
      "root": "B",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0373",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 E，请写出减七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "E - G - Bb - Db",
    "explain": "Edim7 = E - G - Bb - Db",
    "audio": {
      "kind": "chord",
      "spec": "E:dim7",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0399",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Gbmaj7 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "D♭ - F - G♭ - B♭",
    "explain": "Gbmaj7 的第二转位 = D♭ - F - G♭ - B♭",
    "audio": {
      "kind": "chord",
      "spec": "Gb:maj7",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0259",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 Bb，请写出减三和弦的三个音（格式如 C - E - G）：",
    "answer": "Bb - Db - Fb",
    "explain": "Bbdim = Bb - Db - Fb",
    "audio": {
      "kind": "chord",
      "spec": "Bb:dim",
      "inv": 0,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0062",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 F，请写出纯五度 上方的音名：",
    "answer": "C",
    "explain": "F 为根音的 纯五度(7半音) → C",
    "audio": {
      "kind": "interval",
      "interval": "P5",
      "root": "F",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0093",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 Ab，请写出纯四度 上方的音名：",
    "answer": "D♭",
    "explain": "Ab 为根音的 纯四度(5半音) → D♭",
    "audio": {
      "kind": "interval",
      "interval": "P4",
      "root": "Ab",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0459",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Amaj7 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "E - A♭ - A - D♭",
    "explain": "Amaj7 的第二转位 = E - A♭ - A - D♭",
    "audio": {
      "kind": "chord",
      "spec": "A:maj7",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0474",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Adim7 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "C - E♭ - G♭ - A",
    "explain": "Adim7 的第一转位 = C - E♭ - G♭ - A",
    "audio": {
      "kind": "chord",
      "spec": "A:dim7",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0322",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Dm7 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "F - A - C - D",
    "explain": "Dmin7 的第一转位 = F - A - C - D",
    "audio": {
      "kind": "chord",
      "spec": "D:min7",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0247",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 A，请写出减三和弦的三个音（格式如 C - E - G）：",
    "answer": "A - C - Eb",
    "explain": "Adim = A - C - Eb",
    "audio": {
      "kind": "chord",
      "spec": "A:dim",
      "inv": 0,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0364",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Em7 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "D - E - G - B",
    "explain": "Emin7 的第三转位 = D - E - G - B",
    "audio": {
      "kind": "chord",
      "spec": "E:min7",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0375",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Edim7 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "B♭ - D♭ - E - G",
    "explain": "Edim7 的第二转位 = B♭ - D♭ - E - G",
    "audio": {
      "kind": "chord",
      "spec": "E:dim7",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0014",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 Db，请写出小三度 上方的音名：",
    "answer": "E",
    "explain": "Db 为根音的 小三度(3半音) → E",
    "audio": {
      "kind": "interval",
      "interval": "m3",
      "root": "Db",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0390",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Fm7b5 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "A♭ - B - E♭ - F",
    "explain": "Fm7b5 的第一转位 = A♭ - B - E♭ - F",
    "audio": {
      "kind": "chord",
      "spec": "F:m7b5",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0055",
    "chapter": 10,
    "difficulty": 3,
    "stem": "给定根音 E，请写出大七度 上方的音名：",
    "answer": "E♭",
    "explain": "E 为根音的 大七度(11半音) → E♭",
    "audio": {
      "kind": "interval",
      "interval": "M7",
      "root": "E",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0325",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 D，请写出属七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "D - F# - A - C",
    "explain": "Ddom7 = D - F# - A - C",
    "audio": {
      "kind": "chord",
      "spec": "D:dom7",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0261",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Bbdim 的第二转位音（格式如 C - E - G）：",
    "answer": "E - B♭ - D♭",
    "explain": "Bbdim 的第二转位 = E - B♭ - D♭",
    "audio": {
      "kind": "chord",
      "spec": "Bb:dim",
      "inv": 2,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0094",
    "chapter": 10,
    "difficulty": 3,
    "stem": "给定根音 Ab，请写出三全音 上方的音名：",
    "answer": "D",
    "explain": "Ab 为根音的 三全音(6半音) → D",
    "audio": {
      "kind": "interval",
      "interval": "TT",
      "root": "Ab",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0497",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 B，请写出大七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "B - D# - F# - A#",
    "explain": "Bmaj7 = B - D# - F# - A#",
    "audio": {
      "kind": "chord",
      "spec": "B:maj7",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0369",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 E，请写出半减七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "E - G - Bb - D",
    "explain": "Em7b5 = E - G - Bb - D",
    "audio": {
      "kind": "chord",
      "spec": "E:m7b5",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0242",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Amaj 的第一转位音（格式如 C - E - G）：",
    "answer": "D♭ - E - A",
    "explain": "Amaj 的第一转位 = D♭ - E - A",
    "audio": {
      "kind": "chord",
      "spec": "A:maj",
      "inv": 1,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0184",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 E，请写出小三和弦的三个音（格式如 C - E - G）：",
    "answer": "E - G - B",
    "explain": "Em = E - G - B",
    "audio": {
      "kind": "chord",
      "spec": "E:min",
      "inv": 0,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0371",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Em7b5 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "B♭ - D - E - G",
    "explain": "Em7b5 的第二转位 = B♭ - D - E - G",
    "audio": {
      "kind": "chord",
      "spec": "E:m7b5",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0356",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Ebdim7 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "C - E♭ - G♭ - A",
    "explain": "Ebdim7 的第三转位 = C - E♭ - G♭ - A",
    "audio": {
      "kind": "chord",
      "spec": "Eb:dim7",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0278",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Cmaj7 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "E - G - B - C",
    "explain": "Cmaj7 的第一转位 = E - G - B - C",
    "audio": {
      "kind": "chord",
      "spec": "C:maj7",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0462",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Am7 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "C - E - G - A",
    "explain": "Amin7 的第一转位 = C - E - G - A",
    "audio": {
      "kind": "chord",
      "spec": "A:min7",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0321",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 D，请写出小七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "D - F - A - C",
    "explain": "Dmin7 = D - F - A - C",
    "audio": {
      "kind": "chord",
      "spec": "D:min7",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0448",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Ab7 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "G♭ - A♭ - C - E♭",
    "explain": "Abdom7 的第三转位 = G♭ - A♭ - C - E♭",
    "audio": {
      "kind": "chord",
      "spec": "Ab:dom7",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0095",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 Ab，请写出纯五度 上方的音名：",
    "answer": "E♭",
    "explain": "Ab 为根音的 纯五度(7半音) → E♭",
    "audio": {
      "kind": "interval",
      "interval": "P5",
      "root": "Ab",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0159",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Dmaj 的第二转位音（格式如 C - E - G）：",
    "answer": "A - D - G♭",
    "explain": "Dmaj 的第二转位 = A - D - G♭",
    "audio": {
      "kind": "chord",
      "spec": "D:maj",
      "inv": 2,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0511",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Bm7b5 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "F - A - B - D",
    "explain": "Bm7b5 的第二转位 = F - A - B - D",
    "audio": {
      "kind": "chord",
      "spec": "B:m7b5",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0465",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 A，请写出属七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "A - C# - E - G",
    "explain": "Adom7 = A - C# - E - G",
    "audio": {
      "kind": "chord",
      "spec": "A:dom7",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0087",
    "chapter": 10,
    "difficulty": 3,
    "stem": "给定根音 G，请写出小七度 上方的音名：",
    "answer": "F",
    "explain": "G 为根音的 小七度(10半音) → F",
    "audio": {
      "kind": "interval",
      "interval": "m7",
      "root": "G",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0360",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Emaj7 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "E♭ - E - A♭ - B",
    "explain": "Emaj7 的第三转位 = E♭ - E - A♭ - B",
    "audio": {
      "kind": "chord",
      "spec": "E:maj7",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0451",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Abm7b5 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "D - G♭ - A♭ - B",
    "explain": "Abm7b5 的第二转位 = D - G♭ - A♭ - B",
    "audio": {
      "kind": "chord",
      "spec": "Ab:m7b5",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0057",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 F，请写出大二度 上方的音名：",
    "answer": "G",
    "explain": "F 为根音的 大二度(2半音) → G",
    "audio": {
      "kind": "interval",
      "interval": "M2",
      "root": "F",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0508",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 B7 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "A - B - E♭ - G♭",
    "explain": "Bdom7 的第三转位 = A - B - E♭ - G♭",
    "audio": {
      "kind": "chord",
      "spec": "B:dom7",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0237",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Abdim 的第二转位音（格式如 C - E - G）：",
    "answer": "D - A♭ - B",
    "explain": "Abdim 的第二转位 = D - A♭ - B",
    "audio": {
      "kind": "chord",
      "spec": "Ab:dim",
      "inv": 2,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0204",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Faug 的第二转位音（格式如 C - E - G）：",
    "answer": "D♭ - F - A",
    "explain": "Faug 的第二转位 = D♭ - F - A",
    "audio": {
      "kind": "chord",
      "spec": "F:aug",
      "inv": 2,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0002",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 C，请写出大二度 上方的音名：",
    "answer": "D",
    "explain": "C 为根音的 大二度(2半音) → D",
    "audio": {
      "kind": "interval",
      "interval": "M2",
      "root": "C",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0069",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 Gb，请写出小三度 上方的音名：",
    "answer": "A",
    "explain": "Gb 为根音的 小三度(3半音) → A",
    "audio": {
      "kind": "interval",
      "interval": "m3",
      "root": "Gb",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0157",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 D，请写出大三和弦的三个音（格式如 C - E - G）：",
    "answer": "D - F# - A",
    "explain": "Dmaj = D - F# - A",
    "audio": {
      "kind": "chord",
      "spec": "D:maj",
      "inv": 0,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0376",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Edim7 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "D♭ - E - G - B♭",
    "explain": "Edim7 的第三转位 = D♭ - E - G - B♭",
    "audio": {
      "kind": "chord",
      "spec": "E:dim7",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0288",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 C7 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "B♭ - C - E - G",
    "explain": "Cdom7 的第三转位 = B♭ - C - E - G",
    "audio": {
      "kind": "chord",
      "spec": "C:dom7",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0170",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Ebmaj 的第一转位音（格式如 C - E - G）：",
    "answer": "G - B♭ - E♭",
    "explain": "Ebmaj 的第一转位 = G - B♭ - E♭",
    "audio": {
      "kind": "chord",
      "spec": "Eb:maj",
      "inv": 1,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0111",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 Bb，请写出小二度 上方的音名：",
    "answer": "B",
    "explain": "Bb 为根音的 小二度(1半音) → B",
    "audio": {
      "kind": "interval",
      "interval": "m2",
      "root": "Bb",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0351",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Ebm7b5 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "A - D♭ - E♭ - G♭",
    "explain": "Ebm7b5 的第二转位 = A - D♭ - E♭ - G♭",
    "audio": {
      "kind": "chord",
      "spec": "Eb:m7b5",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0250",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 A，请写出增三和弦的三个音（格式如 C - E - G）：",
    "answer": "A - C# - E#",
    "explain": "Aaug = A - C# - E#",
    "audio": {
      "kind": "chord",
      "spec": "A:aug",
      "inv": 0,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0161",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Dm 的第一转位音（格式如 C - E - G）：",
    "answer": "F - A - D",
    "explain": "Dm 的第一转位 = F - A - D",
    "audio": {
      "kind": "chord",
      "spec": "D:min",
      "inv": 1,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0409",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 Gb，请写出半减七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "Gb - Bbb - Dbb - Fb",
    "explain": "Gbm7b5 = Gb - Bbb - Dbb - Fb",
    "audio": {
      "kind": "chord",
      "spec": "Gb:m7b5",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0217",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 G，请写出大三和弦的三个音（格式如 C - E - G）：",
    "answer": "G - B - D",
    "explain": "Gmaj = G - B - D",
    "audio": {
      "kind": "chord",
      "spec": "G:maj",
      "inv": 0,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0367",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 E7 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "B - D - E - A♭",
    "explain": "Edom7 的第二转位 = B - D - E - A♭",
    "audio": {
      "kind": "chord",
      "spec": "E:dom7",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0491",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Bbm7b5 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "E - A♭ - B♭ - D♭",
    "explain": "Bbm7b5 的第二转位 = E - A♭ - B♭ - D♭",
    "audio": {
      "kind": "chord",
      "spec": "Bb:m7b5",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0374",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Edim7 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "G - B♭ - D♭ - E",
    "explain": "Edim7 的第一转位 = G - B♭ - D♭ - E",
    "audio": {
      "kind": "chord",
      "spec": "E:dim7",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0244",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 A，请写出小三和弦的三个音（格式如 C - E - G）：",
    "answer": "A - C - E",
    "explain": "Am = A - C - E",
    "audio": {
      "kind": "chord",
      "spec": "A:min",
      "inv": 0,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0224",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Gdim 的第一转位音（格式如 C - E - G）：",
    "answer": "B♭ - D♭ - G",
    "explain": "Gdim 的第一转位 = B♭ - D♭ - G",
    "audio": {
      "kind": "chord",
      "spec": "G:dim",
      "inv": 1,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0082",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 G，请写出纯四度 上方的音名：",
    "answer": "C",
    "explain": "G 为根音的 纯四度(5半音) → C",
    "audio": {
      "kind": "interval",
      "interval": "P4",
      "root": "G",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0003",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 C，请写出小三度 上方的音名：",
    "answer": "E♭",
    "explain": "C 为根音的 小三度(3半音) → E♭",
    "audio": {
      "kind": "interval",
      "interval": "m3",
      "root": "C",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0110",
    "chapter": 10,
    "difficulty": 3,
    "stem": "给定根音 A，请写出大七度 上方的音名：",
    "answer": "A♭",
    "explain": "A 为根音的 大七度(11半音) → A♭",
    "audio": {
      "kind": "interval",
      "interval": "M7",
      "root": "A",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0164",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Ddim 的第一转位音（格式如 C - E - G）：",
    "answer": "F - A♭ - D",
    "explain": "Ddim 的第一转位 = F - A♭ - D",
    "audio": {
      "kind": "chord",
      "spec": "D:dim",
      "inv": 1,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0388",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 F7 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "E♭ - F - A - C",
    "explain": "Fdom7 的第三转位 = E♭ - F - A - C",
    "audio": {
      "kind": "chord",
      "spec": "F:dom7",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0073",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 Gb，请写出纯五度 上方的音名：",
    "answer": "D♭",
    "explain": "Gb 为根音的 纯五度(7半音) → D♭",
    "audio": {
      "kind": "interval",
      "interval": "P5",
      "root": "Gb",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0220",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 G，请写出小三和弦的三个音（格式如 C - E - G）：",
    "answer": "G - Bb - D",
    "explain": "Gm = G - Bb - D",
    "audio": {
      "kind": "chord",
      "spec": "G:min",
      "inv": 0,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0142",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 C，请写出增三和弦的三个音（格式如 C - E - G）：",
    "answer": "C - E - G#",
    "explain": "Caug = C - E - G#",
    "audio": {
      "kind": "chord",
      "spec": "C:aug",
      "inv": 0,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0128",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 B，请写出纯五度 上方的音名：",
    "answer": "G♭",
    "explain": "B 为根音的 纯五度(7半音) → G♭",
    "audio": {
      "kind": "interval",
      "interval": "P5",
      "root": "B",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0049",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 E，请写出纯四度 上方的音名：",
    "answer": "A",
    "explain": "E 为根音的 纯四度(5半音) → A",
    "audio": {
      "kind": "interval",
      "interval": "P4",
      "root": "E",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0298",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Dbmaj7 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "F - A♭ - C - D♭",
    "explain": "Dbmaj7 的第一转位 = F - A♭ - C - D♭",
    "audio": {
      "kind": "chord",
      "spec": "Db:maj7",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0129",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 B，请写出小六度 上方的音名：",
    "answer": "G",
    "explain": "B 为根音的 小六度(8半音) → G",
    "audio": {
      "kind": "interval",
      "interval": "m6",
      "root": "B",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0443",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Abm7 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "E♭ - G♭ - A♭ - B",
    "explain": "Abmin7 的第二转位 = E♭ - G♭ - A♭ - B",
    "audio": {
      "kind": "chord",
      "spec": "Ab:min7",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0098",
    "chapter": 10,
    "difficulty": 3,
    "stem": "给定根音 Ab，请写出小七度 上方的音名：",
    "answer": "G♭",
    "explain": "Ab 为根音的 小七度(10半音) → G♭",
    "audio": {
      "kind": "interval",
      "interval": "m7",
      "root": "Ab",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0158",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Dmaj 的第一转位音（格式如 C - E - G）：",
    "answer": "G♭ - A - D",
    "explain": "Dmaj 的第一转位 = G♭ - A - D",
    "audio": {
      "kind": "chord",
      "spec": "D:maj",
      "inv": 1,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0160",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 D，请写出小三和弦的三个音（格式如 C - E - G）：",
    "answer": "D - F - A",
    "explain": "Dm = D - F - A",
    "audio": {
      "kind": "chord",
      "spec": "D:min",
      "inv": 0,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0041",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 Eb，请写出小六度 上方的音名：",
    "answer": "B",
    "explain": "Eb 为根音的 小六度(8半音) → B",
    "audio": {
      "kind": "interval",
      "interval": "m6",
      "root": "Eb",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0428",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 G7 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "F - G - B - D",
    "explain": "Gdom7 的第三转位 = F - G - B - D",
    "audio": {
      "kind": "chord",
      "spec": "G:dom7",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0163",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 D，请写出减三和弦的三个音（格式如 C - E - G）：",
    "answer": "D - F - Ab",
    "explain": "Ddim = D - F - Ab",
    "audio": {
      "kind": "chord",
      "spec": "D:dim",
      "inv": 0,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0277",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 C，请写出大七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "C - E - G - B",
    "explain": "Cmaj7 = C - E - G - B",
    "audio": {
      "kind": "chord",
      "spec": "C:maj7",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0085",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 G，请写出小六度 上方的音名：",
    "answer": "E♭",
    "explain": "G 为根音的 小六度(8半音) → E♭",
    "audio": {
      "kind": "interval",
      "interval": "m6",
      "root": "G",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0037",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 Eb，请写出大三度 上方的音名：",
    "answer": "G",
    "explain": "Eb 为根音的 大三度(4半音) → G",
    "audio": {
      "kind": "interval",
      "interval": "M3",
      "root": "Eb",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0487",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Bb7 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "F - A♭ - B♭ - D",
    "explain": "Bbdom7 的第二转位 = F - A♭ - B♭ - D",
    "audio": {
      "kind": "chord",
      "spec": "Bb:dom7",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0436",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Gdim7 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "E - G - B♭ - D♭",
    "explain": "Gdim7 的第三转位 = E - G - B♭ - D♭",
    "audio": {
      "kind": "chord",
      "spec": "G:dim7",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0168",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Daug 的第二转位音（格式如 C - E - G）：",
    "answer": "B♭ - D - G♭",
    "explain": "Daug 的第二转位 = B♭ - D - G♭",
    "audio": {
      "kind": "chord",
      "spec": "D:aug",
      "inv": 2,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0263",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Bbaug 的第一转位音（格式如 C - E - G）：",
    "answer": "D - G♭ - B♭",
    "explain": "Bbaug 的第一转位 = D - G♭ - B♭",
    "audio": {
      "kind": "chord",
      "spec": "Bb:aug",
      "inv": 1,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0306",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Db7 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "F - A♭ - B - D♭",
    "explain": "Dbdom7 的第一转位 = F - A♭ - B - D♭",
    "audio": {
      "kind": "chord",
      "spec": "Db:dom7",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0183",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Emaj 的第二转位音（格式如 C - E - G）：",
    "answer": "B - E - A♭",
    "explain": "Emaj 的第二转位 = B - E - A♭",
    "audio": {
      "kind": "chord",
      "spec": "E:maj",
      "inv": 2,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0138",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Cm 的第二转位音（格式如 C - E - G）：",
    "answer": "G - C - E♭",
    "explain": "Cm 的第二转位 = G - C - E♭",
    "audio": {
      "kind": "chord",
      "spec": "C:min",
      "inv": 2,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0194",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Fmaj 的第一转位音（格式如 C - E - G）：",
    "answer": "A - C - F",
    "explain": "Fmaj 的第一转位 = A - C - F",
    "audio": {
      "kind": "chord",
      "spec": "F:maj",
      "inv": 1,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0177",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Ebdim 的第二转位音（格式如 C - E - G）：",
    "answer": "A - E♭ - G♭",
    "explain": "Ebdim 的第二转位 = A - E♭ - G♭",
    "audio": {
      "kind": "chord",
      "spec": "Eb:dim",
      "inv": 2,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0318",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Dmaj7 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "G♭ - A - D♭ - D",
    "explain": "Dmaj7 的第一转位 = G♭ - A - D♭ - D",
    "audio": {
      "kind": "chord",
      "spec": "D:maj7",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0328",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 D7 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "C - D - G♭ - A",
    "explain": "Ddom7 的第三转位 = C - D - G♭ - A",
    "audio": {
      "kind": "chord",
      "spec": "D:dom7",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0213",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Gbdim 的第二转位音（格式如 C - E - G）：",
    "answer": "C - G♭ - A",
    "explain": "Gbdim 的第二转位 = C - G♭ - A",
    "audio": {
      "kind": "chord",
      "spec": "Gb:dim",
      "inv": 2,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0434",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Gdim7 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "B♭ - D♭ - E - G",
    "explain": "Gdim7 的第一转位 = B♭ - D♭ - E - G",
    "audio": {
      "kind": "chord",
      "spec": "G:dim7",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0273",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Bdim 的第二转位音（格式如 C - E - G）：",
    "answer": "F - B - D",
    "explain": "Bdim 的第二转位 = F - B - D",
    "audio": {
      "kind": "chord",
      "spec": "B:dim",
      "inv": 2,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0203",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Faug 的第一转位音（格式如 C - E - G）：",
    "answer": "A - D♭ - F",
    "explain": "Faug 的第一转位 = A - D♭ - F",
    "audio": {
      "kind": "chord",
      "spec": "F:aug",
      "inv": 1,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0358",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Emaj7 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "A♭ - B - E♭ - E",
    "explain": "Emaj7 的第一转位 = A♭ - B - E♭ - E",
    "audio": {
      "kind": "chord",
      "spec": "E:maj7",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0466",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 A7 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "D♭ - E - G - A",
    "explain": "Adom7 的第一转位 = D♭ - E - G - A",
    "audio": {
      "kind": "chord",
      "spec": "A:dom7",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0392",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Fm7b5 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "E♭ - F - A♭ - B",
    "explain": "Fm7b5 的第三转位 = E♭ - F - A♭ - B",
    "audio": {
      "kind": "chord",
      "spec": "F:m7b5",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0280",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Cmaj7 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "B - C - E - G",
    "explain": "Cmaj7 的第三转位 = B - C - E - G",
    "audio": {
      "kind": "chord",
      "spec": "C:maj7",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0192",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Eaug 的第二转位音（格式如 C - E - G）：",
    "answer": "C - E - A♭",
    "explain": "Eaug 的第二转位 = C - E - A♭",
    "audio": {
      "kind": "chord",
      "spec": "E:aug",
      "inv": 2,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0018",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 Db，请写出纯五度 上方的音名：",
    "answer": "A♭",
    "explain": "Db 为根音的 纯五度(7半音) → A♭",
    "audio": {
      "kind": "interval",
      "interval": "P5",
      "root": "Db",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0496",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Bbdim7 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "G - B♭ - D♭ - E",
    "explain": "Bbdim7 的第三转位 = G - B♭ - D♭ - E",
    "audio": {
      "kind": "chord",
      "spec": "Bb:dim7",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0411",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Gbm7b5 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "C - E - G♭ - A",
    "explain": "Gbm7b5 的第二转位 = C - E - G♭ - A",
    "audio": {
      "kind": "chord",
      "spec": "Gb:m7b5",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0455",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Abdim7 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "D - F - A♭ - B",
    "explain": "Abdim7 的第二转位 = D - F - A♭ - B",
    "audio": {
      "kind": "chord",
      "spec": "Ab:dim7",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0130",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 B，请写出大六度 上方的音名：",
    "answer": "A♭",
    "explain": "B 为根音的 大六度(9半音) → A♭",
    "audio": {
      "kind": "interval",
      "interval": "M6",
      "root": "B",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0054",
    "chapter": 10,
    "difficulty": 3,
    "stem": "给定根音 E，请写出小七度 上方的音名：",
    "answer": "D",
    "explain": "E 为根音的 小七度(10半音) → D",
    "audio": {
      "kind": "interval",
      "interval": "m7",
      "root": "E",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0303",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Dbm7 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "A♭ - B - D♭ - E",
    "explain": "Dbmin7 的第二转位 = A♭ - B - D♭ - E",
    "audio": {
      "kind": "chord",
      "spec": "Db:min7",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0010",
    "chapter": 10,
    "difficulty": 3,
    "stem": "给定根音 C，请写出小七度 上方的音名：",
    "answer": "B♭",
    "explain": "C 为根音的 小七度(10半音) → B♭",
    "audio": {
      "kind": "interval",
      "interval": "m7",
      "root": "C",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0013",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 Db，请写出大二度 上方的音名：",
    "answer": "E♭",
    "explain": "Db 为根音的 大二度(2半音) → E♭",
    "audio": {
      "kind": "interval",
      "interval": "M2",
      "root": "Db",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0043",
    "chapter": 10,
    "difficulty": 3,
    "stem": "给定根音 Eb，请写出小七度 上方的音名：",
    "answer": "D♭",
    "explain": "Eb 为根音的 小七度(10半音) → D♭",
    "audio": {
      "kind": "interval",
      "interval": "m7",
      "root": "Eb",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0040",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 Eb，请写出纯五度 上方的音名：",
    "answer": "B♭",
    "explain": "Eb 为根音的 纯五度(7半音) → B♭",
    "audio": {
      "kind": "interval",
      "interval": "P5",
      "root": "Eb",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0118",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 Bb，请写出小六度 上方的音名：",
    "answer": "G♭",
    "explain": "Bb 为根音的 小六度(8半音) → G♭",
    "audio": {
      "kind": "interval",
      "interval": "m6",
      "root": "Bb",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0096",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 Ab，请写出小六度 上方的音名：",
    "answer": "E",
    "explain": "Ab 为根音的 小六度(8半音) → E",
    "audio": {
      "kind": "interval",
      "interval": "m6",
      "root": "Ab",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0123",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 B，请写出大二度 上方的音名：",
    "answer": "D♭",
    "explain": "B 为根音的 大二度(2半音) → D♭",
    "audio": {
      "kind": "interval",
      "interval": "M2",
      "root": "B",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0424",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Gm7 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "F - G - B♭ - D",
    "explain": "Gmin7 的第三转位 = F - G - B♭ - D",
    "audio": {
      "kind": "chord",
      "spec": "G:min7",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0482",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Bbm7 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "D♭ - F - A♭ - B♭",
    "explain": "Bbmin7 的第一转位 = D♭ - F - A♭ - B♭",
    "audio": {
      "kind": "chord",
      "spec": "Bb:min7",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0426",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 G7 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "B - D - F - G",
    "explain": "Gdom7 的第一转位 = B - D - F - G",
    "audio": {
      "kind": "chord",
      "spec": "G:dom7",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0493",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 Bb，请写出减七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "Bb - Db - Fb - Abb",
    "explain": "Bbdim7 = Bb - Db - Fb - Abb",
    "audio": {
      "kind": "chord",
      "spec": "Bb:dim7",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0282",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Cm7 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "E♭ - G - B♭ - C",
    "explain": "Cmin7 的第一转位 = E♭ - G - B♭ - C",
    "audio": {
      "kind": "chord",
      "spec": "C:min7",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0310",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Dbm7b5 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "E - G - B - D♭",
    "explain": "Dbm7b5 的第一转位 = E - G - B - D♭",
    "audio": {
      "kind": "chord",
      "spec": "Db:m7b5",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0024",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 D，请写出大二度 上方的音名：",
    "answer": "E",
    "explain": "D 为根音的 大二度(2半音) → E",
    "audio": {
      "kind": "interval",
      "interval": "M2",
      "root": "D",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0206",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Gbmaj 的第一转位音（格式如 C - E - G）：",
    "answer": "B♭ - D♭ - G♭",
    "explain": "Gbmaj 的第一转位 = B♭ - D♭ - G♭",
    "audio": {
      "kind": "chord",
      "spec": "Gb:maj",
      "inv": 1,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0065",
    "chapter": 10,
    "difficulty": 3,
    "stem": "给定根音 F，请写出小七度 上方的音名：",
    "answer": "E♭",
    "explain": "F 为根音的 小七度(10半音) → E♭",
    "audio": {
      "kind": "interval",
      "interval": "m7",
      "root": "F",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0432",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Gm7b5 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "F - G - B♭ - D♭",
    "explain": "Gm7b5 的第三转位 = F - G - B♭ - D♭",
    "audio": {
      "kind": "chord",
      "spec": "G:m7b5",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0287",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 C7 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "G - B♭ - C - E",
    "explain": "Cdom7 的第二转位 = G - B♭ - C - E",
    "audio": {
      "kind": "chord",
      "spec": "C:dom7",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0032",
    "chapter": 10,
    "difficulty": 3,
    "stem": "给定根音 D，请写出小七度 上方的音名：",
    "answer": "C",
    "explain": "D 为根音的 小七度(10半音) → C",
    "audio": {
      "kind": "interval",
      "interval": "m7",
      "root": "D",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0238",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 Ab，请写出增三和弦的三个音（格式如 C - E - G）：",
    "answer": "Ab - C - E",
    "explain": "Abaug = Ab - C - E",
    "audio": {
      "kind": "chord",
      "spec": "Ab:aug",
      "inv": 0,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0028",
    "chapter": 10,
    "difficulty": 3,
    "stem": "给定根音 D，请写出三全音 上方的音名：",
    "answer": "A♭",
    "explain": "D 为根音的 三全音(6半音) → A♭",
    "audio": {
      "kind": "interval",
      "interval": "TT",
      "root": "D",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0101",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 A，请写出大二度 上方的音名：",
    "answer": "B",
    "explain": "A 为根音的 大二度(2半音) → B",
    "audio": {
      "kind": "interval",
      "interval": "M2",
      "root": "A",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0120",
    "chapter": 10,
    "difficulty": 3,
    "stem": "给定根音 Bb，请写出小七度 上方的音名：",
    "answer": "A♭",
    "explain": "Bb 为根音的 小七度(10半音) → A♭",
    "audio": {
      "kind": "interval",
      "interval": "m7",
      "root": "Bb",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0439",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Abmaj7 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "E♭ - G - A♭ - C",
    "explain": "Abmaj7 的第二转位 = E♭ - G - A♭ - C",
    "audio": {
      "kind": "chord",
      "spec": "Ab:maj7",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0445",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 Ab，请写出属七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "Ab - C - Eb - Gb",
    "explain": "Abdom7 = Ab - C - Eb - Gb",
    "audio": {
      "kind": "chord",
      "spec": "Ab:dom7",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0289",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 C，请写出半减七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "C - Eb - Gb - Bb",
    "explain": "Cm7b5 = C - Eb - Gb - Bb",
    "audio": {
      "kind": "chord",
      "spec": "C:m7b5",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0026",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 D，请写出大三度 上方的音名：",
    "answer": "G♭",
    "explain": "D 为根音的 大三度(4半音) → G♭",
    "audio": {
      "kind": "interval",
      "interval": "M3",
      "root": "D",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0133",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 C，请写出大三和弦的三个音（格式如 C - E - G）：",
    "answer": "C - E - G",
    "explain": "Cmaj = C - E - G",
    "audio": {
      "kind": "chord",
      "spec": "C:maj",
      "inv": 0,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0348",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Eb7 的第三转位音（格式如 C - E - G - B♭）：",
    "answer": "D♭ - E♭ - G - B♭",
    "explain": "Ebdom7 的第三转位 = D♭ - E♭ - G - B♭",
    "audio": {
      "kind": "chord",
      "spec": "Eb:dom7",
      "inv": 3,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0229",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 Ab，请写出大三和弦的三个音（格式如 C - E - G）：",
    "answer": "Ab - C - Eb",
    "explain": "Abmaj = Ab - C - Eb",
    "audio": {
      "kind": "chord",
      "spec": "Ab:maj",
      "inv": 0,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0293",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 C，请写出减七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "C - Eb - Gb - Bbb",
    "explain": "Cdim7 = C - Eb - Gb - Bbb",
    "audio": {
      "kind": "chord",
      "spec": "C:dim7",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "interval",
    "id": "0B-0122",
    "chapter": 10,
    "difficulty": 1,
    "stem": "给定根音 B，请写出小二度 上方的音名：",
    "answer": "C",
    "explain": "B 为根音的 小二度(1半音) → C",
    "audio": {
      "kind": "interval",
      "interval": "m2",
      "root": "B",
      "octave": 4,
      "mode": "block",
      "duration": 1.2
    },
    "tags": [
      "构写",
      "音程"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0486",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Bb7 的第一转位音（格式如 C - E - G - B♭）：",
    "answer": "D - F - A♭ - B♭",
    "explain": "Bbdom7 的第一转位 = D - F - A♭ - B♭",
    "audio": {
      "kind": "chord",
      "spec": "Bb:dom7",
      "inv": 1,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0243",
    "chapter": 10,
    "difficulty": 2,
    "stem": "请写出 Amaj 的第二转位音（格式如 C - E - G）：",
    "answer": "E - A - D♭",
    "explain": "Amaj 的第二转位 = E - A - D♭",
    "audio": {
      "kind": "chord",
      "spec": "A:maj",
      "inv": 2,
      "mode": "block",
      "duration": 1.8
    },
    "tags": [
      "构写",
      "和弦",
      "三和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0381",
    "chapter": 10,
    "difficulty": 2,
    "stem": "给定根音 F，请写出小七和弦的四个音（格式如 C - E - G - B♭）：",
    "answer": "F - Ab - C - Eb",
    "explain": "Fmin7 = F - Ab - C - Eb",
    "audio": {
      "kind": "chord",
      "spec": "F:min7",
      "inv": 0,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  },
  {
    "type": "fill",
    "kind": "chord",
    "id": "0B-0415",
    "chapter": 10,
    "difficulty": 3,
    "stem": "请写出 Gbdim7 的第二转位音（格式如 C - E - G - B♭）：",
    "answer": "C - E♭ - G♭ - A",
    "explain": "Gbdim7 的第二转位 = C - E♭ - G♭ - A",
    "audio": {
      "kind": "chord",
      "spec": "Gb:dim7",
      "inv": 2,
      "mode": "arp",
      "duration": 2.2
    },
    "tags": [
      "构写",
      "和弦",
      "七和弦"
    ],
    "source": "原创"
  }
];
if(typeof window!==undefined){window.QUESTIONS_BUILD=Q;}
else if(typeof module!=="undefined"){module.exports=Q;}
})();
