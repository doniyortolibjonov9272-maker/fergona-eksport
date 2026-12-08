// Planning allowances in calendar days, not observed border queue times.
const delayScenarios = {
  "O‘sh": [
    [
      1,
      2
    ],
    [
      1,
      2
    ],
    [
      "Do‘stlik–Do‘stuk yo‘nalishida yuk navbati va hujjat tekshiruvi.",
      "Freight queues and document checks on the Dustlik–Dostuk corridor.",
      "두스틀리크–도스투크 구간 화물차 대기와 서류 검사."
    ],
    "https://traceca-org.org/fileadmin/fm-dam/TRACECA_Guide_for_Border_Crossing/Guide_for_Border_Crossing_updated_eng.pdf#page=29"
  ],
  "Bishkek": [
    [
      1,
      2
    ],
    [
      2,
      4
    ],
    [
      "Chegara navbati. Tog‘ yo‘li tanlansa, Too-Ashuu tomonida qor va muzlama yuk mashinalari harakatini cheklashi mumkin.",
      "Border queues. If the mountain route is used, snow and ice near Too-Ashuu can restrict trucks.",
      "국경 대기. 산악 경로를 이용하면 투아슈 일대의 눈과 결빙으로 화물차 운행이 제한될 수 있습니다."
    ],
    "https://24.kg/en/article/heavy-vehicle-traffic-restricted-on-too-ashuu-pass-due-to-snowfall"
  ],
  "Almati": [
    [
      1,
      2
    ],
    [
      2,
      3
    ],
    [
      "Tranzit yo‘liga qarab chegara navbati. Qorday orqali yurilsa, qor va muzlama harakatni sekinlashtirishi mumkin.",
      "Border queues depend on the transit route. Snow and ice may slow traffic if the route uses Kordai.",
      "경유 경로에 따라 국경 대기가 발생합니다. 코르다이 경유 시 눈과 결빙으로 운행이 지연될 수 있습니다."
    ],
    "https://www.gateway-logistics.kz/en/novosti/kordai-pereval-zakryt-2800-fur-zhambyl-4-dekabrya-2026"
  ],
  "Astana": [
    [
      1,
      3
    ],
    [
      2,
      4
    ],
    [
      "Qozog‘iston chegarasida yuk navbati. Qishda qor, bo‘ron va yuk transporti uchun vaqtinchalik yo‘l cheklovlari.",
      "Freight queues at the Kazakhstan border. Winter snow, blizzards and temporary truck restrictions.",
      "카자흐스탄 국경 화물차 대기. 겨울철 눈, 눈보라 및 화물차 운행 제한."
    ],
    "https://astana.kz/ru/news/01a23b1c-ee41-729b-b43f-17925a707950"
  ],
  "Xo‘jand": [
    [
      1,
      2
    ],
    [
      1,
      2
    ],
    [
      "Tanlangan chegara postida navbat va bojxona hujjatlarini tekshirish. Qor yoki muzlama bo‘lsa yo‘l sekinlashadi.",
      "Queueing and customs document checks at the selected crossing. Snow or ice can slow road travel.",
      "선택한 국경 검문소 대기와 통관 서류 검사. 눈과 결빙 시 도로 운행이 느려질 수 있습니다."
    ],
    "https://cpmm.carecprogram.org/data/"
  ],
  "Dushanbe": [
    [
      1,
      3
    ],
    [
      2,
      4
    ],
    [
      "Chegara navbati. Xo‘jand orqali yurilsa, tog‘ yo‘lida qishda muzlama, bahorda ko‘chki xavfi bor.",
      "Border queues. If routed through Khujand, the mountain road is exposed to winter ice and spring landslides.",
      "국경 대기. 후잔트 경유 시 산악도로에 겨울철 결빙과 봄철 산사태 위험이 있습니다."
    ],
    "https://travel.gc.ca/destinations/tajikistan"
  ],
  "Moskva": [
    [
      2,
      4
    ],
    [
      3,
      5
    ],
    [
      "Qozog‘iston orqali tranzitda navbat va hujjat tekshiruvi. Uzoq yo‘lda qishki ob-havo ham muddatni uzaytirishi mumkin.",
      "Queues and document checks during transit via Kazakhstan. Winter weather can add time on the longer route.",
      "카자흐스탄 경유 중 국경 대기 및 서류 검사. 겨울 기상 악화로 장거리 운송이 지연될 수 있습니다."
    ],
    "https://www.gov.kz/org/kgd-zhambyl/press/news/details/1277847?directionId=9482&lang=en"
  ],
  "Qozon": [
    [
      2,
      4
    ],
    [
      3,
      5
    ],
    [
      "Tranzit postlaridagi navbat, hujjat tekshiruvi va qor yoki muzlama tufayli yo‘l cheklovlari.",
      "Transit queues, document inspections and road restrictions due to snow or ice.",
      "경유지 대기, 서류 검사, 눈이나 결빙에 따른 도로 통제."
    ],
    "https://www.gov.kz/org/kgd-zhambyl/press/news/details/1277847?directionId=9482&lang=en"
  ]
};
const delayLabels = {
  "uz": {
    "dispatch": "Jo‘natish sanasi",
    "column": "Kechiksa, yetib kelish",
    "window": "Kechiksa, yetib kelish",
    "buffer": "Qo‘shimcha kutish",
    "title": "Kechikish sabablari",
    "source": "Sabab manbasi",
    "cta": "Jadvaldan shaharni tanlang.",
    "baseline": "Rejadagi yetib kelish",
    "empty": "Sanani kiriting",
    "method": "Jo‘natish sanasiga yo‘l muddati va qo‘shimcha kutish kunlari qo‘shildi. Kutish kunlari rejalashtirish uchun taxmin. Noyabr–martda qishki hisob qo‘llanadi.",
    "common": "Chegara navbati, hujjatdagi tafovut va qo‘shimcha bojxona tekshiruvi har qanday mavsumda muddatni uzaytirishi mumkin.",
    "priceStatus": "Narx holati",
    "dataStatus": "Ma’lumot holati",
    "estimatePrice": "Taxminiy narx",
    "carrierPrice": "Tashuvchi taklifi"
  },
  "en": {
    "dispatch": "Dispatch date",
    "column": "Arrival if delayed",
    "window": "Arrival if delayed",
    "buffer": "Extra days",
    "title": "Causes of delay",
    "source": "Risk source",
    "cta": "Select a city in the table.",
    "baseline": "Planned arrival",
    "empty": "Enter a date",
    "method": "The arrival window includes planned transit and estimated extra days. The winter scenario applies from November through March.",
    "common": "Border queues, document discrepancies and customs inspections can add time in any season.",
    "priceStatus": "Price status",
    "dataStatus": "Data status",
    "estimatePrice": "Estimated price",
    "carrierPrice": "Carrier quote"
  },
  "ko": {
    "dispatch": "출발일",
    "column": "지연 시 도착 예정",
    "window": "지연 시 도착 예정",
    "buffer": "추가 소요일",
    "title": "지연 원인",
    "source": "위험 요인 출처",
    "cta": "표에서 도시를 선택하세요.",
    "baseline": "계획 도착일",
    "empty": "날짜를 입력하세요",
    "method": "도착 예정일에는 계획 운송 기간과 예상 추가 소요일을 반영합니다. 11월부터 3월까지는 겨울 시나리오를 적용합니다.",
    "common": "국경 대기, 서류 불일치 및 추가 통관 검사는 계절에 관계없이 운송을 지연시킬 수 있습니다.",
    "priceStatus": "운임 상태",
    "dataStatus": "자료 상태",
    "estimatePrice": "예상 운임",
    "carrierPrice": "운송사 견적"
  }
};
