if (!requireNamespace("jsonlite", quietly = TRUE)) stop("Install jsonlite first.")
source("scripts/aggregate.R")
countries <- c("Albania", "Belgium", "Croatia", "Czechia", "Denmark", "Estonia",
  "Finland", "France", "Germany", "Greece", "Ireland", "Italy", "Latvia", "Lithuania",
  "Malta", "Netherlands", "Norway", "Poland", "Portugal", "Romania", "Slovenia", "Spain",
  "Sweden", "Switzerland")
counts <- c(24, 93, 46, 61, 38, 17, 52, 184, 218, 74, 67, 143, 21, 33, 12, 118, 49,
  106, 85, 57, 28, 196, 72, 163)
records <- data.frame(seq_len(sum(counts)), "Yes", rep(countries, counts), "Complete",
  check.names = FALSE)
names(records) <- c("Record ID", "Do you accept to participate in this survey?",
  "3. In what country do you work?", "Complete?")
config <- list(snapshot_date = "2026-11-30", include_partial = TRUE,
  exclude_ids = character(), country_roster = character(), reviewed = TRUE)
demo <- aggregate_responses(records, config, mode = "demo")$summary
demo$generated_at <- "2026-11-30T00:00:00Z"
jsonlite::write_json(demo, "docs/demo.json", auto_unbox = TRUE, pretty = TRUE)
cat("Synthetic demonstration generated.\n")
