# Copy to config.local.R; that file is excluded from GitHub.
config <- list(
  csv_directory = "data",
  csv_pattern = "^HIVKnowledgeInHealth_DATA_LABELS_.*\\.csv$",
  # The latest export and its date are read automatically from the original filename.
  include_partial = FALSE,
  exclude_ids = character(), # Record IDs of test responses, kept only locally.
  country_roster = character(), # Optional participating countries, including those with zero responses.
  reviewed = FALSE # TRUE only after checking test exclusions and counting rules.
)
