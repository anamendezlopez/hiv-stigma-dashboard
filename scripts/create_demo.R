if (!requireNamespace("jsonlite", quietly = TRUE)) stop("Install jsonlite first.")
source("scripts/aggregate.R")
countries <- c("Albania", "Belgium", "Croatia", "Czechia", "Denmark", "Estonia",
  "Finland", "France", "Germany", "Greece", "Ireland", "Italy", "Latvia", "Lithuania",
  "Malta", "Netherlands", "Norway", "Poland", "Portugal", "Romania", "Slovenia", "Spain",
  "Sweden", "Switzerland")
counts <- c(24, 93, 46, 61, 38, 17, 52, 184, 218, 74, 67, 143, 21, 33, 12, 118, 49,
  106, 85, 57, 28, 196, 72, 163)
n <- sum(counts)
spec <- breakdown_spec()
records <- as.data.frame(setNames(rep(list(rep("", n)), 67), paste0("unused_", 1:67)), check.names = FALSE)
names(records)[c(1, 4, 6, 7, 9, 10, 66, 67)] <- c("Record ID",
  "Do you accept to participate in this survey?", spec$gender$field,
  "3. In what country do you work?", spec$role$field, spec$facility$field, "", "Complete?")
records[[1]] <- as.character(seq_len(n))
records[[4]] <- "Yes"
records[[6]] <- rep(c(rep("Female", 9), rep("Male", 7), "Non-binary", "Prefer not to say", ""), length.out = n)
records[[7]] <- rep(countries, counts)
records[[9]] <- rep(c(spec$role$categories, rep("Nurse", 5), rep("Doctor", 3), ""), length.out = n)
records[[10]] <- rep(c(rep("Hospital", 7), spec$facility$categories, ""), length.out = n)
names(records)[12] <- spec$hiv_care$field
records[[12]] <- rep(c(spec$hiv_care$categories, "No", "No", ""), length.out = n)
records[[66]] <- rep(c(rep("EN", 5), rep("FR", 4), rep("DE", 3), "ES", "IT", ""), length.out = n)
records[[67]] <- "Complete"
config <- list(snapshot_date = "2026-11-30", include_partial = TRUE,
  exclude_ids = character(), country_roster = character(), reviewed = TRUE)
demo <- aggregate_responses(records, config, mode = "demo")$summary
demo$generated_at <- "2026-11-30T00:00:00Z"
jsonlite::write_json(demo, "docs/demo.json", auto_unbox = TRUE, pretty = TRUE, digits = NA, null = "null")
cat("Synthetic demonstration generated.\n")
