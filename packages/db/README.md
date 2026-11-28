# @peng/db

Drizzle schema and migrations for Cloudflare D1 (SQLite), plus an in-memory test database.

- `createD1Db(env.DB)` in the Worker, `createTestDb()` in tests.
- Change `src/schema.ts`, generate a migration with drizzle-kit, commit the SQL. Never hand-edit generated migrations.

**May import:** nothing internal.

```bash
vp run @peng/db#test
```
