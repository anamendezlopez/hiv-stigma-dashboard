# Synthetic fixtures only. These tests protect the disclosure boundary.
source("scripts/aggregate.R")
make_records <- function() {
  x <- data.frame(id = as.character(1:7), consent = c("Yes", "Yes", "No", "Yes", "Yes", "Yes", ""),
    country = c("Spain", "Spain", "France", "", "France", "France", "Spain"),
    status = c("Complete", "Incomplete", "Complete", "Complete", "Complete", "Complete", "Complete"),
    private = rep("NEVER_PUBLISH_INDIVIDUAL_ANSWERS", 7), check.names = FALSE)
  names(x)[1:4] <- c("Record ID", "Do you accept to participate in this survey?", "3. In what country do you work?", "Complete?")
  x
}
cfg <- list(include_partial = TRUE, snapshot_date = "2026-01-01", exclude_ids = "5",
  country_roster = c("Spain", "France", "Italy"), reviewed = TRUE)
r <- aggregate_responses(make_records(), cfg)
stopifnot(r$summary$total_responses == 3L, r$summary$countries_with_responses == 2L,
  sum(unlist(r$audit[c("excluded_test_rows", "without_consent", "without_country", "incomplete_excluded", "eligible_rows")])) == 7L)
stopifnot(r$summary$countries[[3]]$responses == 2L, # Spain: includes one partial.
  r$summary$countries[[2]]$responses == 0L) # Italy: explicit zero-country roster.
cfg$include_partial <- FALSE
stopifnot(aggregate_responses(make_records(), cfg)$summary$total_responses == 2L)
payload <- jsonlite::toJSON(r$summary, auto_unbox = TRUE)
stopifnot(!grepl("NEVER_PUBLISH|Record ID|Survey Timestamp|consent", payload))
duplicate <- make_records(); duplicate[2, 1] <- duplicate[1, 1]
stopifnot(inherits(try(aggregate_responses(duplicate, cfg), silent = TRUE), "try-error"))
empty <- make_records()[FALSE, ]
stopifnot(aggregate_responses(empty, cfg)$summary$total_responses == 0L)
cfg$exclude_ids <- as.character(1:7)
stopifnot(aggregate_responses(make_records(), cfg)$summary$total_responses == 0L)
cat("Aggregation and privacy-boundary tests passed.\n")
