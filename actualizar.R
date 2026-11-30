# Cada semana: guarda el CSV Labels en data/ con su nombre original y pulsa Source.
actualizar_dashboard <- function() {
  # Source also works when RStudio's working directory is not the project folder.
  sourced_files <- unlist(lapply(sys.frames(), function(frame) {
    if (is.character(frame$ofile) && length(frame$ofile) == 1L) frame$ofile else NULL
  }), use.names = FALSE)
  script_arg <- sub("^--file=", "", grep("^--file=", commandArgs(), value = TRUE))
  candidates <- unique(c(dirname(c(sourced_files, script_arg)), getwd()))
  project <- candidates[file.exists(file.path(candidates, "scripts", "select_csv.R"))]
  if (!length(project)) stop("Abre hiv-stigma-dashboard.Rproj en RStudio y vuelve a pulsar Source.")
  project <- normalizePath(project[1], winslash = "/", mustWork = TRUE)
  if (!requireNamespace("jsonlite", quietly = TRUE)) {
    stop('Instala primero jsonlite: install.packages("jsonlite")')
  }
  local_config <- file.path(project, "config.local.R")
  if (!file.exists(local_config)) stop("Falta config.local.R. Copia config.example.R y configura las exclusiones una vez.")
  source(local_config, local = TRUE)
  source(file.path(project, "scripts", "select_csv.R"), local = TRUE)
  source(file.path(project, "scripts", "aggregate.R"), local = TRUE)
  csv_directory <- config$csv_directory
  if (is.null(csv_directory)) csv_directory <- "data"
  if (!grepl("^(/|[A-Za-z]:)", csv_directory)) csv_directory <- file.path(project, csv_directory)
  pattern <- config$csv_pattern
  if (is.null(pattern)) pattern <- "^HIVKnowledgeInHealth_DATA_LABELS_.*\\.csv$"
  selected <- select_redcap_csv(csv_directory, pattern)
  config$snapshot_date <- selected$snapshot_date
  records <- read.csv(selected$path, check.names = FALSE, colClasses = "character",
                      na.strings = character(), fileEncoding = "UTF-8-BOM")
  result <- aggregate_responses(records, config)
  rm(records)
  private_directory <- file.path(project, "private")
  publish_directory <- file.path(project, "docs")
  dir.create(private_directory, showWarnings = FALSE)
  dir.create(publish_directory, showWarnings = FALSE)
  output <- file.path(publish_directory, "summary.json")
  # Avoid publishing a new generated_at timestamp when the counts/date did not change.
  unchanged <- FALSE
  if (file.exists(output)) {
    previous <- tryCatch(jsonlite::fromJSON(output, simplifyVector = FALSE), error = function(e) NULL)
    comparison <- result$summary
    previous$generated_at <- NULL
    comparison$generated_at <- NULL
    # JSON may read a percentage of 0 as an integer; ignore numeric storage types
    # and insignificant serialization differences when comparing the same snapshot.
    unchanged <- isTRUE(all.equal(previous, comparison, tolerance = 1e-12))
  }
  if (!unchanged) {
    temporary <- tempfile(tmpdir = publish_directory, fileext = ".json")
    on.exit(if (file.exists(temporary)) unlink(temporary), add = TRUE)
    # Only the approved country-level summary is written to the publication folder.
    jsonlite::write_json(result$summary, temporary, auto_unbox = TRUE, pretty = TRUE,
                         digits = NA, null = "null")
    if (!file.rename(temporary, output)) stop("No se ha podido guardar el resumen agregado.")
  }
  result$audit$input_file <- basename(selected$path)
  result$audit$snapshot_date <- selected$snapshot_date
  jsonlite::write_json(result$audit, file.path(private_directory, "import-audit.json"), auto_unbox = TRUE, pretty = TRUE)
  cat("CSV seleccionado:", basename(selected$path), "\n")
  cat("Fecha obtenida del nombre:", selected$snapshot_date, "\n")
  cat("Respuestas incluidas:", result$summary$total_responses, "\n")
  if (!isTRUE(config$reviewed)) cat("PROVISIONAL: revisa las exclusiones de prueba antes de publicar.\n")
  if (unchanged) {
    cat("El resumen local no ha cambiado. Si aún no lo has publicado, debes subir summary.json a GitHub.\n")
  } else {
    cat("Resumen actualizado:", output, "\n")
    cat("Para actualizar la web, sube solo ese summary.json a la carpeta docs de GitHub.\n")
  }
  cat("El CSV sigue en tu ordenador. Este script no sube ningún archivo a Internet.\n")
  invisible(result$summary)
}
actualizar_dashboard()
