# Refreshing the data

Wages and tax rates change every year. This is the yearly routine. Each refresh is one country at a time: download,
check, load locally, test, then load to production.

## When

| What                    | Published                                       | Refresh                                                       |
| ----------------------- | ----------------------------------------------- | ------------------------------------------------------------- |
| Canada wages (Job Bank) | Each autumn (the 2026 file came in November)    | Load the new year's file                                      |
| US wages (BLS OEWS)     | Each spring, for May of the year before         | Load the new May file                                         |
| UK wages (ONS ASHE)     | Provisional each autumn, revised a year later   | Load the provisional table; swap in the revised one next year |
| Employer cost rates     | Before each tax year (January; April in the UK) | Update `packages/shared/src/cost/<cc>.ts`                     |
| Occupation lists        | Rarely (a new NOC or SOC edition)               | Re-embed, check the golden set                                |
| Places                  | Rarely                                          | Reload with the wages                                         |

## Wages and places

1. Download the new files into `../peng-data-raw/<cc>/` with the local names in
   [scripts/SOURCES.md](../../scripts/SOURCES.md). Update the URLs, the download date and the "Last load" line there.
2. If the file name has a year in it (for example `all_data_M_2026`), update the parser's file list and the reference
   period it prints (`US_REF_PERIOD`, `GB_REF_PERIOD`).
3. Run the parser tests. The real-file checks run when the files are present:

```bash
pnpm vp run @peng/scripts#test
```

4. Build the SQL with a **new data version** (for example `US:oews-2026`). The Worker reloads its in-memory index
   when the version changes.

```bash
pnpm vp run @peng/scripts#load -- --pack us --dir ../../peng-data-raw/us --version US:oews-2026 --out out/us.sql
```

5. Apply it locally (`wrangler d1 execute peng --local --file ../../scripts/out/us.sql` from `apps/api`), try a few
   plans, then apply it with `--remote`. Mind the 90,000 row-write budget: one country a day.

Saved plans keep the wages they were made with; new plans use the new data.

## Embeddings

Re-embed only when the occupation list or its text changes (a new classification edition, or a change to
`occupationText`). Wages and places do not affect the vectors. The commands and token steps are in
[SETUP.md](../SETUP.md); the cost is in SOURCES.md, well inside the free daily allowance.

## Employer cost rates

1. For each figure in `packages/shared/src/cost/<cc>.ts`, open its source URL and check the new year's value.
2. Add a new rates constant (for example `CA_RATES_2027`), point the default at it, and update the test that pins the
   real values.
3. Run `pnpm vp run @peng/shared#test`, then check a plan's cost box shows the new tax year.

## After any refresh

- Run the golden set ([eval-results.md](../eval-results.md)) if occupations or embeddings changed.
- Note the refresh in the build log and anything the new data can't do in [known-issues.md](../known-issues.md).
