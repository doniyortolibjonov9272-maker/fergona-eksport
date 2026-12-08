// Ma’lumotlarni yangilash uchun tegishli qatorni o‘zgartiring.
// Tartib: shahar, mamlakat kodi, koordinata, km, kun, USD, masofa manbasi, sana va holat (ixtiyoriy).
const report = {
  updated: "2026-12-08",
  status: "Taxminiy smeta",
  origin: [40.3864, 71.7864],
  countries: {
    KG: { name: "Qirg‘iziston", vat: "12%", source: "https://invest.gov.kg/ru/invest-compass/taxes/taxation", color: "#087f72" },
    KZ: { name: "Qozog‘iston", vat: "16%", source: "https://www.gov.kz/org/kgd-abay/press/news/details/1158001?lang=ru", color: "#2765be" },
    TJ: { name: "Tojikiston", vat: "14% · 2027-yil 1-yanvardan 13%", source: "https://andoz.tj/docs/kodex/Tax-Code__17_12_2025-RT_ru.pdf#page=171", color: "#a55b14" },
    RU: { name: "Rossiya", vat: "22%", source: "https://www.nalog.gov.ru/html/sites/www.rn73.nalog.ru/2026/Metodich_usn_nds26.pdf#page=10", color: "#7545a6" }
  },
  routes: [
    ["O‘sh", "KG", [40.528, 72.798], [120], [1, 2], [400, 650], "https://rideuzb.com/ru/"],
    ["Bishkek", "KG", [42.8746, 74.5698], [600, 630], [2, 3], [650, 1000], "https://flagma.uz/ru/rasstoyanie-fergana-bishkek/"],
    ["Almati", "KZ", [43.2383, 76.9455], [840], [2, 4], [850, 1300], "https://www.avtodispetcher.ru/distance/?from=Фергана&to=Алматы"],
    ["Astana", "KZ", [51.1694, 71.4491], [1790], [3, 5], [1800, 2700], "https://flagma.kz/rasstoyanie-astana-fergana/"],
    ["Xo‘jand", "TJ", [40.2826, 69.6222], [210, 220], [1, 2], [400, 650], "https://www.rudorogi.ru/trips/fergana/dushanbe"],
    ["Dushanbe", "TJ", [38.5598, 68.787], [500, 530], [2, 3], [500, 850], "https://flagma.uz/ru/rasstoyanie-fergana-dushanbe/"],
    ["Moskva", "RU", [55.7558, 37.6173], [3700], [6, 9], [3700, 5600], "https://flagma.uz/ru/rasstoyanie-fergana-moscow/"],
    ["Qozon", "RU", [55.7961, 49.1064], [2940], [5, 8], [2950, 4400], "https://www.avtodispetcher.ru/distance/road?from=Фергана&to=Казань"]
  ]
};
