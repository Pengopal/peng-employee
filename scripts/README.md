# @peng/scripts

Tools that run on a developer machine or in CI, never in the Worker.

- `packs/<country>/` — parse official occupation, wage and place files into a country pack.
- `load/`, `embed/` — turn a pack into SQL for D1 (within the 90k row-write budget) and embed it.
- `eval/` — the golden set of example businesses and the scorer.
- `repo/`, `security/` — package-boundary, link and bundle-secret checks.

Raw downloads go to `../peng-data-raw/`, outside the repo, and are treated as untrusted input. Every file, its URL
and download date is in [SOURCES.md](SOURCES.md).

## Adding or refreshing a country pack

1. Download the files into `../peng-data-raw/<country>/` and record them in `SOURCES.md`.
2. `packs/<country>/parse.ts` returns a `ParsedPack` (`packs/types.ts`). Shared CSV helpers are in `packs/csv.ts`;
   `packs/table.ts` streams a CSV or the first sheet of an `.xlsx` (government spreadsheets) keyed by its header row.
3. Copy a handful of real rows into `packs/<country>/fixtures/` and test against them. Commit fixtures only.
4. Register the parser in `load/cli.ts` (and its occupations in `embed/cli.ts`) and run `vp run @peng/scripts#load -- --pack <country> …`
   (see [docs/SETUP.md](../docs/SETUP.md)). `buildPackSql` refuses loads over 90,000 row writes.

**May import:** `@peng/shared`, `@peng/db`.

```bash
vp run @peng/scripts#test
```
