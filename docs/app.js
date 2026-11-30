"use strict";
const TEXT = {
  en: {
    brandSub: "Country response monitor", aggregateTag: "Aggregate data only", eyebrow: "SURVEY MONITORING",
    title: "Participation, at a glance.", subtitle: "Follow survey responses across participating countries.",
    snapshot: "Data snapshot", loading: "Loading country counts…", total: "Total responses",
    totalNote: "Across all countries in this snapshot", countries: "Countries with responses",
    countryNote: "At least one eligible response", definition: "What is counted?", definitionNote: "One record · one response",
    countryEyebrow: "COUNTRY FOCUS", countryTitle: "Your country, in view.", selectCountry: "Select a country",
    focusSub: "Eligible survey responses", responses: "responses", directory: "Country overview",
    directorySub: "Select any country to see its response count above.", search: "Search countries",
    sortLabel: "Sort countries", sortCount: "Most responses", sortName: "Country A–Z",
    tableCaption: "Eligible response counts by country", countryHeader: "Country", volume: "Response volume",
    empty: "No countries match your search.", barNote: "Bar lengths are relative to the largest country count.",
    privacyTitle: "Participation counts. Individual privacy.",
    privacyText: "This dashboard contains country-level totals only. Individual records and survey answers are never included.",
    footer: "Country focal point dashboard", source: "About this dashboard", all: "All countries",
    partial: "Consenting participants with a country recorded. Includes partial responses; excludes configured test records.",
    complete: "Consenting participants with a country recorded and marked Complete in REDCap. Excludes configured test records.",
    demo: "DEMONSTRATION · All figures are fictional. This view does not contain study results.",
    provisional: "PROVISIONAL · Counts have not yet been reviewed for test responses. Do not use for reporting.",
    manual: "Manual snapshot · not a live feed", shown: (n, total) => `${n} of ${total} countries`,
    failed: "The dashboard could not load its aggregate counts. Please refresh or contact the study coordinator.",
  },
  es: {
    brandSub: "Seguimiento de respuestas por país", aggregateTag: "Solo datos agregados", eyebrow: "SEGUIMIENTO DE LA ENCUESTA",
    title: "La participación, de un vistazo.", subtitle: "Consulta las respuestas de los países participantes.",
    snapshot: "Datos a fecha de", loading: "Cargando recuentos por país…", total: "Total de respuestas",
    totalNote: "En todos los países de esta actualización", countries: "Países con respuestas",
    countryNote: "Al menos una respuesta incluida", definition: "¿Qué se cuenta?", definitionNote: "Un registro · una respuesta",
    countryEyebrow: "CONSULTA POR PAÍS", countryTitle: "Tu país, en detalle.", selectCountry: "Selecciona un país",
    focusSub: "Respuestas incluidas en el recuento", responses: "respuestas", directory: "Resumen por país",
    directorySub: "Selecciona un país para ver su recuento arriba.", search: "Buscar un país",
    sortLabel: "Ordenar países", sortCount: "Más respuestas", sortName: "País A–Z",
    tableCaption: "Número de respuestas incluidas por país", countryHeader: "País", volume: "Volumen de respuestas",
    empty: "Ningún país coincide con tu búsqueda.", barNote: "Las barras son relativas al país con más respuestas.",
    privacyTitle: "Recuentos de participación. Privacidad individual.",
    privacyText: "Este dashboard solo contiene totales por país. No incluye registros individuales ni respuestas a la encuesta.",
    footer: "Dashboard para puntos focales de países", source: "Sobre este dashboard", all: "Todos los países",
    partial: "Participantes con consentimiento y país indicado. Incluye respuestas parciales; excluye los registros de prueba configurados.",
    complete: "Participantes con consentimiento, país indicado y estado Complete en REDCap. Excluye los registros de prueba configurados.",
    demo: "DEMOSTRACIÓN · Todas las cifras son ficticias. Esta vista no contiene resultados del estudio.",
    provisional: "PROVISIONAL · Falta revisar los registros de prueba. No utilizar estos recuentos para informes.",
    manual: "Actualización manual · sin conexión en directo", shown: (n, total) => `${n} de ${total} países`,
    failed: "No se han podido cargar los recuentos. Recarga la página o contacta con la coordinación del estudio.",
  }
};
const $ = id => document.getElementById(id);
const params = new URLSearchParams(location.search);
let language = params.get("lang") === "es" ? "es" : "en";
let summary;
let selected = "";
let failed = false;
const number = n => new Intl.NumberFormat(language).format(n);

function validate(data) {
  const keys = ["schema_version", "data_mode", "snapshot_date", "generated_at", "include_partial", "review_status", "total_responses", "countries_with_responses", "countries"];
  if (!data || Object.keys(data).length !== keys.length || keys.some(k => !(k in data)) ||
    data.schema_version !== 1 || !["demo", "live"].includes(data.data_mode) ||
    !/^\d{4}-\d{2}-\d{2}$/.test(data.snapshot_date) || !Number.isFinite(Date.parse(data.snapshot_date)) ||
    !Number.isFinite(Date.parse(data.generated_at)) || typeof data.include_partial !== "boolean" ||
    !["reviewed", "provisional"].includes(data.review_status) || !Array.isArray(data.countries)) throw new Error("Invalid aggregate schema");
  const names = new Set();
  let total = 0;
  for (const country of data.countries) {
    if (!country || Object.keys(country).length !== 2 || typeof country.name !== "string" ||
      !country.name.trim() || country.name.length > 120 || names.has(country.name) ||
      !Number.isSafeInteger(country.responses) || country.responses < 0) throw new Error("Invalid country count");
    names.add(country.name);
    total += country.responses;
  }
  if (total !== data.total_responses || data.countries.filter(c => c.responses > 0).length !== data.countries_with_responses) throw new Error("Inconsistent aggregate totals");
  return data;
}

