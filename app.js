const byId = (id) => document.getElementById(id);
const number = new Intl.NumberFormat("en-US");
const range = (values) => values.map((value) => number.format(value).replaceAll(",", " ")).join("–");
const date = (value) => value.split("-").reverse().join(".");
const routes = report.routes.map(([city, code, coordinates, km, days, price, source, updated = report.updated, status = report.status]) =>
  ({city, code, coordinates, km, days, price, source, updated, status, country: report.countries[code]}));
const filter = byId("filter");
const language = byId("language");
let locale = "uz";
try {
  const saved = localStorage.getItem("export-report-language");
  if (Object.hasOwn(translations, saved)) locale = saved;
} catch {
  // Language switching also works when browser storage is unavailable.
}
const t = (key) => translations[locale][key];
const place = (key, fallback = key) => placeNames[locale]?.[key] ?? fallback;
const vat = (value) => vatTranslations[locale]?.[value] ?? value;
const statusLabel = (status) => ({
  "Taxminiy smeta": t("estimateStatus"), "Tashuvchi taklifi": t("quoteStatus")
})[status] ?? status;
const daysLabel = (days) => range(days) + (locale === "ko" ? "" : " ") + t("days");

let map;
let routeLayers;
let originMarker;
let routeLabel;
if (window.L) {
  map = L.map("map", {scrollWheelZoom: false});
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>', maxZoom: 19
  }).addTo(map);
  originMarker = L.marker(report.origin, {
    icon: L.divIcon({className: "origin-pin", html: "F", iconSize: [32, 32]}),
    title: t("origin")
  }).addTo(map).bindTooltip(t("origin"), {direction: "right"});
  routeLayers = L.layerGroup().addTo(map);
}
let selected;
function selectRoute(route) {
  selected = route;
  for (const button of byId("rows").querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button.dataset.city === route.city));
  }
  const directions = "https://www.google.com/maps/dir/?api=1&origin=" +
    report.origin.join(",") + "&destination=" + route.coordinates.join(",") + "&travelmode=driving";
  byId("detail").innerHTML = `<p class="eyebrow">${t("from")}</p><h3>${place(route.city)}</h3><p>${place(route.code, route.country.name)}</p>
    <dl><div><dt>${t("distance")}</dt><dd>~${range(route.km)} km</dd></div><div><dt>${t("delivery")}</dt><dd>${daysLabel(route.days)}</dd></div>
    <div><dt>${t("price")}</dt><dd>${range(route.price)} USD</dd></div><div><dt>${t("standardVat")}</dt><dd>${vat(route.country.vat)}</dd></div></dl>
    <p class="note">${statusLabel(route.status)} · ${date(route.updated)}</p><div class="detail-links"><a href="${directions}" target="_blank" rel="noopener">${t("openRoad")}</a><a href="${route.source}" target="_blank" rel="noopener">${t("source")}</a></div>`;
  if (map) {
    routeLabel?.remove();
    routeLayers.eachLayer(layer => {
      if (!layer.route) return;
      const active = layer.route === route;
      layer.setStyle({weight: active ? 4 : 2, opacity: active ? 1 : 0.55});
      layer.getElement()?.classList.toggle("active-route", active);
      if (!active) return;

      layer.bringToFront();
      const label = document.createElement("div");
      const city = document.createElement("strong");
      city.textContent = place(route.city);
      const estimate = document.createElement("span");
      estimate.textContent = `~${range(route.km)} km · ${daysLabel(route.days)}`;
      label.append(city, estimate);
      routeLabel = L.tooltip({
        permanent: true,
        direction: "top",
        offset: [0, -8],
        className: "route-map-label"
      }).setLatLng(layer.getCenter()).setContent(label).addTo(map);
    });
  }
}
function render({ fit = true } = {}) {
  const visible = routes.filter(route => !filter.value || route.code === filter.value);
  byId("rows").innerHTML = "";
  if (map) routeLayers.clearLayers();
  for (const route of visible) {
    const row = byId("rows").insertRow();
    const button = document.createElement("button");
    button.className = "city";
    button.textContent = place(route.city);
    button.dataset.city = route.city;
    button.addEventListener("click", () => selectRoute(route));
    const location = row.insertCell();
    const country = document.createElement("small");
    country.textContent = place(route.code, route.country.name);
    location.append(button, country);
    for (const text of [`~${range(route.km)} km`, `${daysLabel(route.days)}`, `${range(route.price)} USD`, `${statusLabel(route.status)} · ${date(route.updated)}`]) {
      row.insertCell().textContent = text;
    }
    if (map) {
      const color = route.country.color;
      const line = L.polyline([report.origin, route.coordinates], {color, dashArray: "6 7"}).addTo(routeLayers);
      line.route = route;
      line.on("click", () => selectRoute(route));
      L.circleMarker(route.coordinates, {radius: 7, color: "#fff", weight: 2, fillColor: color, fillOpacity: 1})
        .addTo(routeLayers).bindTooltip(place(route.city)).on("click", () => selectRoute(route));
    }
  }
  if (map && fit) map.fitBounds([report.origin, ...visible.map(route => route.coordinates)], {padding: [35, 35], maxZoom: 8});
  selectRoute(visible.includes(selected) ? selected : visible[0]);
}
filter.addEventListener("change", () => render());
byId("print").addEventListener("click", () => window.print());
function applyLanguage(fit = false) {
  document.documentElement.lang = locale;
  document.title = t("pageTitle");
  document.querySelector('meta[name="description"]').content = t("intro");
  language.value = locale;
  language.setAttribute("aria-label", t("language"));
  byId("map").setAttribute("aria-label", t("mapLabel"));

  for (const element of document.querySelectorAll("[data-i18n]")) {
    const key = element.dataset.i18n;
    if (key === "title") element.innerHTML = t(key);
    else element.textContent = t(key);
  }

  const countryFilter = filter.value;
  filter.replaceChildren(new Option(t("all"), ""));
  for (const [code, country] of Object.entries(report.countries)) {
    filter.add(new Option(place(code, country.name), code));
  }
  filter.value = countryFilter;

  const updated = date(routes.map(route => route.updated).sort().at(-1));
  byId("stats").innerHTML = `
    <div><strong>${routes.length}</strong><span>${t("routesCount")}</span></div>
    <div><strong>${Object.keys(report.countries).length}</strong><span>${t("countriesCount")}</span></div>
    <div><strong>${updated}</strong><span>${t("updated")}</span></div>`;
  byId("taxes").innerHTML = Object.entries(report.countries).map(([code, country]) =>
    `<div class="tax"><a href="${country.source}">${place(code, country.name)}</a><strong>${vat(country.vat)}</strong></div>`).join("");

  if (originMarker) {
    originMarker.setTooltipContent(t("origin"));
    originMarker.options.title = t("origin");
    const markerIcon = originMarker.getElement();
    if (markerIcon) markerIcon.title = t("origin");
  } else {
    byId("map").textContent = t("mapError");
  }
  render({ fit });
}

language.addEventListener("change", () => {
  locale = language.value;
  try {
    localStorage.setItem("export-report-language", locale);
  } catch {
    // Keep the language for this page when storage is unavailable.
  }
  applyLanguage();
});
applyLanguage(true);
