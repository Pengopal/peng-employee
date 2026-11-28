# @peng/shared

The code both the API and the browser run, so a number on a plan is computed the same way everywhere.

- **API contract:** Zod schemas for every request and response (`src/schemas.ts`).
- **Countries:** codes, currency, locale, full-time hours, region names (`src/countries.ts`).
- **Costs:** `estimateYearlyCost()` and one rules file per country with every rate's source (`src/cost/`).
- **Wages and budgets:** `pickWage()` (area → region → national) and `fitBudget()`.

**May import:** nothing internal. Keep it free of Node-, Workers- and browser-only APIs.

```bash
vp run @peng/shared#test
```
