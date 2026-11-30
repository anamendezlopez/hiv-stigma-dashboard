# Copy to config.local.R; that file is excluded from GitHub.
config <- list(
  csv_path = "data/your_redcap_labels_export.csv",
  snapshot_date = "2026-01-01", # The date of the export, not the date of upload.
  include_partial = TRUE,
  exclude_ids = character(), # Record IDs of test responses, kept only locally.
  country_roster = character(), # Optional participating countries, including those with zero responses.
  reviewed = FALSE # TRUE only after checking test exclusions and counting rules.
)
