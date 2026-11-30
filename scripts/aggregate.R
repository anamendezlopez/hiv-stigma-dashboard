# Only country-level counts leave this function. Never serialize the input rows.
aggregate_responses <- function(records, config, mode = "live") {
  fields <- c("Record ID", "Do you accept to participate in this survey?",
              "3. In what country do you work?", "Complete?")
  if (!all(fields %in% names(records))) {
    stop("Missing required REDCap Labels columns. Use the Labels CSV export.")
  }
  if (!is.logical(config$include_partial) || length(config$include_partial) != 1L ||
      is.na(config$include_partial)) stop("Set include_partial to TRUE or FALSE.")
  date <- as.Date(config$snapshot_date)
  if (length(date) != 1L || is.na(date)) stop("Set a valid snapshot_date (YYYY-MM-DD).")
  # Discard all other columns immediately; demographic and survey answers are unused.
  records <- records[, fields, drop = FALSE]
  records[] <- lapply(records, function(x) trimws(replace(as.character(x), is.na(x), "")))
  id <- records[[fields[1]]]
  if (any(!nzchar(id)) || anyDuplicated(id)) {
    stop("Record IDs must be present and unique. Repeating/longitudinal exports need explicit rules.")
  }
  consent <- tolower(records[[fields[2]]]) == "yes"
  country <- records[[fields[3]]]
  excluded <- id %in% as.character(config$exclude_ids)
  completed <- tolower(records[[fields[4]]]) == "complete"
  eligible <- consent & nzchar(country) & !excluded & (config$include_partial | completed)
  counts <- table(country[eligible])
  roster <- unique(c(as.character(config$country_roster), names(counts)))
  roster <- sort(roster[nzchar(roster)])
  countries <- lapply(roster, function(name) {
    value <- if (name %in% names(counts)) unname(as.integer(counts[[name]])) else 0L
    list(name = name, responses = value)
  })
  summary <- list(schema_version = 1L, data_mode = mode,
    snapshot_date = format(date, "%Y-%m-%d"),
    generated_at = format(Sys.time(), "%Y-%m-%dT%H:%M:%SZ", tz = "UTC"),
    include_partial = config$include_partial,
    review_status = if (isTRUE(config$reviewed)) "reviewed" else "provisional",
    total_responses = as.integer(sum(eligible)),
    countries_with_responses = as.integer(sum(vapply(countries, function(x) x$responses > 0, logical(1)))),
    countries = countries)
  list(summary = summary, audit = list(
    input_rows = nrow(records), excluded_test_rows = sum(excluded),
    without_consent = sum(!excluded & !consent),
    without_country = sum(!excluded & consent & !nzchar(country)),
    incomplete_excluded = sum(!excluded & consent & nzchar(country) & !config$include_partial & !completed),
    eligible_rows = sum(eligible)))
}