function renderFocus() {
  const country = summary.countries.find(c => c.name === selected);
  $("focus-name").textContent = country ? country.name : TEXT[language].all;
  $("focus-count").textContent = number(country ? country.responses : summary.total_responses);
  $("country").value = selected;
}

function renderRows() {
  const query = $("search").value.trim().toLocaleLowerCase(language);
  const countries = summary.countries.filter(c => c.name.toLocaleLowerCase(language).includes(query));
  countries.sort($("sort").value === "name"
    ? (a, b) => a.name.localeCompare(b.name, language)
    : (a, b) => b.responses - a.responses || a.name.localeCompare(b.name, language));
  const maximum = Math.max(0, ...summary.countries.map(c => c.responses));
  const fragment = document.createDocumentFragment();
  for (const country of countries) {
    const row = document.createElement("tr");
    row.classList.toggle("selected", country.name === selected);
    const nameCell = document.createElement("td");
    const button = document.createElement("button");
    button.className = "country-button";
    button.type = "button";
    button.textContent = country.name;
    button.setAttribute("aria-pressed", String(country.name === selected));
    button.addEventListener("click", () => {
      selected = country.name;
      renderFocus();
      renderRows();
      // Move focus to the persistent selector instead of leaving it on a removed row.
      $("country").focus({preventScroll: true});
    });
    nameCell.append(button);
    const bars = document.createElement("td");
    bars.className = "bars";
    bars.setAttribute("aria-hidden", "true");
    const track = document.createElement("div");
    track.className = "bar-track";
    const bar = document.createElement("div");
    bar.className = "bar-fill";
    bar.style.width = `${maximum ? country.responses / maximum * 100 : 0}%`;
    track.append(bar);
    bars.append(track);
    const count = document.createElement("td");
    count.className = "number";
    count.textContent = number(country.responses);
    row.append(nameCell, bars, count);
    fragment.append(row);
  }
  $("country-rows").replaceChildren(fragment);
  $("empty").hidden = countries.length > 0;
  $("shown").textContent = TEXT[language].shown(countries.length, summary.countries.length);
}

function render() {
  const text = TEXT[language];
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach(el => {el.textContent = text[el.dataset.i18n];});
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {el.placeholder = text[el.dataset.i18nPlaceholder];});
  $("language").textContent = language === "en" ? "ES" : "EN";
  $("language").setAttribute("aria-label", language === "en" ? "Cambiar a español" : "Switch to English");
  if (failed) $("error").textContent = text.failed;
  if (!summary) return;
  $("total").textContent = number(summary.total_responses);
  $("countries").textContent = number(summary.countries_with_responses);
  $("snapshot-date").textContent = new Intl.DateTimeFormat(language, {day: "numeric", month: "short", year: "numeric", timeZone: "UTC"}).format(new Date(`${summary.snapshot_date}T12:00:00Z`));
  $("freshness").textContent = text.manual;
  $("counting-rule").textContent = summary.include_partial ? text.partial : text.complete;
  const notice = summary.data_mode === "demo" ? text.demo : summary.review_status === "provisional" ? text.provisional : "";
  $("notice").hidden = !notice;
  $("notice").textContent = notice;
  const options = [new Option(text.all, ""), ...[...summary.countries].sort((a, b) => a.name.localeCompare(b.name, language)).map(c => new Option(c.name, c.name))];
  $("country").replaceChildren(...options);
  renderFocus();
  renderRows();
}

$("language").addEventListener("click", () => {language = language === "en" ? "es" : "en"; render();});
$("country").addEventListener("change", () => {selected = $("country").value; renderFocus(); renderRows();});
$("search").addEventListener("input", () => {if (summary) renderRows();});
$("sort").addEventListener("change", () => {if (summary) renderRows();});
$("focus-count").setAttribute("aria-live", "polite");

async function load() {
  try {
    let response;
    if (params.get("demo") !== "1") {
      response = await fetch("summary.json", {cache: "no-store"});
      if (!response.ok && response.status !== 404) throw new Error("Snapshot unavailable");
    }
    if (!response || response.status === 404) {
      response = await fetch("demo.json", {cache: "no-store"});
      if (!response.ok) throw new Error("Demo unavailable");
      summary = validate(await response.json());
      if (summary.data_mode !== "demo") throw new Error("Demo must be synthetic");
    } else {
      summary = validate(await response.json());
    }
    selected = summary.countries.some(c => c.name === params.get("country")) ? params.get("country") : "";
    render();
    $("dashboard").hidden = false;
  } catch (error) {
    failed = true;
    $("error").textContent = TEXT[language].failed;
    $("error").hidden = false;
  } finally {$("loading").hidden = true;}
}
render();
load();
