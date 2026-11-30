# Run source("actualizar.R") from the project directory in RStudio.
if (!requireNamespace("jsonlite", quietly = TRUE)) {
  stop('Install jsonlite first: install.packages("jsonlite")')
}
if (!file.exists("config.local.R")) {
  stop("Copy config.example.R to config.local.R and fill in the local settings.")
}
source("config.local.R", local = TRUE)
source("scripts/aggregate.R", local = TRUE)
records <- read.csv(config$csv_path, check.names = FALSE, colClasses = "character",
                    na.strings = character(), fileEncoding = "UTF-8-BOM")
result <- aggregate_responses(records, config)
rm(records)
dir.create("private", showWarnings = FALSE)
dir.create("docs", recursive = TRUE, showWarnings = FALSE)
# Strictly aggregate output; no IDs, timestamps, free text, or individual answers.
temporary <- tempfile(tmpdir = "docs", fileext = ".json")
jsonlite::write_json(result$summary, temporary, auto_unbox = TRUE, pretty = TRUE)
if (!file.rename(temporary, "docs/summary.json")) stop("Cannot replace the aggregate snapshot.")
jsonlite::write_json(result$audit, "private/import-audit.json", auto_unbox = TRUE, pretty = TRUE)
cat("Local aggregate updated. Eligible responses:", result$summary$total_responses, "\n")
if (!isTRUE(config$reviewed)) cat("PROVISIONAL: review test exclusions before sharing.\n")
cat("Nothing has been uploaded. Publication is a separate step.\n")
