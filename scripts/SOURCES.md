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

## Embeddings

Workers AI `@cf/baai/bge-m3` (1024 dimensions), called over REST by `embed/cli.ts`. The text for each item is built by
`occupationText` / `industryText` in `@peng/shared`.

| Set                | Vectors | Approx. input tokens | Row writes |
| ------------------ | ------- | -------------------- | ---------- |
| Industries (`*`)   | 923     | 195,000              | 923        |
| Canada occupations | 516     | 212,000              | 516        |

bge-m3 costs 1,075 neurons per million input tokens and the free allocation is 10,000 neurons a day
([pricing](https://developers.cloudflare.com/workers-ai/platform/pricing/)), so a full Canada + industry embed uses
about 440 neurons. In the Worker, each index is about 2 MB (Canada) to 4 MB (industries) of Float32 data, far inside
the 128 MB isolate memory limit, so float16 storage is not needed.
