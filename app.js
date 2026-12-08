const byId = (id) => document.getElementById(id);
const number = new Intl.NumberFormat("en-US");
const range = (values) => values.map((value) => number.format(value).replaceAll(",", " ")).join("–");
const date = (value) => value.split("-").reverse().join(".");
const routes = report.routes.map(([city, code, coordinates, km, days, price, source, updated = report.updated, status = report.status]) =>
  ({city, code, coordinates, km, days, price, source, updated, status, country: report.countries[code]}));
const filter = byId("filter");
const language = byId("language");
const transport = byId("transport");
let mode = "road";
let locale = "uz";
try {
  const saved = localStorage.getItem("export-report-language");
  if (Object.hasOwn(translations, saved)) locale = saved;
  const savedMode = localStorage.getItem("export-report-transport");
  if (["road", "rail", "air"].includes(savedMode)) mode = savedMode;
} catch {
  // Language switching also works when browser storage is unavailable.
}
const t = (key) => translations[locale][key];
const place = (key, fallback = key) => placeNames[locale]?.[key] ?? fallback;
const vat = (value) => vatTranslations[locale]?.[value] ?? value;
const statusLabel = (status) => ({
  "Taxminiy smeta": t("estimateStatus"), "Tashuvchi taklifi": t("quoteStatus")
})[status] ?? status;
const modeCopy = () => transportCopy[locale][mode];
const pending = () => transportCopy[locale].pending;
const daysLabel = (days) => range(days) + (locale === "ko" ? "" : " ") + t("days");

const cargo = (key) => cargoLabels[locale][key];
const tas = [41.258, 69.281];
const feg = [40.359, 71.745];
const airports = {OSS:[40.609,72.793], BSZ:[43.061,74.478], ALA:[43.352,77.040], NQZ:[51.022,71.467],
  LBD:[40.215,69.694], DYU:[38.543,68.825], VKO:[55.591,37.261], KZN:[55.606,49.278]};
function factsFor(route) {
  const point = route.coordinates;
  if (mode === "road") return {
    distance: `~${range(route.km)} km`, duration: daysLabel(route.days), price: `${range(route.price)} USD`,
    status: `${statusLabel(route.status)} · ${date(route.updated)}`, path: [report.origin, point], sources: [[t("source"), route.source]]
  };
  if (mode === "air") {
    const [airport, km, minutes, rate, via] = cargoResearch.air[route.city];
    if (!km) return {point: airports[airport], distance: "—", duration: "—", price: "—", status: cargo(6), description: `LBD · ${cargo(6)}`,
      sources: [[cargo(2), "https://toureast.uz/en/blog/flights-to-uzbekistan-from-cis-and-caucasus"]]};
    const legs = via ? ["FEG-TAS", `TAS-${airport}`] : [`FEG-${airport}`];
    const sources = legs.map(leg => [leg, `https://www.flightsfrom.com/${leg}`]);
    if (airport === "OSS") sources.push(["Centrum Air", "https://centrum-air.com/ru/news/centrum-air-zapuskaet-reysy-tashkent-osh"]);
    if (rate) sources.push([cargo(3), via
      ? "https://corp.uzairways.com/sites/default/files/2023-10/Eng_obichniy.pdf#page=1"
      : "https://corp.uzairways.com/sites/default/files/2022-10/Тарифы%20для%20сайта_из%20периферийных_Рус_22%20(3).pdf#page=1"]);
    const hours = Math.floor(minutes / 60);
    const remainder = minutes % 60;
    const duration = `${hours} ${cargo(7)}${remainder ? ` ${remainder} ${cargo(8)}` : ""}`;
    return {distance: `~${range([km])} km`, duration,
      price: rate ? `€${new Intl.NumberFormat(locale, {minimumFractionDigits: 2}).format(rate)}/kg · ${via ? "TAS" : "FEG"}` : "—",
      status: rate ? `${cargo(2)} · ${cargo(3)}` : cargo(2),
      description: `${cargo(via ? 9 : 10)} · ${via ? "FEG → TAS" : "FEG"} → ${airport}`,
      point: airports[airport], path: via ? [feg, tas, airports[airport]] : [feg, airports[airport]], sources};
  }
  const row = cargoResearch.rail[route.city];
  const [, , , source, days, rate, marketSource] = row;
  const example = route.city === "Almati";
  const label = days ? `${cargo(4)} · ${cargo(example ? 11 : 12)}` : cargo(6);
  const amount = rate ? `USD ${range([rate])}` : "";
  const price = rate ? `${locale === "en" ? `from ${amount}` : `${amount}${cargo(15)}`} / ${cargo(example ? 13 : 14)}` : "—";
  const sources = [[cargo(5), source]];
  if (marketSource) sources.push([cargo(4), marketSource]);
  return {distance: "—", duration: days ? daysLabel(days) : "—", price, status: label,
    description: row[["uz","en","ko"].indexOf(locale)], sources};
}

