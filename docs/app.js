"use strict";
const TEXT = {
  "en": {
    "brandSub": "Country response monitor",
    "aggregateTag": "Aggregate data only",
    "eyebrow": "SURVEY MONITORING",
    "title": "Participation, at a glance.",
    "subtitle": "Follow survey responses across participating countries.",
    "snapshot": "Data snapshot",
    "loading": "Loading country counts…",
    "total": "Total responses",
    "totalNote": "Across all countries in this snapshot",
    "countries": "Countries with responses",
    "countryNote": "At least one eligible response",
    "definition": "What is counted?",
    "definitionNote": "One record · one response",
    "countryEyebrow": "COUNTRY FOCUS",
    "countryTitle": "Your country, in view.",
    "selectCountry": "Country of work (Q3)",
    "focusSub": "Eligible survey responses",
    "responses": "responses",
    "directory": "Country overview",
    "directorySub": "Country of work (Q3). Select a country to update the breakdowns.",
    "countryQuestion": "Q3",
    "search": "Search countries",
    "sortLabel": "Sort countries",
    "sortCount": "Most responses",
    "sortName": "Country A–Z",
    "tableCaption": "Eligible response counts by country",
    "countryHeader": "Country of work",
    "volume": "Response volume",
    "empty": "No countries match your search.",
    "barNote": "Bar lengths are relative to the largest country count.",
    "privacyTitle": "Participation counts. Individual privacy.",
    "privacyText": "This dashboard contains aggregate counts and percentages only. Individual records are never included.",
    "breakdownEyebrow": "RESPONSE PROFILE",
    "breakdownTitle": "Who is responding?",
    "denominatorNote": "Percentages use all included responses in the selected group. Missing answers are shown separately.",
    "roundingNote": "Percentages are displayed to one decimal place; rounding may affect their sum.",
    "breakdownTitles": {
      "language": "Questionnaire language",
      "gender": "Gender",
      "role": "Current role",
      "facility": "Type of health facility",
      "hiv_care": "Experience in HIV care"
    },
    "categoryHeader": "Category",
    "countHeader": "Count",
    "percentHeader": "Percentage",
    "missing": "No response",
    "noResponses": "No included responses for this group.",
    "legacyBreakdowns": "These breakdowns will appear when the updated aggregate snapshot is published.",
    "footer": "Country focal point dashboard",
    "source": "About this dashboard",
    "all": "All countries",
    "partial": "Consenting participants with a country recorded. Includes partial responses; excludes configured test records.",
    "complete": "Consenting participants with a country recorded and marked Complete in REDCap. Excludes configured test records.",
    "demo": "DEMONSTRATION · All figures are fictional. This view does not contain study results.",
    "provisional": "PROVISIONAL · Counts have not yet been reviewed for test responses. Do not use for reporting.",
    "manual": "Manual snapshot · not a live feed",
    "failed": "The dashboard could not load its aggregate counts. Please refresh or contact the study coordinator.",
    "languageLabel": "Interface language",
    "brandTitle": "HIV STIGMA STUDY",
    "homeLabel": "HIV stigma study home",
    "skipLink": "Skip to content",
    "overviewLabel": "Study overview",
    "pageTitle": "HIV stigma study · Response monitor",
    "includedResponses": "included responses",
    "of": "of",
    "countriesLabel": "countries",
    "questionPrefix": "Q",
    "hivCareQuestion": "Have you ever worked in a clinic or department that specialises in HIV care and treatment?"
  },
  "es": {
    "brandSub": "Seguimiento de respuestas por país",
    "aggregateTag": "Solo datos agregados",
    "eyebrow": "SEGUIMIENTO DE LA ENCUESTA",
    "title": "La participación, de un vistazo.",
    "subtitle": "Consulta las respuestas de los países participantes.",
    "snapshot": "Datos a fecha de",
    "loading": "Cargando recuentos por país…",
    "total": "Total de respuestas",
    "totalNote": "En todos los países de esta actualización",
    "countries": "Países con respuestas",
    "countryNote": "Al menos una respuesta incluida",
    "definition": "¿Qué se cuenta?",
    "definitionNote": "Un registro · una respuesta",
    "countryEyebrow": "CONSULTA POR PAÍS",
    "countryTitle": "Tu país, en detalle.",
    "selectCountry": "País donde trabajas (P3)",
    "focusSub": "Respuestas incluidas en el recuento",
    "responses": "respuestas",
    "directory": "Resumen por país",
    "directorySub": "País donde trabajas (P3). Selecciona un país para actualizar los desgloses.",
    "countryQuestion": "P3",
    "search": "Buscar un país",
    "sortLabel": "Ordenar países",
    "sortCount": "Más respuestas",
    "sortName": "País A–Z",
    "tableCaption": "Número de respuestas incluidas por país",
    "countryHeader": "País de trabajo",
    "volume": "Volumen de respuestas",
    "empty": "Ningún país coincide con tu búsqueda.",
    "barNote": "Las barras son relativas al país con más respuestas.",
    "privacyTitle": "Recuentos de participación. Privacidad individual.",
    "privacyText": "Este dashboard solo contiene conteos y porcentajes agregados. No incluye registros individuales.",
    "breakdownEyebrow": "PERFIL DE LAS RESPUESTAS",
    "breakdownTitle": "¿Quién está respondiendo?",
    "denominatorNote": "Los porcentajes se calculan sobre todas las respuestas incluidas del grupo seleccionado. Los valores vacíos aparecen por separado.",
    "roundingNote": "Los porcentajes se muestran con un decimal; el redondeo puede afectar a su suma.",
    "breakdownTitles": {
      "language": "Idioma del cuestionario",
      "gender": "Género",
      "role": "Profesión o función actual",
      "facility": "Tipo de centro sanitario",
      "hiv_care": "Experiencia en atención al VIH"
    },
    "categoryHeader": "Categoría",
    "countHeader": "Conteo",
    "percentHeader": "Porcentaje",
    "missing": "Sin respuesta",
    "noResponses": "No hay respuestas incluidas en este grupo.",
    "legacyBreakdowns": "Estos desgloses aparecerán cuando se publique el resumen agregado actualizado.",
    "footer": "Dashboard para puntos focales de países",
    "source": "Sobre este dashboard",
    "all": "Todos los países",
    "partial": "Participantes con consentimiento y país indicado. Incluye respuestas parciales; excluye los registros de prueba configurados.",
    "complete": "Participantes con consentimiento, país indicado y estado Complete en REDCap. Excluye los registros de prueba configurados.",
    "demo": "DEMOSTRACIÓN · Todas las cifras son ficticias. Esta vista no contiene resultados del estudio.",
    "provisional": "PROVISIONAL · Falta revisar los registros de prueba. No utilizar estos recuentos para informes.",
    "manual": "Actualización manual · sin conexión en directo",
    "failed": "No se han podido cargar los recuentos. Recarga la página o contacta con la coordinación del estudio.",
    "languageLabel": "Idioma de la interfaz",
    "brandTitle": "ESTUDIO SOBRE EL ESTIGMA DEL VIH",
    "homeLabel": "Inicio del estudio sobre el estigma del VIH",
    "skipLink": "Saltar al contenido",
    "overviewLabel": "Resumen del estudio",
    "pageTitle": "Estudio sobre el estigma del VIH · Seguimiento de respuestas",
    "includedResponses": "respuestas incluidas",
    "of": "de",
    "countriesLabel": "países",
    "questionPrefix": "P",
    "hivCareQuestion": "¿Has trabajado alguna vez en una clínica o departamento especializado en la atención y el tratamiento del VIH?"
  },
  "fr": {
    "brandSub": "Suivi des réponses par pays",
    "aggregateTag": "Données agrégées uniquement",
    "eyebrow": "SUIVI DE L’ENQUÊTE",
    "title": "La participation en un coup d’œil.",
    "subtitle": "Consultez les réponses à l’enquête dans les pays participants.",
    "snapshot": "Données au",
    "loading": "Chargement des réponses par pays…",
    "total": "Nombre total de réponses",
    "totalNote": "Tous les pays inclus dans cette mise à jour",
    "countries": "Pays avec des réponses",
    "countryNote": "Au moins une réponse incluse",
    "definition": "Quelles réponses sont comptées ?",
    "definitionNote": "Un enregistrement · une réponse",
    "countryEyebrow": "VUE PAR PAYS",
    "countryTitle": "Votre pays en détail.",
    "selectCountry": "Pays où vous travaillez (Q3)",
    "focusSub": "Réponses à l’enquête incluses",
    "responses": "réponses",
    "directory": "Vue d’ensemble des pays",
    "directorySub": "Pays où vous travaillez (Q3). Sélectionnez un pays pour actualiser les répartitions.",
    "countryQuestion": "Q3",
    "search": "Rechercher un pays",
    "sortLabel": "Trier les pays",
    "sortCount": "Le plus de réponses",
    "sortName": "Pays de A à Z",
    "tableCaption": "Nombre de réponses incluses par pays de travail",
    "countryHeader": "Pays de travail",
    "volume": "Volume de réponses",
    "empty": "Aucun pays ne correspond à votre recherche.",
    "barNote": "La longueur des barres est relative au pays ayant le plus de réponses.",
    "privacyTitle": "Suivi de la participation et confidentialité.",
    "privacyText": "Ce tableau de bord contient uniquement des effectifs et des pourcentages agrégés. Aucun enregistrement individuel n’est inclus.",
    "breakdownEyebrow": "PROFIL DES RÉPONSES",
    "breakdownTitle": "Qui participe à l’enquête ?",
    "denominatorNote": "Les pourcentages utilisent toutes les réponses incluses dans le groupe sélectionné. Les réponses manquantes sont présentées séparément.",
    "roundingNote": "Les pourcentages sont arrondis à une décimale ; leur somme peut donc différer légèrement de 100 %.",
    "categoryHeader": "Catégorie",
    "countHeader": "Effectif",
    "percentHeader": "Pourcentage",
    "missing": "Sans réponse",
    "noResponses": "Aucune réponse incluse dans ce groupe.",
    "legacyBreakdowns": "Ces répartitions apparaîtront après la publication du résumé agrégé mis à jour.",
    "footer": "Tableau de bord des points focaux pays",
    "source": "À propos de ce tableau de bord",
    "all": "Tous les pays",
    "partial": "Participants ayant donné leur consentement et indiqué leur pays de travail. Réponses partielles incluses ; enregistrements de test configurés exclus.",
    "complete": "Participants ayant donné leur consentement, indiqué leur pays de travail et ayant le statut Complete dans REDCap. Enregistrements de test configurés exclus.",
    "demo": "DÉMONSTRATION · Toutes les données sont fictives. Cette vue ne contient aucun résultat de l’étude.",
    "provisional": "PROVISOIRE · Les enregistrements de test restent à vérifier. Ne pas utiliser ces effectifs dans les rapports.",
    "manual": "Mise à jour manuelle · données non actualisées en continu",
    "failed": "Impossible de charger les données agrégées. Actualisez la page ou contactez la coordination de l’étude.",
    "languageLabel": "Langue de l’interface",
    "brandTitle": "ÉTUDE VIH ET STIGMATISATION",
    "homeLabel": "Accueil de l’étude sur la stigmatisation liée au VIH",
    "skipLink": "Aller au contenu",
    "overviewLabel": "Vue d’ensemble de l’étude",
    "pageTitle": "Étude sur la stigmatisation liée au VIH · Suivi des réponses",
    "includedResponses": "réponses incluses",
    "of": "sur",
    "countriesLabel": "pays",
    "questionPrefix": "Q",
    "breakdownTitles": {
      "language": "Langue du questionnaire",
      "gender": "Genre",
      "role": "Profession ou fonction actuelle",
      "facility": "Type d’établissement de santé",
      "hiv_care": "Expérience dans les soins du VIH"
    },
    "hivCareQuestion": "Avez-vous déjà travaillé dans une clinique ou un service spécialisé dans la prise en charge et le traitement du VIH ?"
  },
  "ar": {
    "brandSub": "متابعة الاستجابات حسب البلد",
    "aggregateTag": "بيانات مجمّعة فقط",
    "eyebrow": "متابعة الاستبيان",
    "title": "المشاركة في لمحة.",
    "subtitle": "تابع استجابات الاستبيان في البلدان المشاركة.",
    "snapshot": "تاريخ البيانات",
    "loading": "جارٍ تحميل أعداد الاستجابات حسب البلد…",
    "total": "إجمالي الاستجابات",
    "totalNote": "في جميع البلدان المشمولة بهذا التحديث",
    "countries": "بلدان لديها استجابات",
    "countryNote": "استجابة واحدة مشمولة على الأقل",
    "definition": "ما الاستجابات التي تُحتسب؟",
    "definitionNote": "سجل واحد · استجابة واحدة",
    "countryEyebrow": "عرض حسب البلد",
    "countryTitle": "بلدك بالتفصيل.",
    "selectCountry": "البلد الذي تعمل فيه (س3)",
    "focusSub": "الاستجابات المشمولة في الإحصاء",
    "responses": "استجابات",
    "directory": "نظرة عامة على البلدان",
    "directorySub": "البلد الذي تعمل فيه (س3). اختر بلدًا لتحديث التوزيعات.",
    "countryQuestion": "س3",
    "search": "البحث عن بلد",
    "sortLabel": "ترتيب البلدان",
    "sortCount": "الأكثر استجابات",
    "sortName": "البلدان أبجديًا",
    "tableCaption": "أعداد الاستجابات المشمولة حسب بلد العمل",
    "countryHeader": "بلد العمل",
    "volume": "عدد الاستجابات",
    "empty": "لا توجد بلدان مطابقة لبحثك.",
    "barNote": "أطوال الأشرطة نسبية إلى البلد الذي لديه أكبر عدد من الاستجابات.",
    "privacyTitle": "متابعة المشاركة وخصوصية الأفراد.",
    "privacyText": "تتضمن لوحة المعلومات أعدادًا ونسبًا مئوية مجمّعة فقط، ولا تتضمن سجلات فردية.",
    "breakdownEyebrow": "خصائص الاستجابات",
    "breakdownTitle": "من يشارك في الاستبيان؟",
    "denominatorNote": "تُحسب النسب المئوية من جميع الاستجابات المشمولة في المجموعة المختارة. وتُعرض الإجابات المفقودة بصورة منفصلة.",
    "roundingNote": "تُعرض النسب المئوية بمنزلة عشرية واحدة؛ لذلك قد يختلف مجموعها قليلًا عن 100٪.",
    "categoryHeader": "الفئة",
    "countHeader": "العدد",
    "percentHeader": "النسبة المئوية",
    "missing": "بدون إجابة",
    "noResponses": "لا توجد استجابات مشمولة في هذه المجموعة.",
    "legacyBreakdowns": "ستظهر هذه التوزيعات بعد نشر الملخص المجمّع المحدّث.",
    "footer": "لوحة المعلومات لنقاط الاتصال القطرية",
    "source": "حول لوحة المعلومات",
    "all": "جميع البلدان",
    "partial": "المشاركون الذين وافقوا على المشاركة وحددوا بلد العمل. يشمل الإحصاء الاستجابات الجزئية، ويستبعد سجلات الاختبار المحددة.",
    "complete": "المشاركون الذين وافقوا على المشاركة وحددوا بلد العمل وكانت استجاباتهم مكتملة في REDCap. تُستبعد سجلات الاختبار المحددة.",
    "demo": "عرض تجريبي · جميع الأرقام افتراضية، ولا يتضمن هذا العرض نتائج الدراسة.",
    "provisional": "بيانات أولية · لم تُراجع سجلات الاختبار بعد. لا تستخدم هذه الأعداد في التقارير.",
    "manual": "تحديث يدوي · البيانات ليست فورية",
    "failed": "تعذّر تحميل البيانات المجمّعة. أعد تحميل الصفحة أو تواصل مع منسق الدراسة.",
    "languageLabel": "لغة الواجهة",
    "brandTitle": "دراسة الوصمة المرتبطة بفيروس نقص المناعة البشرية",
    "homeLabel": "الصفحة الرئيسية لدراسة الوصمة المرتبطة بفيروس نقص المناعة البشرية",
    "skipLink": "انتقل إلى المحتوى",
    "overviewLabel": "نظرة عامة على الدراسة",
    "pageTitle": "دراسة الوصمة المرتبطة بفيروس نقص المناعة البشرية · متابعة الاستجابات",
    "includedResponses": "استجابة مشمولة",
    "of": "من",
    "countriesLabel": "بلدان",
    "questionPrefix": "س",
    "breakdownTitles": {
      "language": "لغة الاستبيان",
      "gender": "النوع الاجتماعي",
      "role": "الدور المهني الحالي",
      "facility": "نوع المنشأة الصحية",
      "hiv_care": "الخبرة في رعاية المصابين بفيروس نقص المناعة البشرية"
    },
    "hivCareQuestion": "هل سبق لك العمل في عيادة أو قسم متخصص في رعاية المصابين بفيروس نقص المناعة البشرية وعلاجهم؟"
  }
};
for (const [locale, text] of Object.entries(TEXT)) {
 text.breakdownScope = (name, n) => name + " · " + n + " " + text.includedResponses;
 text.shown = (n, total) => new Intl.NumberFormat(locale).format(n) + " " + text.of + " " + new Intl.NumberFormat(locale).format(total) + " " + text.countriesLabel;
}
const $ = id => document.getElementById(id);
const params = new URLSearchParams(location.search);
let language = Object.hasOwn(TEXT, params.get("lang")) ? params.get("lang") : "en";
let summary;
let selected = "";
let failed = false;
const number = n => new Intl.NumberFormat(language).format(n);
const countryOverview = $("country-overview");

