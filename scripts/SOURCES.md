# Data sources

Every raw file the import scripts read, where it came from, and when it was downloaded. Raw files live in
`../peng-data-raw/<pack>/` (outside the repo). Only small samples are committed, in `packs/<pack>/fixtures/`.

Save each file under the **local name** shown, so the parsers find it.

## Industry (shared by all countries)

Downloaded 2026-11-29. [Statistics Canada Open Licence](https://www.statcan.gc.ca/en/terms-conditions/open-licence).

| Local name                          | Source                                                                                                                                               |
| ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `industry/naics-2022-structure.csv` | [NAICS Canada 2022 v1.0, classification structure](https://www.statcan.gc.ca/en/statistical-programs/document/naics-scian-2022-structure-v1-eng.csv) |
| `industry/naics-2022-element.csv`   | [NAICS Canada 2022 v1.0, elements](https://www.statcan.gc.ca/en/statistical-programs/document/naics-scian-2022-element-v1-eng.csv)                   |

Last load: 923 industries, 924 row writes. Data version `NAICS:2022-v1`.

## Canada

Downloaded 2026-11-29. Statistics Canada files under the
[Statistics Canada Open Licence](https://www.statcan.gc.ca/en/terms-conditions/open-licence); Job Bank under the
[Open Government Licence – Canada](https://open.canada.ca/en/open-government-licence-canada).

| Local name                  | Source                                                                                                                                                                                                                                  |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ca/noc-2021-structure.csv` | [NOC 2021 v1.0, classification structure](https://www.statcan.gc.ca/en/subjects/standard/noc/2021/indexV1/noc-2021-v1.0-classification-structure.csv)                                                                                   |
| `ca/noc-2021-elements.csv`  | [NOC 2021 v1.0, elements](https://www.statcan.gc.ca/en/subjects/standard/noc/2021/indexV1/noc-2021-v1.0-elements.csv)                                                                                                                   |
| `ca/jobbank-wages.csv`      | [Job Bank wages, 2026 file (released 2026-11-18)](https://open.canada.ca/data/dataset/adad580f-76b0-4502-bd05-20c125de9116), resource "2026 Wages"                                                                                      |
| `ca/2021_92-151_X.csv`      | [2021 Census Geographic Attribute File (92-151-X)](https://www12.statcan.gc.ca/census-recensement/2021/geo/aip-pia/attribute-attribs/index2021-eng.cfm?year=2021). The site has a bot check, so download it in a browser. Latin-1, CRLF |

Last load: 516 occupations, 516 wage sets, 4,830 places (census subdivisions with people living in them), 10,693 row
writes. Data version `CA:jobbank-2026`.

Notes on the Canada files:

- Job Bank's `prov` column uses `PEI`, `YK` and `NWT`; the parser maps them to `PE`, `YT` and `NT`.
- Job Bank mixes surveys (Labour Force Survey 2024–2025, small-area estimates, 2021 Census). Each wage row keeps its
  own source and period, and the plan shows the one used.
- PEI and the territories are one economic region each and have no separate province row, so the area row also serves
  as the province row.
- Rows with no published numbers are dropped; the wage fallback goes to the next level up.
- Each place takes the economic region holding most of its population (this matters for Halton, which is split).

## United States

Downloaded 2026-11-29. US federal government works, in the public domain. bls.gov refuses scripted downloads, so get
the BLS files in a browser.

| Local name                     | Source                                                                                                                                                              |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `us/all_data_M_2025.xlsx`      | [BLS OEWS May 2025, all data](https://www.bls.gov/oes/special-requests/oesm25all.zip). Unzip it and keep only `all_data_M_2025.xlsx` (about 80 MB)                  |
| `us/soc_2018_definitions.xlsx` | [BLS SOC 2018 definitions](https://www.bls.gov/soc/2018/soc_2018_definitions.xlsx)                                                                                  |
| `us/list1_2023.xlsx`           | [OMB CBSA delineation, July 2023 (list 1)](https://www2.census.gov/programs-surveys/metro-micro/geographies/reference-files/2023/delineation-files/list1_2023.xlsx) |
| `us/sub-est2025.csv`           | [Census Bureau city and town population estimates, vintage 2025](https://www2.census.gov/programs-surveys/popest/datasets/2020-2025/cities/totals/sub-est2025.csv)  |

Last load: 867 occupations, 830 wage sets, 6,910 places (5,062 inside a metro area with its own wages), 15,518 row
writes. Data version `US:oews-2025`.

Notes on the United States files:

- Wages are the cross-industry rows for detailed occupations: the nation, each state (as the region) and each
  metropolitan area (as the area). Territories and nonmetropolitan areas are skipped.
- OEWS hides cells with `*` (too few answers) and caps the top with `#`; both become "no number" and the plan falls
  back to the next level up. Low and high are the 10th and 90th percentiles. Teachers and a few others are published
  only as yearly pay.
- Places are incorporated cities, towns and villages of 2,500 people or more. Each takes the county holding most of its
  people and, through it, the metro area, but only a metropolitan area OEWS publishes wages for. Hawaii has no
  incorporated places, so its counties stand in for them.
- The SOC file has titles and definitions but no example job titles or duties, so US occupations are matched on those
  two alone.
- Employer cost rates (`packages/shared/src/cost/us.ts`) come from the SSA, the IRS and a state-by-state table of 2026
  new-employer unemployment rates. They are not read from a file.

## United Kingdom

Downloaded 2026-11-29. ONS data under the
[Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/). Contains OS
data © Crown copyright and database right 2024 (Index of Place Names).

| Local name                     | Source                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `gb/ashe-table15-6a-2026.xlsx` | [ASHE 2026 provisional, Table 15](https://www.ons.gov.uk/file?uri=/employmentandlabourmarket/peopleinwork/earningsandworkinghours/datasets/regionbyoccupation4digitsoc2010ashetable15/2026provisional/ashetable152026provisional.zip). From the zip take `Table 15 (4)/Work Region Occupation SOC20 (4) Table 15.6a   Hourly pay - Excluding overtime 2026.xlsx` and rename it. It uses SOC 2020                                                        |
| `gb/ashe-table14-6a-2026.xlsx` | [ASHE 2026 provisional, Table 14](https://www.ons.gov.uk/file?uri=/employmentandlabourmarket/peopleinwork/earningsandworkinghours/datasets/occupation4digitsoc2010ashetable14/2026provisional/ashetable142026provisional.zip), downloaded 2026-11-30 (9.7 MB zip). From the zip take `PROV - Occupation  SOC20 (4) Table 14.6a   Hourly pay - Excluding overtime 2026.xlsx` and rename it. UK-wide rows. Optional: without it the pack has regions only |
| `gb/soc2020-volume1.xlsx`      | [SOC 2020 Volume 1: structure and descriptions of unit groups](https://www.ons.gov.uk/methodology/classificationsandstandards/standardoccupationalclassificationsoc/soc2020/soc2020volume1structureanddescriptionsofunitgroups) (the August 2026 Excel edition)                                                                                                                                                                                         |
| `gb/IPN_GB_2024.csv`           | [Index of Place Names in Great Britain, May 2024](https://geoportal.statistics.gov.uk/datasets/ons::index-of-place-names-in-great-britain-may-2024/about). Unzip and keep only the CSV. Latin-1                                                                                                                                                                                                                                                         |

Last load: 412 occupations, 410 wage sets (409 with a UK-wide row), 8,542 places, 17,907 row writes. Data version
`GB:ashe-2026p`.

Notes on the United Kingdom files:

- ASHE Table 15 covers the nine English regions, Wales and Scotland, but not Northern Ireland and not the UK as a
  whole. Table 14 adds UK-wide rows, which are what a Northern Ireland plan (and any region with a hidden figure)
  falls back to. There is no smaller area level.
- ASHE hides weak estimates with `x`; they become "no number". Often the median is hidden but the mean is not, and
  the plan then shows the mean. Low and high are the 10th and 90th percentiles. Hourly pay excludes overtime.
- Places are the 2022 built-up areas in the index, one per area code. **Do not use the index's `rgn23cd` column**:
  it is blank on built-up-area rows and says "North East" for many unitary authorities (Bristol, York, Leicester and
  others). The English region comes from the European Electoral Region (`eer23cd`, E15000001–9), which matches the
  nine regions one to one. Wales and Scotland come from the country column. London as a whole and the six cities of Northern
  Ireland are added by hand in `packs/gb/parse.ts`, because the index splits London by borough and covers Great
  Britain only. The index has no population, so search results are in name order.
- Employer cost rates (`packages/shared/src/cost/gb.ts`) come from GOV.UK pages, not from a file.

## Embeddings

Workers AI `@cf/baai/bge-m3` (1024 dimensions), called over REST by `embed/cli.ts`. The text for each item is built by
`occupationText` / `industryText` in `@peng/shared`.

| Set                | Vectors | Approx. input tokens | Row writes |
| ------------------ | ------- | -------------------- | ---------- |
| Industries (`*`)   | 923     | 195,000              | 923        |
| Canada occupations | 516     | 212,000              | 516        |
| US occupations     | 867     | 62,000               | 867        |
| UK occupations     | 412     | 102,000              | 412        |

bge-m3 costs 1,075 neurons per million input tokens and the free allocation is 10,000 neurons a day
([pricing](https://developers.cloudflare.com/workers-ai/platform/pricing/)), so embedding everything uses
about 615 neurons. In the Worker, each index is about 2 MB (Canada) to 4 MB (industries) of Float32 data, far inside
the 128 MB isolate memory limit, so float16 storage is not needed.
