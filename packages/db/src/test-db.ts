import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createClient, type Client } from '@libsql/client';
import { drizzle, type LibSQLDatabase } from 'drizzle-orm/libsql';
import type { Schema } from './client.ts';
import * as schema from './schema.ts';

export type TestDb = LibSQLDatabase<Schema> & { $client: Client };

const MIGRATIONS = fileURLToPath(new URL('../migrations/', import.meta.url));

/** A fresh in-memory SQLite database with every migration applied in order. Tests only. */
export async function createTestDb(): Promise<TestDb> {
  const client = createClient({ url: ':memory:' });
  const files = readdirSync(MIGRATIONS)
    .filter((f) => f.endsWith('.sql'))
    .sort();
  for (const f of files) {
    await client.executeMultiple(readFileSync(MIGRATIONS + f, 'utf8'));
  }
  return drizzle(client, { schema });
}
