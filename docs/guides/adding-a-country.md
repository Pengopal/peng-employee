# Adding a country

A **country pack** is everything that differs per country: its occupations, wages, places, employer cost rules and a
few lines of copy. Retrieval, ranking, budget fit and the pages are shared. Canada, the United States and the United
Kingdom are the worked examples; read their parsers next to this page.

Country-specific code may live only in the places listed in [AGENTS.md](../../AGENTS.md) (rule 6), and every step
below starts with a failing test.

## 1. Find the data

You need three official, openly licensed sources:

| What        | Must have                                                                  | Examples                              |
| ----------- | -------------------------------------------------------------------------- | ------------------------------------- |
| Occupations | A code, a title and a description for each occupation                      | NOC 2021, SOC 2018, SOC 2020 Volume 1 |
| Wages       | Hourly (or yearly) pay per occupation, nationally and at least by region   | Job Bank, BLS OEWS, ONS ASHE          |
| Places      | Towns and cities, each mapped to a region (and an area, if wages have one) | Census places, Index of Place Names   |

Download them into `../peng-data-raw/<cc>/` (outside the repo, never inside it) and record each file, its URL, the
date and the licence in [scripts/SOURCES.md](../../scripts/SOURCES.md). Treat the files as untrusted.

**Check the columns against the real file before trusting them.** The UK place index's own region column was wrong
for dozens of councils; the US wage file marks hidden cells with `*` and `#`. The build log has more.

## 2. Register the country

In [packages/shared/src/countries.ts](../../packages/shared/src/countries.ts) add the code to `COUNTRY_CODES` and a
`COUNTRIES` entry: name, flag, currency, locale, full-time hours, the region label and every region code with its
display name. Region codes are whatever the wage file uses, so the parser can map them directly.

## 3. Write the parser

`scripts/packs/<cc>/parse.ts` exports `parse<Cc>(dir, dataVersion): Promise<ParsedPack>` (see
[scripts/packs/types.ts](../../scripts/packs/types.ts)):

- **occupations:** `code`, `title`, `definition`, `exampleTitles`, `duties`. These are what gets embedded, so the
  more plain text the better.
- **wageSets:** one per occupation, with rows at `national`, `region` and (optionally) `area` level, national first.
  Every number is hourly unless `isAnnual`. Hidden or missing cells become `null`; a row with no median and no
  average is dropped.
- **places:** `id` (prefix it with the country, for example `us-4805000`), `name`, `regionCode`, `regionName`,
  `areaCode`, `areaName` and `population` (or `null`; it only orders search results).

Use `readTable` from [scripts/packs/table.ts](../../scripts/packs/table.ts) for CSV or Excel files and `clean` / `num`
from `csv.ts` for every value. Put a few real rows of each file in `scripts/packs/<cc>/fixtures/` (as CSV with the
same columns), and test against them: codes, levels, suppressed cells, place mapping, and a `describe.skipIf` block
that runs on the real files when they are present and checks the write budget.

Register the parser in `PACKS` in [scripts/load/cli.ts](../../scripts/load/cli.ts) and its occupations in
`OCCUPATIONS` in [scripts/embed/cli.ts](../../scripts/embed/cli.ts).

## 4. Employer cost rules

`packages/shared/src/cost/<cc>.ts` exports the rates (with a `<CC>_RATES_<year>` constant) and a
`<cc>Rules(rates?): CostRules` function: the cost lines for a yearly pay and region, what is included and not, notes,
and a source URL for every figure. Add round test rates to
[packages/shared/src/\_\_fixtures\_\_/rates.ts](../../packages/shared/src/__fixtures__/rates.ts), test every line
(including caps and thresholds), and register the rules in `COST_RULES` in `cost/index.ts`.

Leave out what you can't state for certain, and say so in `notIncluded`: a wrong cost is worse than a missing one.

## 5. Copy, exclusions and examples

- [apps/api/src/packs/excluded.ts](../../apps/api/src/packs/excluded.ts): exact occupation titles that are never a
  small-business hire (legislators, judges, the armed forces). Check each title against the real file.
- [apps/web/src/copy/en.ts](../../apps/web/src/copy/en.ts): three example businesses for the intake form, and the
  data licence line in the footer.
- Add fixture plans for the new country to `apps/web/src/test/fixtures.ts` and plan-page tests for its currency, its
  wage level and its cost box.

## 6. Load, embed and evaluate

```bash
pnpm vp run @peng/scripts#load -- --pack <cc> --dir ../../peng-data-raw/<cc> --version <CC>:<source>-<year> --out out/<cc>.sql
```

The loader prints the row writes. A load must stay under **90,000** (D1's free plan allows 100,000 a day, and
replacing an earlier load costs about the same again), and every wage set must fit in one D1 statement. If it does
not fit, drop the smallest level (areas) or the smallest places first.

Embed the occupations with your Cloudflare token in your own shell (see [SETUP.md](../SETUP.md)), apply both SQL
files, and add golden cases to [scripts/eval/golden.json](../../scripts/eval/golden.json): about eight realistic
businesses and one vague one, every code checked against the data. Run the eval and record the numbers in
[docs/eval-results.md](../eval-results.md).

## 7. Docs

In the same commit: `scripts/SOURCES.md`, `docs/SETUP.md` (the load and embed commands), `docs/known-issues.md`
(what the data can't do), the build log, and the country table in the README.