const dispatchDate = byId("dispatch-date");
const delayText = (key) => delayLabels[locale][key];
try {
  const stored = localStorage.getItem("export-report-dispatch-date");
  if (stored && /^\d{4}-\d{2}-\d{2}$/.test(stored)) dispatchDate.value = stored;
} catch {
  // The date input also works when browser storage is unavailable.
}
const uzbekMonths = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"];
function shortReportDate(value) {
  if (locale === "uz") return `${value.getUTCDate()} ${uzbekMonths[value.getUTCMonth()]} ${value.getUTCFullYear()}`;
  return new Intl.DateTimeFormat(locale, {
    day: "numeric", month: "short", year: "numeric", timeZone: "UTC"
  }).format(value);
}
function priceStatus(status) {
  if (status === "Taxminiy smeta") return delayText("estimatePrice");
  if (status === "Tashuvchi taklifi") return delayText("carrierPrice");
  return status;
}
function arrivalWindow(days) {
  if (!dispatchDate.value) return delayText("empty");
  const formatter = new Intl.DateTimeFormat(locale === "uz" ? "uz-UZ" : locale, {
    day: "numeric", month: "short", year: "numeric", timeZone: "UTC"
  });
  const start = new Date(dispatchDate.value + "T00:00:00Z");
  const arrivals = days.map(offset => new Date(start.getTime() + offset * 86400000));
  const [first, last] = arrivals;
  if (first.getTime() === last.getTime()) return shortReportDate(first);
  if (locale !== "uz") return formatter.formatRange(first, last);
  if (first.getUTCMonth() === last.getUTCMonth() && first.getUTCFullYear() === last.getUTCFullYear()) {
    return `${first.getUTCDate()}–${shortReportDate(last)}`;
  }
  return `${shortReportDate(first)} – ${shortReportDate(last)}`;
}
function delayFor(route) {
  const [regular, winter, reasons, source] = delayScenarios[route.city];
  const month = Number(dispatchDate.value.slice(5, 7));
  const allowance = month >= 11 || (month >= 1 && month <= 3) ? winter : regular;
  return {planned: arrivalWindow(route.days), delayed: arrivalWindow(route.days.map((value, index) => value + allowance[index])),
    allowance: daysLabel(allowance), reason: reasons[["uz", "en", "ko"].indexOf(locale)], source};
}
function renderDelayCard(route) {
  if (mode !== "road") return;
  const delay = delayFor(route);
  byId("delay-details").innerHTML = `<strong>${place(route.city)}</strong><p>${delay.reason}</p>
    <p class="note">${delayText("baseline")} · ${delay.planned}<br>${delayText("window")} · ${delay.delayed}</p>
    <a href="${delay.source}" target="_blank" rel="noopener">${delayText("source")}</a>`;
}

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
  renderDelayCard(route);
  for (const button of byId("rows").querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button.dataset.city === route.city));
  }
  const facts = factsFor(route);
  const travelLabel = mode === "air" ? cargo(0) : t("delivery");
  const priceLabel = mode === "air" ? cargo(1) : modeCopy().price;
  const directions = "https://www.google.com/maps/dir/?api=1&origin=" +
    report.origin.join(",") + "&destination=" + route.coordinates.join(",") + "&travelmode=driving";
  const sources = mode === "road" ? [[t("openRoad"), directions], ...facts.sources] : facts.sources;
  const links = sources.map(([label, href]) => `<a href="${href}" target="_blank" rel="noopener">${label}</a>`).join("");
  byId("detail").innerHTML = `<p class="eyebrow">${modeCopy().name}</p><h3>${place(route.city)}</h3><p>${place(route.code, route.country.name)}</p>
    ${facts.description ? `<p class="note">${facts.description}</p>` : ""}
    <dl><div><dt>${modeCopy().distance}</dt><dd>${facts.distance}</dd></div><div><dt>${travelLabel}</dt><dd>${facts.duration}</dd></div>
    <div><dt>${priceLabel}</dt><dd>${facts.price}</dd></div><div><dt>${t("standardVat")}</dt><dd>${vat(route.country.vat)}</dd></div></dl>
    <p class="note">${facts.status}</p><div class="detail-links">${links}</div>`;
  if (map) {
    routeLabel?.remove();
    routeLayers.eachLayer(layer => {
      if (!layer.route) return;
      const active = layer.route === route;
      layer.setStyle({weight: active ? 4 : 2, opacity: active ? 1 : 0.55});
      if (facts.path) layer.getElement()?.classList.toggle("active-route", active);
      if (!active) return;

      layer.bringToFront();
      const label = document.createElement("div");
      const city = document.createElement("strong");
      city.textContent = place(route.city);
      const estimate = document.createElement("span");
      estimate.textContent = facts.path ? `${facts.distance} · ${facts.duration}` : facts.status;
      label.append(city, estimate);
      routeLabel = L.tooltip({
        permanent: true,
        direction: "top",
        offset: [0, -8],
        className: "route-map-label"
      }).setLatLng(facts.path ? layer.getCenter() : facts.point ?? route.coordinates).setContent(label).addTo(map);
    });
  }
}
function render({ fit = true } = {}) {
  const visible = routes.filter(route => !filter.value || route.code === filter.value);
  byId("rows").innerHTML = "";
  if (map) {
    routeLayers.clearLayers();
    originMarker.setLatLng(mode === "air" ? feg : mode === "rail" ? [40.454, 71.721] : report.origin);
    if (mode === "air" && visible.some(route => cargoResearch.air[route.city][4])) {
      L.circleMarker(tas, {radius: 5, color: "#173d3a", fillOpacity: 1}).bindTooltip("TAS").addTo(routeLayers);
    }
  }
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
    const facts = factsFor(route);
    if (facts.description) {
      const via = document.createElement("small");
      via.textContent = facts.description;
      location.append(via);
    }
    for (const text of [facts.distance, facts.duration, facts.price]) row.insertCell().textContent = text;
    if (mode === "road") {
      const delay = delayFor(route);
      const cell = row.insertCell();
      cell.className = "delay-date";
      cell.textContent = delay.delayed;
      if (dispatchDate.value) {
        const extra = document.createElement("small");
        extra.textContent = `+${delay.allowance} · ${delayText("buffer")}`;
        cell.append(extra);
      }
    }
    const statusCell = row.insertCell();
    statusCell.textContent = mode === "road" ? priceStatus(route.status) : facts.status;
    if (mode === "road") {
      const updated = document.createElement("small");
      updated.textContent = shortReportDate(new Date(route.updated + "T00:00:00Z"));
      statusCell.append(updated);
    }
    if (map) {
      const color = route.country.color;
      if (facts.path) {
        const line = L.polyline(facts.path, {color, dashArray: "6 7"}).addTo(routeLayers);
        line.route = route;
        line.on("click", () => selectRoute(route));
      }
      const marker = L.circleMarker(facts.point ?? route.coordinates, {radius: 7, color: "#fff", weight: 2, fillColor: color, fillOpacity: 1})
        .addTo(routeLayers).bindTooltip(place(route.city)).on("click", () => selectRoute(route));
      if (!facts.path) marker.route = route;
    }
  }
  if (map && fit) map.fitBounds([report.origin, ...visible.flatMap(route => {
    const facts = factsFor(route);
    return facts.path ?? [facts.point ?? route.coordinates];
  })], {padding: [35, 35], maxZoom: 8});
  selectRoute(visible.includes(selected) ? selected : visible[0]);
}
filter.addEventListener("change", () => render());
byId("print").addEventListener("click", () => window.print());
function applyLanguage(fit = false) {
  document.documentElement.lang = locale;
  document.title = t("pageTitle");
  document.querySelector('meta[name="description"]').content = modeCopy().intro;
  applyTransportCopy();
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

  const updated = mode === "road" ? date(routes.map(route => route.updated).sort().at(-1)) : date("2026-12-08");
  byId("stats").innerHTML = `
    <div><strong>${routes.length}</strong><span>${t("routesCount")}</span></div>
    <div><strong>${Object.keys(report.countries).length}</strong><span>${t("countriesCount")}</span></div>
    <div><strong>${updated}</strong><span>${t("updated")}</span></div>`;
  byId("taxes").innerHTML = Object.entries(report.countries).map(([code, country]) =>
    `<div class="tax"><a href="${country.source}">${place(code, country.name)}</a><strong>${vat(country.vat)}</strong></div>`).join("");

  if (originMarker) {
    const departure = mode === "rail" ? cargo(16) : mode === "air" ? `${t("origin")} (FEG)` : t("origin");
    originMarker.setTooltipContent(departure);
    originMarker.options.title = departure;
    const markerIcon = originMarker.getElement();
    if (markerIcon) markerIcon.title = departure;
  } else {
    byId("map").textContent = t("mapError");
  }
  render({ fit });
}

