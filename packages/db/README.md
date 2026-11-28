# @peng/db

Drizzle schema and migrations for Cloudflare D1 (SQLite), plus an in-memory test database.

- `createD1Db(env.DB)` in the Worker. `createTestDb()` from `@peng/db/test` in tests (libsql `:memory:`, every
  migration applied in order).
- `getMeta` / `setMeta` for small key-value facts such as `dataVersion:CA`.

## Tables

| Table          | Holds                                                                             |
| -------------- | --------------------------------------------------------------------------------- |
| `industry`     | NAICS 2022 industries (shared by all countries)                                   |
| `occupation`   | Each country's occupations, keyed by `(country, code)`                            |
| `wage_set`     | One JSON row of wage rows per occupation, to stay inside D1's daily write limit   |
| `place`        | Places people pick, with region and area. `place_fts` (FTS5) indexes the names    |
| `vector`       | Embeddings as Float32 bytes, keyed by `(kind, country, code)`; industries use `*` |
| `plan`         | Saved plans, deleted after 12 months                                              |
| `llm_cache`    | Cached LLM answers with an expiry                                                 |
| `llm_call_log` | One row per LLM call: provider, model, latency, outcome. No prompts or user text  |
| `meta`         | Key-value facts                                                                   |

## Changing the schema

1. Edit `src/schema.ts`.
2. `vp run @peng/db#db:generate -- --name <what-changed>` and commit the SQL in `migrations/`. Never hand-edit a
   generated migration.
3. For SQL Drizzle can't express (FTS tables, triggers), use `drizzle-kit generate --custom --name <name>` and write
   the SQL into the empty file it creates. `0001_place_fts.sql` is one of these.
4. Production: `wrangler d1 migrations apply peng --remote` from `apps/api`.

**May import:** nothing internal.

```bash
vp run @peng/db#test
```
