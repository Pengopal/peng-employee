# @peng/shared

The code both the API and the browser run, so a number on a plan is computed the same way everywhere.

- **API contract:** Zod schemas for every request and response (`src/schemas.ts`).
- **Countries:** codes, currency, locale, full-time hours, region names (`src/countries.ts`).
- **Costs:** `estimateYearlyCost()` and one rules file per country with every rate's source (`src/cost/`).
- **Embeddings:** the model name (`bge-m3`, 1024 dimensions), the text built for each occupation and industry,
  vector byte encoding, the REST embedder used by the import scripts and a fake one for tests (`src/embed.ts`). The
  Worker and the scripts must embed with the same model, which is why it lives here.
- **Wages and budgets:** `pickWage()` (area → region → national) and `fitBudget()`.

**New tax year:** add a new rates constant (for example `CA_RATES_2027`) next to the old one in
`src/cost/<country>.ts`, put a source URL for every figure in that file's sources map, point `COST_RULES` at it, and
update the "published figures" test. Cost tests use the fixed fake rates in `src/__fixtures__/rates.ts`, so they keep
passing across years.

**May import:** nothing internal. Keep it free of Node-, Workers- and browser-only APIs.

```bash
vp run @peng/shared#test
```
