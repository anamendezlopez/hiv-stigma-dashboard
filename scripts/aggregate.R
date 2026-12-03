# Only approved marginal counts leave this function. Never serialize input rows.
breakdown_spec <- function() {
  list(
    language = list(field = "questionnaire_language", categories = NULL),
    hiv_care = list(field = "8. Have you ever worked in a clinic or department that specialises in HIV care and treatment?",
      categories = c("Yes, currently", "Yes, within the last 5 years (although not currently)",
        "Yes, more than 5 years ago", "No")),
    gender = list(field = "2. What is your gender?",
      categories = c("Female", "Male", "Non-binary", "Prefer not to say")),
    role = list(field = "5. What is your current role?Please select your main role.",
      categories = c("Doctor", "Nurse", "Midwife", "Allied health professional",
        "Dental professional (dentist, dental assistant, hygienist)", "Social care/social work",
        "Fellow/Student/intern", "Management", "Administration (including receptionist)",
        "Other clinical", "Other non-clinical")),
    facility = list(field = "6. What type of health facility do you work in?Please select according to your main role.",
      categories = c("Hospital", "Primary care centre / GP clinic",
        "Other clinic, medical office or health centre", "Community centre / other community setting",
        "Dental clinic"))
  )
}

count_categories <- function(values, categories) {
  values[!nzchar(values)] <- "__missing__"
  levels <- c(categories, "__missing__")
  counts <- tabulate(match(values, levels), nbins = length(levels))
  denominator <- length(values)
  list(denominator = as.integer(denominator),
    categories = lapply(seq_along(levels), function(i) {
      list(category = levels[i], count = as.integer(counts[i]),
        percentage = if (denominator > 0) 100 * counts[i] / denominator else NULL)
    }))
}

aggregate_responses <- function(records, config, mode = "live") {
  core <- c("Record ID", "Do you accept to participate in this survey?",
            "3. In what country do you work?", "Complete?")
  specification <- breakdown_spec()
  fields <- c(core, vapply(specification[c("gender", "role", "facility", "hiv_care")], function(x) x$field, character(1)))
  if (!all(fields %in% names(records))) {
    stop("Missing required REDCap Labels columns. Use the Labels CSV export.")
  }
  # BN is Excel column 66. An unnamed header is required to avoid silently using a shifted column.
  if (ncol(records) < 66L || is.na(names(records)[66]) || nzchar(trimws(names(records)[66]))) {
    stop("Expected questionnaire language in unnamed column BN (66). Check the CSV structure.")
  }
  questionnaire_language <- records[[66L]]
  # Drop all unapproved answers, including Q4 country of birth, before analysis.
  records <- records[, fields, drop = FALSE]
  records$questionnaire_language <- questionnaire_language
  records[] <- lapply(records, function(x) trimws(replace(as.character(x), is.na(x), "")))
  records$questionnaire_language <- toupper(records$questionnaire_language)
  if (!is.logical(config$include_partial) || length(config$include_partial) != 1L ||
      is.na(config$include_partial)) stop("Set include_partial to TRUE or FALSE.")
  date <- as.Date(config$snapshot_date)
  if (length(date) != 1L || is.na(date)) stop("Set a valid snapshot_date (YYYY-MM-DD).")
  id <- records[[core[1]]]
  if (any(!nzchar(id)) || anyDuplicated(id)) {
    stop("Record IDs must be present and unique. Repeating/longitudinal exports need explicit rules.")
  }
  consent <- tolower(records[[core[2]]]) == "yes"
  country <- records[[core[3]]]
  excluded <- id %in% as.character(config$exclude_ids)
  completed <- tolower(records[[core[4]]]) == "complete"
  eligible <- consent & nzchar(country) & !excluded & (config$include_partial | completed)
  included <- records[eligible, , drop = FALSE]

  # Reject unexpected free text rather than publishing it as a new category.
  for (key in names(specification)) {
    values <- included[[specification[[key]]$field]]
    if (key == "language") {
      if (any(nzchar(values) & !grepl("^[A-Z]{2}(-[A-Z]{2})?$", values))) {
        stop("Unexpected questionnaire language code in BN. Review the export locally.")
      }
      specification[[key]]$categories <- sort(unique(values[nzchar(values)]))
    } else if (any(nzchar(values) & !values %in% specification[[key]]$categories)) {
      stop("Unexpected category in approved variable ", key, ". Review its categories locally.")
    }
  }
  make_breakdowns <- function(group) {
    setNames(lapply(names(specification), function(key) {
      spec <- specification[[key]]
      count_categories(group[[spec$field]], spec$categories)
    }), names(specification))
  }
  counts <- table(country[eligible])
  roster <- unique(c(as.character(config$country_roster), names(counts)))
  roster <- sort(roster[nzchar(roster)])
  countries <- lapply(roster, function(name) {
    group <- included[included[[core[3]]] == name, , drop = FALSE]
    list(name = name, responses = as.integer(nrow(group)), breakdowns = make_breakdowns(group))
  })
  summary <- list(schema_version = 3L, data_mode = mode,
    snapshot_date = format(date, "%Y-%m-%d"),
    generated_at = format(Sys.time(), "%Y-%m-%dT%H:%M:%SZ", tz = "UTC"),
    include_partial = config$include_partial,
    review_status = if (isTRUE(config$reviewed)) "reviewed" else "provisional",
    country_question = 3L,
    total_responses = as.integer(sum(eligible)),
    countries_with_responses = as.integer(sum(vapply(countries, function(x) x$responses > 0, logical(1)))),
    breakdowns = make_breakdowns(included),
    countries = countries)
  list(summary = summary, audit = list(
    input_rows = nrow(records), excluded_test_rows = sum(excluded),
    without_consent = sum(!excluded & !consent),
    without_country = sum(!excluded & consent & !nzchar(country)),
    incomplete_excluded = sum(!excluded & consent & nzchar(country) & !config$include_partial & !completed),
    eligible_rows = sum(eligible)))
}
