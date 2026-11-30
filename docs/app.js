"use strict";
const TEXT = {
  en: {
    brandSub: "Country response monitor", aggregateTag: "Aggregate data only", eyebrow: "SURVEY MONITORING",
    title: "Participation, at a glance.", subtitle: "Follow survey responses across participating countries.",
    snapshot: "Data snapshot", loading: "Loading country counts…", total: "Total responses",
    totalNote: "Across all countries in this snapshot", countries: "Countries with responses",
    countryNote: "At least one eligible response", definition: "What is counted?", definitionNote: "One record · one response",
    countryEyebrow: "COUNTRY FOCUS", countryTitle: "Your country, in view.", selectCountry: "Country of work (Q3)",
    focusSub: "Eligible survey responses", responses: "responses", directory: "Country overview",
    directorySub: "Country of work (Q3). Select a country to update the breakdowns.", countryQuestion: "Q3", search: "Search countries",
    sortLabel: "Sort countries", sortCount: "Most responses", sortName: "Country A–Z",
    tableCaption: "Eligible response counts by country", countryHeader: "Country of work", volume: "Response volume",
    empty: "No countries match your search.", barNote: "Bar lengths are relative to the largest country count.",
    privacyTitle: "Participation counts. Individual privacy.",
    privacyText: "This dashboard contains aggregate counts and percentages only. Individual records are never included.",
    breakdownEyebrow: "RESPONSE PROFILE", breakdownTitle: "Who is responding?",
    denominatorNote: "Percentages use all included responses in the selected group. Missing answers are shown separately.",
    roundingNote: "Percentages are displayed to one decimal place; rounding may affect their sum.",
    breakdownTitles: {language: "Questionnaire language", gender: "Gender", role: "Current role", facility: "Type of health facility"},
    categoryHeader: "Category", countHeader: "Count", percentHeader: "Percentage", missing: "No response",
    breakdownScope: (name, n) => name + " · " + n + " included responses",
    noResponses: "No included responses for this group.",
    legacyBreakdowns: "These breakdowns will appear when the updated aggregate snapshot is published.",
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
    countryEyebrow: "CONSULTA POR PAÍS", countryTitle: "Tu país, en detalle.", selectCountry: "País donde trabajas (P3)",
    focusSub: "Respuestas incluidas en el recuento", responses: "respuestas", directory: "Resumen por país",
    directorySub: "País donde trabajas (P3). Selecciona un país para actualizar los desgloses.", countryQuestion: "P3", search: "Buscar un país",
    sortLabel: "Ordenar países", sortCount: "Más respuestas", sortName: "País A–Z",
    tableCaption: "Número de respuestas incluidas por país", countryHeader: "País de trabajo", volume: "Volumen de respuestas",
    empty: "Ningún país coincide con tu búsqueda.", barNote: "Las barras son relativas al país con más respuestas.",
    privacyTitle: "Recuentos de participación. Privacidad individual.",
    privacyText: "Este dashboard solo contiene conteos y porcentajes agregados. No incluye registros individuales.",
    breakdownEyebrow: "PERFIL DE LAS RESPUESTAS", breakdownTitle: "¿Quién está respondiendo?",
    denominatorNote: "Los porcentajes se calculan sobre todas las respuestas incluidas del grupo seleccionado. Los valores vacíos aparecen por separado.",
    roundingNote: "Los porcentajes se muestran con un decimal; el redondeo puede afectar a su suma.",
    breakdownTitles: {language: "Idioma del cuestionario", gender: "Género", role: "Profesión o función actual", facility: "Tipo de centro sanitario"},
    categoryHeader: "Categoría", countHeader: "Conteo", percentHeader: "Porcentaje", missing: "Sin respuesta",
    breakdownScope: (name, n) => name + " · " + n + " respuestas incluidas",
    noResponses: "No hay respuestas incluidas en este grupo.",
    legacyBreakdowns: "Estos desgloses aparecerán cuando se publique el resumen agregado actualizado.",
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
const countryOverview = $("country-overview");

function exactKeys(object, keys) {
  return object && typeof object === "object" && !Array.isArray(object) &&
    Object.keys(object).length === keys.length && keys.every(key => Object.hasOwn(object, key));
}

const BREAKDOWN_KEYS = ["gender", "role", "facility", "language"];
function validateBreakdowns(breakdowns, denominator) {
  if (!exactKeys(breakdowns, BREAKDOWN_KEYS)) throw new Error("Unapproved breakdown");
  for (const key of BREAKDOWN_KEYS) {
    const table = breakdowns[key];
    if (!exactKeys(table, ["denominator", "categories"]) || table.denominator !== denominator ||
      !Array.isArray(table.categories) || !table.categories.length) throw new Error("Invalid denominator");
    const seen = new Set();
    let total = 0;
    for (const row of table.categories) {
      if (!exactKeys(row, ["category", "count", "percentage"]) || typeof row.category !== "string" ||
        !row.category || row.category.length > 200 || seen.has(row.category) ||
        !Number.isSafeInteger(row.count) || row.count < 0 ||
        (denominator === 0 ? row.percentage !== null :
          typeof row.percentage !== "number" || !Number.isFinite(row.percentage) ||
          Math.abs(row.percentage - 100 * row.count / denominator) > 1e-8)) throw new Error("Invalid category count");
      seen.add(row.category);
      total += row.count;
    }
    if (total !== denominator || !seen.has("__missing__")) throw new Error("Category totals do not match");
  }
}

function validate(data) {
  const keys = ["schema_version", "data_mode", "snapshot_date", "generated_at", "include_partial", "review_status", "total_responses", "countries_with_responses", "countries"];
  const current = data?.schema_version === 2;
  if (current) keys.push("country_question", "breakdowns");
  if (!exactKeys(data, keys) || ![1, 2].includes(data.schema_version) ||
    !["demo", "live"].includes(data.data_mode) ||
    !/^\d{4}-\d{2}-\d{2}$/.test(data.snapshot_date) || !Number.isFinite(Date.parse(data.snapshot_date)) ||
    !Number.isFinite(Date.parse(data.generated_at)) || typeof data.include_partial !== "boolean" ||
    !["reviewed", "provisional"].includes(data.review_status) || !Array.isArray(data.countries) ||
    !Number.isSafeInteger(data.total_responses) || data.total_responses < 0) throw new Error("Invalid aggregate schema");
  if (current && data.country_question !== 3) throw new Error("Country must refer to work, Q3");
  const names = new Set();
  let total = 0;
  for (const country of data.countries) {
    if (!exactKeys(country, current ? ["name", "responses", "breakdowns"] : ["name", "responses"]) ||
      typeof country.name !== "string" || !country.name.trim() || country.name.length > 120 || names.has(country.name) ||
      !Number.isSafeInteger(country.responses) || country.responses < 0) throw new Error("Invalid country count");
    names.add(country.name);
    total += country.responses;
    if (current) validateBreakdowns(country.breakdowns, country.responses);
  }
  if (total !== data.total_responses || data.countries.filter(c => c.responses > 0).length !== data.countries_with_responses) throw new Error("Inconsistent aggregate totals");
  if (current) {
    validateBreakdowns(data.breakdowns, data.total_responses);
    for (const key of BREAKDOWN_KEYS) {
      const expected = new Map(data.breakdowns[key].categories.map(row => [row.category, row.count]));
      const observed = new Map([...expected.keys()].map(category => [category, 0]));
      for (const country of data.countries) {
        const rows = country.breakdowns[key].categories;
        if (rows.length !== expected.size || rows.some(row => !expected.has(row.category))) throw new Error("Inconsistent category roster");
        for (const row of rows) observed.set(row.category, observed.get(row.category) + row.count);
      }
      if ([...expected].some(([category, count]) => observed.get(category) !== count)) throw new Error("Global breakdown does not match country counts");
    }
  }
  return data;
}

const SPANISH_CATEGORIES = {
  "Female": "Mujer", "Male": "Hombre", "Non-binary": "No binario", "Prefer not to say": "Prefiero no responder",
  "Doctor": "Médico/a", "Nurse": "Enfermero/a", "Midwife": "Matrón/a",
  "Allied health professional": "Profesional sanitario de otras disciplinas",
  "Dental professional (dentist, dental assistant, hygienist)": "Profesional dental (dentista, auxiliar o higienista)",
  "Social care/social work": "Atención o trabajo social", "Fellow/Student/intern": "Becario/a, estudiante o interno/a",
  "Management": "Dirección o gestión", "Administration (including receptionist)": "Administración (incluida recepción)",
  "Other clinical": "Otra función clínica", "Other non-clinical": "Otra función no clínica",
  "Hospital": "Hospital", "Primary care centre / GP clinic": "Atención primaria o consulta de medicina general",
  "Other clinic, medical office or health centre": "Otra clínica, consulta o centro sanitario",
  "Community centre / other community setting": "Centro u otro entorno comunitario", "Dental clinic": "Clínica dental"
};
const LANGUAGE_NAMES = {
  en: {FR: "French", EN: "English", DE: "German", ES: "Spanish", IT: "Italian", VI: "Vietnamese", MG: "Malagasy", KM: "Khmer", JA: "Japanese", "ES-PE": "Spanish (Peru)", "AR-LY": "Arabic (Libya)"},
  es: {FR: "Francés", EN: "Inglés", DE: "Alemán", ES: "Español", IT: "Italiano", VI: "Vietnamita", MG: "Malgache", KM: "Jemer", JA: "Japonés", "ES-PE": "Español (Perú)", "AR-LY": "Árabe (Libia)"}
};
function categoryLabel(key, category) {
  if (category === "__missing__") return TEXT[language].missing;
  if (key === "language") return LANGUAGE_NAMES[language][category] ? category + " · " + LANGUAGE_NAMES[language][category] : category;
  return language === "es" ? SPANISH_CATEGORIES[category] || category : category;
}
function renderBreakdowns(country) {
  const text = TEXT[language];
  const count = country ? country.responses : summary.total_responses;
  const name = country ? country.name : text.all;
  $("breakdown-scope").textContent = text.breakdownScope(name, number(count));
  const breakdowns = country ? country.breakdowns : summary.breakdowns;
  const fragment = document.createDocumentFragment();
  if (countryOverview) fragment.append(countryOverview);
  if (!breakdowns) {
    const message = document.createElement("p");
    message.className = "breakdown-message";
    message.textContent = text.legacyBreakdowns;
    fragment.append(message);
  } else {
    for (const key of BREAKDOWN_KEYS) {
      const data = breakdowns[key];
      const card = document.createElement("article");
      card.className = "breakdown-card";
      const heading = document.createElement("div");
      heading.className = "breakdown-card-heading";
      const title = document.createElement("h3");
      title.textContent = text.breakdownTitles[key];
      const question = document.createElement("span");
      question.className = "question-tag";
      question.textContent = key === "language" ? "BN" : (language === "en" ? "Q" : "P") + ({gender: 2, role: 5, facility: 6}[key]);
      heading.append(title, question);
      const table = document.createElement("table");
      table.className = "breakdown-table";
      const caption = document.createElement("caption");
      caption.className = "sr-only";
      caption.textContent = text.breakdownTitles[key] + " · " + name + " · N = " + number(data.denominator);
      const head = document.createElement("thead");
      const headerRow = document.createElement("tr");
      for (const [index, label] of [text.categoryHeader, text.countHeader, "%"].entries()) {
        const cell = document.createElement("th");
        cell.scope = "col";
        cell.textContent = label;
        if (index) cell.className = "number";
        if (index === 2) cell.setAttribute("aria-label", text.percentHeader);
        headerRow.append(cell);
      }
      head.append(headerRow);
      const body = document.createElement("tbody");
      for (const row of data.categories) {
        const tr = document.createElement("tr");
        const label = document.createElement("th");
        label.scope = "row";
        label.textContent = categoryLabel(key, row.category);
        if (row.category === "__missing__") tr.className = "missing-category";
        const n = document.createElement("td");
        n.className = "number";
        n.textContent = number(row.count);
        const percentage = document.createElement("td");
        percentage.className = "number percentage";
        percentage.textContent = row.percentage === null ? "—" : new Intl.NumberFormat(language, {minimumFractionDigits: 1, maximumFractionDigits: 1}).format(row.percentage) + "%";
        percentage.title = number(row.count) + " / " + number(data.denominator);
        tr.append(label, n, percentage);
        body.append(tr);
      }
      table.append(caption, head, body);
      card.append(heading, table);
      if (!data.denominator) {
        const empty = document.createElement("p");
        empty.className = "breakdown-message";
        empty.textContent = text.noResponses;
        card.append(empty);
      }
      fragment.append(card);
    }
  }
  $("breakdown-grid").replaceChildren(fragment);
}

function renderFocus() {
  const country = summary.countries.find(c => c.name === selected);
  $("focus-name").textContent = country ? country.name : TEXT[language].all;
  $("focus-count").textContent = number(country ? country.responses : summary.total_responses);
  $("country").value = selected;
  renderBreakdowns(country);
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
      response = await fetch("summary.json?schema=2", {cache: "no-store"});
      if (!response.ok && response.status !== 404) throw new Error("Snapshot unavailable");
    }
    if (!response || response.status === 404) {
      response = await fetch("demo.json?schema=2", {cache: "no-store"});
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
