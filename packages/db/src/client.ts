import type { D1Database } from '@cloudflare/workers-types';
import { drizzle } from 'drizzle-orm/d1';
import type { BaseSQLiteDatabase } from 'drizzle-orm/sqlite-core';
import * as schema from './schema.ts';

export type Schema = typeof schema;

/** Any async SQLite Drizzle database with our schema: D1 in the Worker, libsql in tests. */
// oxlint-disable-next-line typescript/no-explicit-any -- the run-result type differs per driver
export type Db = BaseSQLiteDatabase<'async', any, Schema>;

export function createD1Db(d1: D1Database): Db {
  return drizzle(d1 as never, { schema });
}