function exactKeys(object, keys) {
  return object && typeof object === "object" && !Array.isArray(object) &&
    Object.keys(object).length === keys.length && keys.every(key => Object.hasOwn(object, key));
}

const BREAKDOWN_KEYS = ["gender", "role", "facility", "hiv_care", "language"];
function validateBreakdowns(breakdowns, denominator, profileKeys = BREAKDOWN_KEYS) {
  if (!exactKeys(breakdowns, profileKeys)) throw new Error("Unapproved breakdown");
  for (const key of profileKeys) {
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
  const current = [2, 3].includes(data?.schema_version);
  const profileKeys = data?.schema_version === 3 ? BREAKDOWN_KEYS : BREAKDOWN_KEYS.filter(key => key !== "hiv_care");
  if (current) keys.push("country_question", "breakdowns");
  if (!exactKeys(data, keys) || ![1, 2, 3].includes(data.schema_version) ||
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
    if (current) validateBreakdowns(country.breakdowns, country.responses, profileKeys);
  }
  if (total !== data.total_responses || data.countries.filter(c => c.responses > 0).length !== data.countries_with_responses) throw new Error("Inconsistent aggregate totals");
  if (current) {
    validateBreakdowns(data.breakdowns, data.total_responses, profileKeys);
    for (const key of profileKeys) {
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
Object.assign(SPANISH_CATEGORIES, {
  "Yes, currently": "Sí, actualmente",
  "Yes, within the last 5 years (although not currently)": "Sí, en los últimos 5 años (aunque actualmente no)",
  "Yes, more than 5 years ago": "Sí, hace más de 5 años", "No": "No"
});
const CATEGORY_LABELS = {
  es: SPANISH_CATEGORIES,
  fr: {
    "Female": "Femme", "Male": "Homme", "Non-binary": "Non binaire", "Prefer not to say": "Préfère ne pas répondre",
    "Doctor": "Médecin", "Nurse": "Infirmier·ère", "Midwife": "Sage-femme",
    "Allied health professional": "Autre professionnel·le de santé",
    "Dental professional (dentist, dental assistant, hygienist)": "Professionnel·le dentaire (dentiste, assistant·e, hygiéniste)",
    "Social care/social work": "Accompagnement ou travail social", "Fellow/Student/intern": "Boursier·ère, étudiant·e ou stagiaire",
    "Management": "Direction", "Administration (including receptionist)": "Administration (y compris accueil)",
    "Other clinical": "Autre fonction clinique", "Other non-clinical": "Autre fonction non clinique",
    "Hospital": "Hôpital", "Primary care centre / GP clinic": "Centre de soins primaires / cabinet de médecine générale",
    "Other clinic, medical office or health centre": "Autre clinique, cabinet médical ou centre de santé",
    "Community centre / other community setting": "Centre ou autre structure communautaire", "Dental clinic": "Cabinet dentaire",
    "Yes, currently": "Oui, actuellement",
    "Yes, within the last 5 years (although not currently)": "Oui, au cours des 5 dernières années (mais pas actuellement)",
    "Yes, more than 5 years ago": "Oui, il y a plus de 5 ans", "No": "Non"
  },
  ar: {
    "Female": "أنثى", "Male": "ذكر", "Non-binary": "غير ثنائي", "Prefer not to say": "أفضل عدم الإجابة",
    "Doctor": "طبيب/طبيبة", "Nurse": "ممرض/ممرضة", "Midwife": "قابلة",
    "Allied health professional": "اختصاصي في المهن الصحية المساندة",
    "Dental professional (dentist, dental assistant, hygienist)": "اختصاصي في طب الأسنان (طبيب أسنان أو مساعد أو اختصاصي صحة الفم)",
    "Social care/social work": "الرعاية الاجتماعية / العمل الاجتماعي", "Fellow/Student/intern": "زميل / طالب / متدرب",
    "Management": "الإدارة القيادية", "Administration (including receptionist)": "الأعمال الإدارية (بما فيها الاستقبال)",
    "Other clinical": "دور سريري آخر", "Other non-clinical": "دور غير سريري آخر",
    "Hospital": "مستشفى", "Primary care centre / GP clinic": "مركز رعاية أولية / عيادة طب عام",
    "Other clinic, medical office or health centre": "عيادة أو مكتب طبي أو مركز صحي آخر",
    "Community centre / other community setting": "مركز مجتمعي / بيئة مجتمعية أخرى", "Dental clinic": "عيادة أسنان",
    "Yes, currently": "نعم، حاليًا",
    "Yes, within the last 5 years (although not currently)": "نعم، خلال السنوات الخمس الماضية (ولكن ليس حاليًا)",
    "Yes, more than 5 years ago": "نعم، منذ أكثر من خمس سنوات", "No": "لا"
  }
};
LANGUAGE_NAMES.en.AR = "Arabic";
LANGUAGE_NAMES.es.AR = "Árabe";
LANGUAGE_NAMES.fr = {FR: "Français", EN: "Anglais", DE: "Allemand", ES: "Espagnol", IT: "Italien", VI: "Vietnamien", MG: "Malgache", KM: "Khmer", JA: "Japonais", AR: "Arabe", "ES-PE": "Espagnol (Pérou)", "AR-LY": "Arabe (Libye)"};
LANGUAGE_NAMES.ar = {FR: "الفرنسية", EN: "الإنجليزية", DE: "الألمانية", ES: "الإسبانية", IT: "الإيطالية", VI: "الفيتنامية", MG: "الملغاشية", KM: "الخميرية", JA: "اليابانية", AR: "العربية", "ES-PE": "الإسبانية (بيرو)", "AR-LY": "العربية (ليبيا)"};
// Keep canonical country values for selection and URLs; localize display names only.
const REGION_CODES = new Map();
const englishRegions = new Intl.DisplayNames(["en"], {type: "region"});
for (let a = 65; a <= 90; a++) for (let b = 65; b <= 90; b++) {
  const code = String.fromCharCode(a, b);
  const name = englishRegions.of(code);
  if (name && name !== code) REGION_CODES.set(name.toLowerCase(), code);
}
for (const [name, code] of Object.entries({"Czech Republic": "CZ", "Russian Federation": "RU", "Turkey": "TR", "Viet Nam": "VN", "Korea, Republic of": "KR", "Republic of Korea": "KR", "United States of America": "US", "Congo, Democratic Republic of the": "CD", "Democratic Republic of the Congo": "CD", "Congo": "CG", "Iran (Islamic Republic of)": "IR", "Bolivia (Plurinational State of)": "BO", "United Republic of Tanzania": "TZ", "Tanzania, United Republic of": "TZ", "Lao People's Democratic Republic": "LA", "Moldova, Republic of": "MD", "Syrian Arab Republic": "SY", "Palestine, State of": "PS", "Venezuela (Bolivarian Republic of)": "VE", "Cote d'Ivoire": "CI"})) REGION_CODES.set(name.toLowerCase(), code);
const LOCAL_REGIONS = Object.fromEntries(Object.keys(TEXT).map(locale => [locale, new Intl.DisplayNames([locale], {type: "region"})]));
function countryLabel(name) {
  const code = REGION_CODES.get(name.toLowerCase());
  return language !== "en" && code ? LOCAL_REGIONS[language].of(code) : name;
}
function categoryLabel(key, category) {
  if (category === "__missing__") return TEXT[language].missing;
  if (key === "language") {
    const label = LANGUAGE_NAMES[language][category];
    const code = language === "ar" ? "\u2066" + category + "\u2069" : category;
    return label ? code + " · " + label : code;
  }
  return CATEGORY_LABELS[language]?.[category] || category;
}
function renderBreakdowns(country) {
  const text = TEXT[language];
  const count = country ? country.responses : summary.total_responses;
  const name = country ? countryLabel(country.name) : text.all;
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
      if (!data) continue; // Older cached snapshots do not yet include Q8.
      const card = document.createElement("article");
      card.className = "breakdown-card";
      const heading = document.createElement("div");
      heading.className = "breakdown-card-heading";
      const title = document.createElement("h3");
      title.textContent = text.breakdownTitles[key];
      const question = document.createElement("span");
      question.className = "question-tag";
      question.textContent = key === "language" ? "BN" : text.questionPrefix + ({gender: 2, role: 5, facility: 6, hiv_care: 8}[key]);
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
        percentage.dir = "ltr";
        percentage.textContent = row.percentage === null ? "—" : new Intl.NumberFormat(language, {style: "percent", minimumFractionDigits: 1, maximumFractionDigits: 1}).format(row.percentage / 100);
        percentage.title = number(row.count) + " / " + number(data.denominator);
        tr.append(label, n, percentage);
        body.append(tr);
      }
      table.append(caption, head, body);
      card.append(heading);
      if (key === "hiv_care") {
        const description = document.createElement("p");
        description.className = "question-description";
        description.textContent = text.hivCareQuestion;
        card.append(description);
      }
      card.append(table);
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
  $("focus-name").textContent = country ? countryLabel(country.name) : TEXT[language].all;
  $("focus-count").textContent = number(country ? country.responses : summary.total_responses);
  $("country").value = selected;
  renderBreakdowns(country);
}

function renderRows() {
  const query = $("search").value.trim().toLocaleLowerCase(language);
  const countries = summary.countries.filter(c => [c.name, countryLabel(c.name)].some(name => name.toLocaleLowerCase(language).includes(query)));
  countries.sort($("sort").value === "name"
    ? (a, b) => countryLabel(a.name).localeCompare(countryLabel(b.name), language)
    : (a, b) => b.responses - a.responses || countryLabel(a.name).localeCompare(countryLabel(b.name), language));
  const maximum = Math.max(0, ...summary.countries.map(c => c.responses));
  const fragment = document.createDocumentFragment();
  for (const country of countries) {
    const row = document.createElement("tr");
    row.classList.toggle("selected", country.name === selected);
    const nameCell = document.createElement("td");
    const button = document.createElement("button");
    button.className = "country-button";
    button.type = "button";
    button.textContent = countryLabel(country.name);
    button.dir = "auto";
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
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.title = text.pageTitle;
  document.querySelectorAll("[data-i18n]").forEach(el => {el.textContent = text[el.dataset.i18n];});
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {el.placeholder = text[el.dataset.i18nPlaceholder];});
  $("language").value = language;
  $("language").setAttribute("aria-label", text.languageLabel);
  document.querySelector(".brand").setAttribute("aria-label", text.homeLabel);
  document.querySelector(".overview").setAttribute("aria-label", text.overviewLabel);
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
  const options = [new Option(text.all, ""), ...[...summary.countries].sort((a, b) => countryLabel(a.name).localeCompare(countryLabel(b.name), language)).map(c => new Option(countryLabel(c.name), c.name))];
  $("country").replaceChildren(...options);
  renderFocus();
  renderRows();
}

$("language").addEventListener("change", () => {language = $("language").value; render();});
$("country").addEventListener("change", () => {selected = $("country").value; renderFocus(); renderRows();});
$("search").addEventListener("input", () => {if (summary) renderRows();});
$("sort").addEventListener("change", () => {if (summary) renderRows();});
$("focus-count").setAttribute("aria-live", "polite");

async function load() {
  try {
    let response;
    if (params.get("demo") !== "1") {
      response = await fetch("summary.json?schema=3", {cache: "no-store"});
      if (!response.ok && response.status !== 404) throw new Error("Snapshot unavailable");
    }
    if (!response || response.status === 404) {
      response = await fetch("demo.json?schema=3", {cache: "no-store"});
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
