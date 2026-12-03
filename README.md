# HIV stigma study · Country response monitor

A multilingual (English, Spanish, French and Arabic) dashboard for country focal points to monitor survey participation. An R script processes a REDCap **Labels CSV locally** and exports approved aggregate counts and percentages. The browser never receives individual records.

**This public repository contains code, a fictional demonstration and an approved country-level count snapshot. It contains no individual participant records or survey answers.**

## Published dashboard

Published with GitHub Pages: [Live dashboard](https://anamendezlopez.github.io/hiv-stigma-dashboard/) · [Fictional portfolio demo](https://anamendezlopez.github.io/hiv-stigma-dashboard/?demo=1).

To enable publication: repository **Settings → Pages → Build and deployment → Deploy from a branch → main → /docs → Save**. Only the `docs/` folder is served; the local input folder is never published. See [GitHub's publishing instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Features

- Total eligible responses and number of countries with responses.
- Country selector, searchable country table and count-based sorting.
- Country means **Q3, country where the participant works**, not Q4, country of birth.
- Counts and percentages for questionnaire language (unnamed column BN/66), gender (Q2), current role (Q5) type of health facility (Q6), and experience working in HIV care (Q8).
- The five breakdowns update for the selected country and for **All countries**.
- Explicit export date and counting rule; manual updates with R.
- Optional country roster to show countries with zero responses.
- Responsive layout, keyboard access and English, Spanish, French and Arabic interfaces. Arabic uses right-to-left layout.
- No individual records or data download feature.

Percentages use all included respondents in the selected group as the denominator, including an explicit **No response** category. The all-country distributions are calculated from all eligible records, not by averaging country percentages. Stored percentages retain precision; the interface displays one decimal place. Category counts sum to the group total; displayed percentages may differ slightly from 100% due to rounding.

The coordinator explicitly selected publication of all exact aggregate counts, including cells smaller than five. No small-cell suppression is applied. These are separate marginal tables; the dashboard offers no cross-tabulation between demographic variables. This choice is not a certification of anonymisation or GDPR compliance.

Use the language selector to switch interfaces, or link directly to [French](https://anamendezlopez.github.io/hiv-stigma-dashboard/?lang=fr) or [Arabic](https://anamendezlopez.github.io/hiv-stigma-dashboard/?lang=ar). The questionnaire-language breakdown describes the language used to answer the survey; it is separate from the dashboard interface language. Questionnaire language stays last, after Q8.

## Try the fictional demo

Serve only the static publication folder (requires Python 3):

```bash
python3 -m http.server 8765 --directory docs --bind 127.0.0.1
```

Open `http://localhost:8765/?demo=1`. All demo figures are synthetic. Do not serve the project root: it contains the private local input folder.

## One-time local setup

1. Open `hiv-stigma-dashboard.Rproj` in RStudio.
2. Install the one R dependency: `install.packages("jsonlite")`.
3. Copy `config.example.R` to `config.local.R`. Set the partial-response rule and test IDs to exclude. Review these settings before setting `reviewed = TRUE`. This configuration stays private.

## Weekly update

1. Save the new REDCap Labels CSV in the local, ignored `data/` folder. **Keep the original filename**, such as `HIVKnowledgeInHealth_DATA_LABELS_2026-11-30_0900.csv`. You can leave older exports in the folder.
2. Open `actualizar.R` in RStudio and click **Source** (not Run). Alternatively, run `source("actualizar.R")` from the project directory. The script selects the latest export by the date and time in its filename, reads that date automatically, and shows the chosen file and eligible count in the console. No weekly configuration edits are needed.
3. To publish changed counts, upload only the generated `docs/summary.json` to the same `docs/` folder on GitHub and commit it to `main`. GitHub Pages updates the existing web address. **Never upload the CSV.**

The date shown on the dashboard comes from the CSV filename, not the file modification date or the day you run the script. Keep the new export's new name; replacing an old file while retaining its old date would keep that old snapshot date. If you rerun an unchanged export, the script leaves the local summary unchanged; a summary that has not yet been published still needs uploading. A malformed date/time or different files with the same export timestamp stop the import rather than silently selecting the wrong snapshot.

The script also works when sourced by its full path from another working directory. It does not change RStudio's working directory. The private audit report records which local input was used; this filename is not included in the public summary.

The CSV requires the Labels columns `Record ID`, `Do you accept to participate in this survey?`, `3. In what country do you work?`, and `Complete?`. The import requires consent (`Yes`), a recorded work country, and a unique nonempty Record ID. Tests are excluded by configured IDs. Partial responses are counted only when configured. Repeating/longitudinal exports are rejected when IDs repeat; they need explicit record selection rules.

The private configuration, CSV and local audit report are ignored by Git. The output `docs/summary.json` contains only the approved aggregate snapshot and is intended for publication. Saving a CSV or clicking Source does not upload anything. The fictional demo remains available through `?demo=1`.

## Privacy and publication

Only files from `docs/` may be hosted. The version-three payload is strictly limited to country names, response totals, snapshot metadata, the counting rule and the five approved marginal breakdowns. No IDs, timestamps for individuals, country of birth, unapproved answers or free text are included. BN must be column 66 with an empty header; unexpected column positions or categorical labels stop the import. The input CSV is outside this folder and is never needed by the website. Never upload `data/`, `private/`, or `config.local.R` to a host or public repository.

The repository's `.gitignore` is a safeguard, not an access-control system: never force-add confidential files. Review the files selected for each publication. Country totals themselves are visible to permitted dashboard visitors and can be copied or saved; removing a download button cannot prevent that. The protection comes from never including individual-level data in the published files. Site authentication and the audience for real aggregates must be chosen separately from this public code repository.

Publishing exact small cells can permit inferences when combined with other knowledge. Review the chosen publication policy with the study's data-protection lead if its requirements change.

## Validation

```bash
Rscript tests/test_aggregate.R
Rscript tests/test_select_csv.R
python3 scripts/check_release.py
node tests/test_payload.mjs
```

The tests use synthetic records to verify inclusion rules, test exclusions, duplicate-ID rejection, empty inputs and the separation between individual answers and published counts. The release check rejects unexpected files and unexpected fields in aggregate JSON.

Built with R and dependency-free HTML, CSS and JavaScript. No REDCap API token is needed for manual CSV updates.
