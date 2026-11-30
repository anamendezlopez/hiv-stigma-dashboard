# HIV stigma study · Country response monitor

A bilingual (English/Spanish) dashboard for country focal points to monitor survey participation. An R script processes a REDCap **Labels CSV locally** and exports only country-level response counts. The browser never receives individual records.

**This public repository contains code, a fictional demonstration and an approved country-level count snapshot. It contains no individual participant records or survey answers.**

## Published dashboard

GitHub Pages is the selected host. The site address, once Pages is enabled and its build succeeds, is `https://anamendezlopez.github.io/hiv-stigma-dashboard/`.

To enable publication: repository **Settings → Pages → Build and deployment → Deploy from a branch → main → /docs → Save**. Only the `docs/` folder is served; the local input folder is never published. See [GitHub's publishing instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Features

- Total eligible responses and number of countries with responses.
- Country selector, searchable country table and count-based sorting.
- Explicit export date and counting rule; manual updates with R.
- Optional country roster to show countries with zero responses.
- Responsive layout, keyboard access and English/Spanish interface.
- No individual records or data download feature.

Demographic variables and percentages are intentionally absent until the study coordinator specifies the variables, denominators and disclosure rules.

## Try the fictional demo

Serve only the static publication folder (requires Python 3):

```bash
python3 -m http.server 8765 --directory docs --bind 127.0.0.1
```

Open `http://localhost:8765/?demo=1`. All demo figures are synthetic. Do not serve the project root: it contains the private local input folder.

## Update real counts locally

1. Open `hiv-stigma-dashboard.Rproj` in RStudio.
2. Install the one R dependency: `install.packages("jsonlite")`.
3. Keep the REDCap Labels CSV inside the ignored `data/` folder.
4. Copy `config.example.R` to `config.local.R`. Set the CSV path, export date, partial-response rule, and test IDs to exclude. Review these settings before setting `reviewed = TRUE`.
5. Run `source("actualizar.R")` in the R console.
6. Preview the local dashboard without `?demo=1` to see the real aggregate snapshot.

The CSV requires the Labels columns `Record ID`, `Do you accept to participate in this survey?`, `3. In what country do you work?`, and `Complete?`. The import requires consent (`Yes`), a recorded work country, and a unique nonempty Record ID. Tests are excluded by configured IDs. Partial responses are counted only when configured. Repeating/longitudinal exports are rejected when IDs repeat; they need explicit record selection rules.

The private configuration, CSV and local audit report are ignored by Git. The output `docs/summary.json` contains only the approved aggregate snapshot and is intended for publication. Updating a CSV changes no hosted site automatically: review the generated counts, run the validation commands below, then commit/upload only `docs/summary.json` to the same path in the repository. GitHub Pages republishes it after the update. Never upload the original CSV. The fictional demo remains available through `?demo=1`.

## Privacy and publication

Only files from `docs/` may be hosted. The published payload is strictly limited to country names, response totals, snapshot metadata and the counting rule. The input CSV is outside this folder and is never needed by the website. Never upload `data/`, `private/`, or `config.local.R` to a host or public repository.

The repository's `.gitignore` is a safeguard, not an access-control system: never force-add confidential files. Review the files selected for each publication. Country totals themselves are visible to permitted dashboard visitors and can be copied or saved; removing a download button cannot prevent that. The protection comes from never including individual-level data in the published files. Site authentication and the audience for real aggregates must be chosen separately from this public code repository.

Small-cell suppression and protection against reconstructing small counts must be designed before adding demographic breakdowns or percentages.

## Validation

```bash
Rscript tests/test_aggregate.R
python3 scripts/check_release.py
```

The tests use synthetic records to verify inclusion rules, test exclusions, duplicate-ID rejection, empty inputs and the separation between individual answers and published counts. The release check rejects unexpected files and unexpected fields in aggregate JSON.

Built with R and dependency-free HTML, CSS and JavaScript. No REDCap API token is needed for manual CSV updates.
