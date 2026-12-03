# Synthetic fixtures only. These tests protect the disclosure boundary.
source("scripts/aggregate.R")
make_records <- function() {
  x <- as.data.frame(setNames(rep(list(rep("", 7)), 67), paste0("unused_", 1:67)), check.names = FALSE)
  names(x)[c(1, 4, 6, 7, 8, 9, 10, 66, 67)] <- c("Record ID",
    "Do you accept to participate in this survey?", "2. What is your gender?",
    "3. In what country do you work?", "4. In what country were you born?",
    breakdown_spec()$role$field, breakdown_spec()$facility$field, "", "Complete?")
  x[[1]] <- as.character(1:7)
  x[[4]] <- c("Yes", "Yes", "No", "Yes", "Yes", "Yes", "")
  x[[6]] <- c("Female", "Male", "Male", "Female", "Female", "Female", "Male")
  x[[7]] <- c("Spain", "Spain", "France", "", "France", "France", "Spain")
  x[[8]] <- rep("Italy", 7) # Birth country must never drive the country filter.
  x[[9]] <- c("Doctor", "Nurse", "Doctor", "Nurse", "Management", "", "Doctor")
  x[[10]] <- c("Hospital", "Primary care centre / GP clinic", rep("Hospital", 5))
  x[[11]] <- rep("NEVER_PUBLISH_INDIVIDUAL_ANSWERS", 7)
  names(x)[12] <- breakdown_spec()$hiv_care$field
  x[[12]] <- c("Yes, currently", "No", "No", "No", "Yes, more than 5 years ago", "", "No")
  x[[66]] <- c("FR", "EN", "EN", "FR", "FR", "", "DE")
  x[[67]] <- c("Complete", "Incomplete", rep("Complete", 5))
  x
}
get_category <- function(table, category) {
  table$categories[[which(vapply(table$categories, function(x) x$category == category, logical(1)))]]
}
cfg <- list(include_partial = TRUE, snapshot_date = "2026-01-01", exclude_ids = "5",
  country_roster = c("Spain", "France", "Italy"), reviewed = TRUE)
r <- aggregate_responses(make_records(), cfg)
stopifnot(r$summary$total_responses == 3L, r$summary$countries_with_responses == 2L,
  sum(unlist(r$audit[c("excluded_test_rows", "without_consent", "without_country", "incomplete_excluded", "eligible_rows")])) == 7L)
stopifnot(r$summary$country_question == 3L,
  r$summary$countries[[3]]$responses == 2L, # Spain: includes one partial.
  r$summary$countries[[2]]$responses == 0L) # Italy: birth country only, zero work-country responses.
global <- r$summary$breakdowns
stopifnot(get_category(global$hiv_care, "Yes, currently")$count == 1L,
  get_category(global$hiv_care, "__missing__")$count == 1L,
  abs(get_category(global$hiv_care, "No")$percentage - 100 / 3) < 1e-10)
stopifnot(get_category(global$gender, "Female")$count == 2L,
  abs(get_category(global$gender, "Female")$percentage - 200 / 3) < 1e-10,
  get_category(global$role, "__missing__")$count == 1L,
  get_category(global$language, "FR")$count == 1L,
  get_category(global$language, "__missing__")$count == 1L)
spain <- r$summary$countries[[3]]$breakdowns
stopifnot(get_category(spain$gender, "Female")$percentage == 50,
  get_category(spain$language, "EN")$percentage == 50)
france <- r$summary$countries[[1]]$breakdowns
stopifnot(get_category(france$language, "__missing__")$count == 1L,
  get_category(france$language, "__missing__")$percentage == 100)
# Empty groups have zero counts and no undefined/infinite percentages.
stopifnot(is.null(get_category(r$summary$countries[[2]]$breakdowns$gender, "Female")$percentage))
for (group in c(list(r$summary), r$summary$countries)) {
  total <- if (is.null(group$responses)) group$total_responses else group$responses
  for (table in group$breakdowns) {
    stopifnot(table$denominator == total,
      sum(vapply(table$categories, function(x) x$count, integer(1))) == total)
    if (total) stopifnot(abs(sum(vapply(table$categories, function(x) x$percentage, numeric(1))) - 100) < 1e-10)
  }
}
cfg$include_partial <- FALSE
stopifnot(aggregate_responses(make_records(), cfg)$summary$total_responses == 2L)
payload <- jsonlite::toJSON(r$summary, auto_unbox = TRUE, null = "null")
stopifnot(!grepl("NEVER_PUBLISH|Record ID|Survey Timestamp|consent|country of birth", payload))
round_trip <- jsonlite::fromJSON(jsonlite::toJSON(r$summary, auto_unbox = TRUE,
  null = "null", digits = NA), simplifyVector = FALSE)
stopifnot(isTRUE(all.equal(round_trip, r$summary, tolerance = 1e-12)))
duplicate <- make_records(); duplicate[2, 1] <- duplicate[1, 1]
stopifnot(inherits(try(aggregate_responses(duplicate, cfg), silent = TRUE), "try-error"))
shifted <- make_records(); names(shifted)[66] <- "Wrong column"
stopifnot(inherits(try(aggregate_responses(shifted, cfg), silent = TRUE), "try-error"))
free_text <- make_records(); free_text[1, 9] <- "DO_NOT_PUBLISH_PERSONAL_TEXT"
stopifnot(inherits(try(aggregate_responses(free_text, cfg), silent = TRUE), "try-error"))
free_text <- make_records(); free_text[1, 66] <- "DO_NOT_PUBLISH_PERSONAL_TEXT"
stopifnot(inherits(try(aggregate_responses(free_text, cfg), silent = TRUE), "try-error"))
free_text <- make_records(); free_text[1, 12] <- "DO_NOT_PUBLISH_PERSONAL_TEXT"
stopifnot(inherits(try(aggregate_responses(free_text, cfg), silent = TRUE), "try-error"))
empty <- make_records()[FALSE, ]
stopifnot(aggregate_responses(empty, cfg)$summary$total_responses == 0L)
cfg$exclude_ids <- as.character(1:7)
stopifnot(aggregate_responses(make_records(), cfg)$summary$total_responses == 0L)
cat("Work-country, BN language, global/country percentage and privacy-boundary tests passed.\n")