function applyDelayCopy() {
  const road = mode === "road";
  for (const id of ["delay-controls", "delay-column", "delay-method", "delay-card"]) byId(id).hidden = !road;
  byId("customs-layout").classList.toggle("with-delays", road);
  byId("dispatch-label").textContent = delayText("dispatch");
  byId("delay-column").textContent = delayText("column");
  byId("status-column").textContent = delayText(road ? "priceStatus" : "dataStatus");
  byId("delay-method").textContent = delayText("method");
  byId("delay-title").textContent = delayText("title");
  byId("delay-common").textContent = delayText("common");
}

dispatchDate.addEventListener("change", () => {
  try {
    localStorage.setItem("export-report-dispatch-date", dispatchDate.value);
  } catch {
    // Recalculate the dates even if browser storage is unavailable.
  }
  render({ fit: false });
});

function applyTransportCopy() {
  applyDelayCopy();
  const labels = transportCopy[locale];
  const copy = modeCopy();
  transport.replaceChildren(...["road", "rail", "air"].map(value => new Option(labels[value].name, value)));
  transport.value = mode;
  transport.setAttribute("aria-label", labels.label);
  for (const key of ["category", "intro", "map", "estimate", "distance", "price", "customs", "documents", "note", "skd"]) {
    const property = {category: "name", documents: "document"}[key] ?? key;
    byId(`transport-${key}`).textContent = copy[property] ?? "";
  }
  byId("transport-delivery").textContent = mode === "air" ? cargo(0) : t("delivery");
  if (mode === "air") byId("transport-price").textContent = cargo(1);
  const contacts = byId("cargo-contact");
  contacts.hidden = mode === "road";
  if (mode === "air") contacts.innerHTML = `<a href="https://corp.uzairways.com/en/cargo-sales-agents-contacts-republic-uzbekistan">${cargo(17)} · +998 90 272 26 51</a>`;
  if (mode === "rail") contacts.innerHTML = `<a href="https://mintrans.uz/assets/docs/TLMreyestriru.pdf#page=3">${cargo(16)}</a> · <a href="https://gov.uz/ru/miit/pages/transport">${cargo(18)} · +998 78 148 37 78</a>`;
  byId("road-note").hidden = mode !== "road";
  byId("road-skd").hidden = mode !== "road";
  byId("transport-note").hidden = mode === "road";
  byId("transport-skd").hidden = mode === "road";
}

transport.addEventListener("change", () => {
  mode = transport.value;
  try {
    localStorage.setItem("export-report-transport", mode);
  } catch {
    // The selected mode still works when storage is unavailable.
  }
  applyLanguage();
});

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