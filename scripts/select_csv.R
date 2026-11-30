# REDCap export names use _YYYY-MM-DD_HHMM.csv. Never use upload/modified dates.
select_redcap_csv <- function(directory, pattern) {
  if (!dir.exists(directory)) stop("No encuentro la carpeta de datos: ", directory)
  files <- list.files(directory, pattern = pattern, full.names = TRUE, ignore.case = TRUE)
  files <- files[!file.info(files)$isdir]
  if (!length(files)) stop("No hay exportaciones CSV Labels en la carpeta data.")
  parts <- regmatches(basename(files), regexec(
    "_(\\d{4}-\\d{2}-\\d{2})_(\\d{4})(?: \\(\\d+\\))?\\.csv$",
    basename(files), perl = TRUE, ignore.case = TRUE))
  if (any(lengths(parts) != 3L)) {
    stop("Conserva el nombre original de REDCap, terminado en _AAAA-MM-DD_HHMM.csv.")
  }
  dates <- vapply(parts, function(x) x[2], character(1))
  times <- vapply(parts, function(x) x[3], character(1))
  parsed_dates <- as.Date(dates, format = "%Y-%m-%d")
  if (anyNA(parsed_dates) || any(format(parsed_dates, "%Y-%m-%d") != dates) ||
      any(as.integer(substr(times, 1, 2)) > 23L) || any(as.integer(substr(times, 3, 4)) > 59L)) {
    stop("La fecha o la hora del nombre de un CSV no es válida. Revisa el nombre original de REDCap.")
  }
  newest <- which(paste(dates, times) == max(paste(dates, times)))
  if (length(newest) > 1L && length(unique(unname(tools::md5sum(files[newest])))) > 1L) {
    stop("Hay CSV distintos con la misma fecha y hora. Deja solo la exportación correcta de ese momento.")
  }
  selected <- newest[order(basename(files[newest]))[1]]
  list(path = files[selected], snapshot_date = dates[selected])
}
