# @peng/scripts

Tools that run on a developer machine or in CI, never in the Worker.

- `packs/<country>/` — parse official occupation, wage and place files into a country pack.
- `load/`, `embed/` — turn a pack into SQL for D1 (within the 90k row-write budget) and embed it.
- `eval/` — the golden set of example businesses and the scorer.
- `repo/`, `security/` — package-boundary, link and bundle-secret checks.

Raw downloads go to `../peng-data-raw/`, outside the repo, and are treated as untrusted input.

**May import:** `@peng/shared`, `@peng/db`.

```bash
vp run @peng/scripts#test
```
