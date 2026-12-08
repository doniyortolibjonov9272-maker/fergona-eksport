const cargoResearch = {
  "air": {
    "O‘sh": [
      "OSS",
      538,
      130,
      null,
      true
    ],
    "Bishkek": [
      "BSZ",
      707,
      135,
      0.47,
      true
    ],
    "Almati": [
      "ALA",
      914,
      165,
      0.5,
      true
    ],
    "Astana": [
      "NQZ",
      1336,
      195,
      0.55,
      true
    ],
    "Xo‘jand": [
      "LBD"
    ],
    "Dushanbe": [
      "DYU",
      536,
      135,
      0.46,
      true
    ],
    "Moskva": [
      "VKO",
      3043,
      285,
      0.8,
      false
    ],
    "Qozon": [
      "KZN",
      2373,
      225,
      0.7,
      false
    ]
  },
  "rail": {
    "O‘sh": [
      "Qorasuv–O‘sh",
      "Kara-Suu–Osh",
      "카라수–오시",
      "https://joldosh.me/ru/guide/where-to-depart"
    ],
    "Bishkek": [
      "Qozog‘iston → shimoliy Qirg‘iziston",
      "Kazakhstan → northern Kyrgyzstan",
      "카자흐스탄 → 키르기스스탄 북부",
      "https://joldosh.me/ru/guide/where-to-depart"
    ],
    "Almati": [
      "Keles–Sariog‘och",
      "Keles–Saryagash",
      "켈레스–사리아가시",
      "https://railway.uz/ru/uslugi/gruzovye_perevozki/5424/",
      [
        3,
        4
      ],
      35,
      "https://swiftlogistics.kz/rail-freight.html"
    ],
    "Astana": [
      "Qozog‘iston orqali",
      "Via Kazakhstan",
      "카자흐스탄 경유",
      "https://pegaslogistics.kz/uzbekistan-kazahstan/"
    ],
    "Xo‘jand": [
      "Bekobod orqali",
      "Via Bekabad",
      "베카바드 경유",
      "https://logistic-technology.uz/ru/uslugi/zhd-perevozki/iz-tadzhikistana-v-uzbekistan/"
    ],
    "Dushanbe": [
      "Termiz–Sariosiyo orqali",
      "Via Termez–Sariosiyo",
      "테르메즈–사리오시요 경유",
      "https://logistic-technology.uz/ru/uslugi/zhd-perevozki/iz-tadzhikistana-v-uzbekistan/"
    ],
    "Moskva": [
      "Qozog‘iston orqali Selyatino",
      "Via Kazakhstan to Selyatino",
      "카자흐스탄을 거쳐 셀랴티노",
      "https://osjd.org/api/media/resources/3385?action=download#page=74",
      [
        14,
        18
      ],
      2600,
      "https://tambroker.ru/tamozhennoe-oformlenie-eksporta-i-importa-gruzov-gruzoperevozki-v-iz-uzbekistana/"
    ],
    "Qozon": [
      "Qozog‘iston orqali",
      "Via Kazakhstan",
      "카자흐스탄 경유",
      "https://railway.uz/ru/uslugi/gruzovye_perevozki/5424/"
    ]
  }
};
const cargoLabels = {
  "uz": [
    "Parvoz vaqti",
    "Arxiv stavkasi / kg",
    "Parvoz jadvali",
    "Arxiv yuk tarifi",
    "Bozor misoli",
    "Yo‘lak manbasi",
    "Tasdiqlanmagan",
    "soat",
    "daq.",
    "Toshkent orqali",
    "Bevosita",
    "Almati → Toshkent",
    "Toshkent → Moskva",
    "tonna",
    "20 futlik konteyner",
    "dan",
    "Marg‘ilon konteyner terminali",
    "Aviayuk agenti",
    "O‘ztemiryo‘lkonteyner"
  ],
  "en": [
    "Flight time",
    "Historical rate / kg",
    "Flight schedule",
    "Historical cargo tariff",
    "Market example",
    "Corridor source",
    "Unconfirmed",
    "h",
    "min",
    "Via Tashkent",
    "Nonstop",
    "Almaty → Tashkent",
    "Tashkent → Moscow",
    "tonne",
    "20-ft container",
    "from",
    "Margilan container terminal",
    "Air cargo agent",
    "Uztemiryulkonteyner"
  ],
  "ko": [
    "비행 시간",
    "과거 운임 / kg",
    "항공편 일정",
    "과거 항공 운임",
    "시장 참고가",
    "운송 경로 출처",
    "미확정",
    "시간",
    "분",
    "타슈켄트 경유",
    "직항",
    "알마티 → 타슈켄트",
    "타슈켄트 → 모스크바",
    "톤",
    "20피트 컨테이너",
    "부터",
    "마르길란 컨테이너 터미널",
    "항공화물 대리점",
    "우즈테미르욜콘테이네르"
  ]
};

