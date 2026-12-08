const byId = (id) => document.getElementById(id);
const number = new Intl.NumberFormat("en-US");
const range = (values) => values.map((value) => number.format(value).replaceAll(",", " ")).join("–");
const date = (value) => value.split("-").reverse().join(".");
const routes = report.routes.map(([city, code, coordinates, km, days, price, source, updated = report.updated, status = report.status]) =>
  ({city, code, coordinates, km, days, price, source, updated, status, country: report.countries[code]}));
const filter = byId("filter");
filter.add(new Option("Barcha mamlakatlar", ""));
for (const [code, country] of Object.entries(report.countries)) filter.add(new Option(country.name, code));
byId("stats").innerHTML = `<div><strong>${routes.length}</strong><span>yo‘nalish</span></div><div><strong>${Object.keys(report.countries).length}</strong><span>mamlakat</span></div><div><strong>${date(routes.map(route => route.updated).sort().at(-1))}</strong><span>oxirgi yangilanish</span></div>`;
byId("taxes").innerHTML = Object.values(report.countries).map(country =>
  `<div class="tax"><a href="${country.source}">${country.name}</a><strong>${country.vat}</strong></div>`).join("");

let map;
let routeLayers;
if (window.L) {
  map = L.map("map", {scrollWheelZoom: false});
  L.tileLayer("https://basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>', maxZoom: 19
  }).addTo(map);
  L.marker(report.origin, {
    icon: L.divIcon({className: "origin-pin", html: "F", iconSize: [32, 32]}),
    title: "Farg‘ona"
  }).addTo(map).bindTooltip("Farg‘ona", {direction: "right"});
  routeLayers = L.layerGroup().addTo(map);
} else {
  byId("map").textContent = "Xarita yuklanmadi. Yo‘nalish ma’lumotlarini quyidagi jadvaldan ko‘ring.";
}
let selected;
function selectRoute(route) {
  selected = route;
  for (const button of byId("rows").querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button.dataset.city === route.city));
  }
  const directions = "https://www.google.com/maps/dir/?api=1&origin=" +
    report.origin.join(",") + "&destination=" + route.coordinates.join(",") + "&travelmode=driving";
  byId("detail").innerHTML = `<p class="eyebrow">FARG‘ONADAN</p><h3>${route.city}</h3><p>${route.country.name}</p>
    <dl><div><dt>Yo‘l masofasi</dt><dd>~${range(route.km)} km</dd></div><div><dt>Yetkazish</dt><dd>${range(route.days)} kun</dd></div>
    <div><dt>Transport / fura</dt><dd>${range(route.price)} USD</dd></div><div><dt>Standart import QQS</dt><dd>${route.country.vat}</dd></div></dl>
    <p class="note">${route.status} · ${date(route.updated)}</p><div class="detail-links"><a href="${directions}" target="_blank" rel="noopener">Avtoyo‘lni ochish</a><a href="${route.source}" target="_blank" rel="noopener">Masofa manbasi</a></div>`;
  if (map) {
    routeLayers.eachLayer(layer => {
      if (layer.route && layer instanceof L.Polyline && !(layer instanceof L.CircleMarker)) {
        layer.setStyle({weight: layer.route === route ? 4 : 2, opacity: layer.route === route ? 1 : 0.55});
      }
    });
  }
}
function render() {
  const visible = routes.filter(route => !filter.value || route.code === filter.value);
  byId("rows").innerHTML = "";
  if (map) routeLayers.clearLayers();
  for (const route of visible) {
    const row = byId("rows").insertRow();
    const button = document.createElement("button");
    button.className = "city";
    button.textContent = route.city;
    button.dataset.city = route.city;
    button.addEventListener("click", () => selectRoute(route));
    const location = row.insertCell();
    const country = document.createElement("small");
    country.textContent = route.country.name;
    location.append(button, country);
    for (const text of [`~${range(route.km)} km`, `${range(route.days)} kun`, `${range(route.price)} USD`, `${route.status} · ${date(route.updated)}`]) {
      row.insertCell().textContent = text;
    }
    if (map) {
      const color = route.country.color;
      const line = L.polyline([report.origin, route.coordinates], {color, dashArray: "6 7"}).addTo(routeLayers);
      line.route = route;
      line.on("click", () => selectRoute(route));
      L.circleMarker(route.coordinates, {radius: 7, color: "#fff", weight: 2, fillColor: color, fillOpacity: 1})
        .addTo(routeLayers).bindTooltip(route.city).on("click", () => selectRoute(route));
    }
  }
  if (map) map.fitBounds([report.origin, ...visible.map(route => route.coordinates)], {padding: [35, 35], maxZoom: 8});
  selectRoute(visible.includes(selected) ? selected : visible[0]);
}
filter.addEventListener("change", render);
byId("print").addEventListener("click", () => window.print());
render();
