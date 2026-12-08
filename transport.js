const transportCopy = {
  "uz": {
    "label": "Transport turi",
    "pending": "Tasdiqlanmagan",
    "none": "Ma’lumot yo‘q",
    "road": {
      "name": "Avtomobil",
      "map": "Avtomobil yo‘nalishlari",
      "intro": "Masofa, yetkazish muddati va bir fura uchun dastlabki transport smetasi.",
      "estimate": "Avtomobil tashuvi smetasi",
      "distance": "Yo‘l masofasi",
      "price": "Transport / fura",
      "customs": "Avtomobil tashuvida bojxona va SKD",
      "document": "Tashuvchidan yuk furasining o‘tish punkti, tranzit hujjatlari va chegarada kutish xarajatlarini aniqlang."
    },
    "rail": {
      "name": "Temiryo‘l",
      "map": "Temiryo‘l yuk yo‘laklari",
      "intro": "Temiryo‘l tashuvi uchun stansiyalar, marshrut, muddat va narx tashuvchidan tasdiqlanishi kerak.",
      "estimate": "Temiryo‘l tashuvi smetasi",
      "distance": "Temiryo‘l masofasi",
      "price": "Transport / jo‘natma",
      "customs": "Temiryo‘l tashuvida bojxona va SKD",
      "note": "Jo‘natish uchun Marg‘ilon terminali ko‘rib chiqiladi. Almati va Moskva raqamlari boshqa boshlanish nuqtasi yoki teskari yo‘nalish uchun ochiq bozor misollari. Marg‘ilondan tarif kilometri, narx va muddatni operator tasdiqlaydi.",
      "document": "Temiryo‘l yuk xati, tranzit va import qaysi stansiya yoki terminalda rasmiylashtirilishini tashuvchi bilan aniqlang.",
      "skd": "Komplekt soni va gabaritlarini konteyner yoki vagon sig‘imiga solishtiring. Terminalda yuklash, qayta yuklash va omborgacha avtomobil tashuvini ham smetaga qo‘shing."
    },
    "air": {
      "name": "Avia",
      "map": "Avia parvoz yo‘nalishlari",
      "intro": "Avia yuk tashuvi uchun aeroportlar, marshrut, muddat va narx tashuvchidan tasdiqlanishi kerak.",
      "estimate": "Avia yuk tashuvi smetasi",
      "distance": "Parvoz masofasi",
      "price": "Transport / jo‘natma",
      "customs": "Avia tashuvda bojxona va SKD",
      "note": "Masofa va vaqt parvoz bo‘laklari bo‘yicha. Ulanish, bojxona va omborgacha tashuv kiritilmagan. Chiziqlar sxematik. 2022–2023-yillardagi arxiv qiymatlari oddiy yukning 100 kg toifasi uchun bazaviy stavka.",
      "document": "Avia yuk xati (AWB), eksport va import rasmiylashtiruvi qaysi aeroportda bajarilishini hamda terminal to‘lovlarini tashuvchi bilan aniqlang.",
      "skd": "Qadoq o‘lchami va brutto vaznini o‘lchang. Tashuvchidan hisoblanadigan vazn, yuk gabariti cheklovlari, terminal hamda omborgacha yetkazish xarajatlarini so‘rang."
    }
  },
  "en": {
    "label": "Transport mode",
    "pending": "Unconfirmed",
    "none": "No data",
    "road": {
      "name": "Road",
      "map": "Road routes",
      "intro": "Distances, transit times and preliminary freight estimates per truck.",
      "estimate": "Road freight estimates",
      "distance": "Road distance",
      "price": "Freight / truck",
      "customs": "Road freight customs and SKD",
      "document": "Confirm the truck border crossing, transit paperwork and border waiting charges with the carrier."
    },
    "rail": {
      "name": "Rail",
      "map": "Rail freight corridors",
      "intro": "The carrier must confirm stations, route, transit time and price for rail freight.",
      "estimate": "Rail freight estimates",
      "distance": "Rail distance",
      "price": "Freight / shipment",
      "customs": "Rail freight customs and SKD",
      "note": "Margilan terminal is the proposed origin. The Almaty and Moscow figures are market examples for a reverse route or different origin. The operator must confirm rail distance, price and delivery time from Margilan.",
      "document": "Confirm the rail consignment note and the station or terminal handling transit and import clearance.",
      "skd": "Check kit quantities and dimensions against the container or wagon capacity. Include terminal handling, transshipment and final road delivery."
    },
    "air": {
      "name": "Air",
      "map": "Air freight routes",
      "intro": "The carrier must confirm airports, route, transit time and price for air freight.",
      "estimate": "Air freight estimates",
      "distance": "Flight distance",
      "price": "Freight / shipment",
      "customs": "Air freight customs and SKD",
      "note": "Distances and times cover scheduled flight legs. Connections, customs and final delivery are excluded. Lines are schematic. Historical rates published in 2022–2023 are base rates for general cargo at the 100 kg tier.",
      "document": "Confirm the air waybill (AWB), customs clearance airports and terminal charges with the carrier.",
      "skd": "Measure package dimensions and gross weight. Ask for chargeable weight, size limits, terminal charges and delivery to the warehouse."
    }
  },
  "ko": {
    "label": "운송 방식",
    "pending": "미확정",
    "none": "자료 없음",
    "road": {
      "name": "도로",
      "map": "도로 운송 노선",
      "intro": "도로 거리, 운송 기간 및 트럭 1대당 예상 운임입니다.",
      "estimate": "도로 운송 예상 운임",
      "distance": "도로 거리",
      "price": "트럭 1대당 운임",
      "customs": "도로 운송 통관 및 SKD",
      "document": "트럭이 통과할 국경 검문소, 통과 운송 서류 및 국경 대기 비용을 운송사에 확인하세요."
    },
    "rail": {
      "name": "철도",
      "map": "철도 화물 경로",
      "intro": "출발역과 도착역, 운송 경로, 소요 기간 및 요금은 운송사 확인이 필요합니다.",
      "estimate": "철도 운송 예상 운임",
      "distance": "철도 거리",
      "price": "화물 건당 운임",
      "customs": "철도 운송 통관 및 SKD",
      "note": "마르길란 터미널을 출발 후보로 검토합니다. 알마티와 모스크바 수치는 역방향 또는 다른 출발지의 시장 참고 사례입니다. 마르길란 출발 철도 거리, 요금 및 운송 기간은 운송사 확인이 필요합니다.",
      "document": "철도 화물 운송장과 통과 운송·수입 통관을 처리하는 역 또는 터미널을 확인하세요.",
      "skd": "키트 수량과 치수를 컨테이너 또는 화차의 적재 용량과 비교하세요. 터미널 하역비, 환적비 및 창고까지의 도로 운송비를 포함하세요."
    },
    "air": {
      "name": "항공",
      "map": "항공 화물 노선",
      "intro": "출발·도착 공항, 운송 경로, 소요 기간 및 요금은 운송사 확인이 필요합니다.",
      "estimate": "항공 운송 예상 운임",
      "distance": "비행 거리",
      "price": "화물 건당 운임",
      "customs": "항공 운송 통관 및 SKD",
      "note": "거리와 시간은 예정된 비행 구간 기준입니다. 환승 대기, 통관 및 최종 배송은 별도입니다. 지도는 구간을 개략적으로 표시합니다. 2022~2023년에 공개된 과거 운임은 일반화물 100kg 구간 기본 요율입니다.",
      "document": "항공화물운송장(AWB), 수출입 통관 공항 및 터미널 비용을 운송사에 확인하세요.",
      "skd": "포장 치수와 총중량을 측정하세요. 운송사에 운임 적용 중량, 크기 제한, 터미널 비용 및 창고까지의 운송비를 확인하세요."
    }
  }
};