import { sql } from 'drizzle-orm';
import { beforeEach, describe, expect, it } from 'vite-plus/test';
import { getMeta, setMeta } from './meta.ts';
import { place, vector } from './schema.ts';
import { createTestDb, type TestDb } from './test-db.ts';

let db: TestDb;
beforeEach(async () => {
  db = await createTestDb();
});

const insertPlace = (id: string, name: string, nameNormalized: string) =>
  db.insert(place).values({
    id,
    country: 'CA',
    name,
    nameNormalized,
    regionCode: 'NS',
    regionName: 'Nova Scotia',
    areaCode: '1210',
    areaName: 'Halifax',
    population: 1000,
  });

const ftsMatch = async (q: string) =>
  (
    await db.all<{ name: string }>(
      sql`select p.name from place_fts f join place p on p.n = f.rowid where place_fts match ${q} order by p.name`,
    )
  ).map((r) => r.name);

describe('schema', () => {
  it('migrates and round-trips a vector blob', async () => {
    const data = Buffer.from(new Float32Array([0.5, 0.25]).buffer);
    await db.insert(vector).values({ kind: 'occupation', country: 'CA', code: '63202', data });
    const [row] = await db.select().from(vector);
    expect(Array.from(new Float32Array(new Uint8Array(row!.data).buffer))).toEqual([0.5, 0.25]);
  });

  it('FTS finds a place by prefix', async () => {
    await insertPlace('ca-1', 'Halifax', 'halifax');
    await insertPlace('ca-2', 'Hamilton', 'hamilton');
    expect(await ftsMatch('hali*')).toEqual(['Halifax']);
  });

  it('FTS stays in sync on delete and update', async () => {
    await insertPlace('ca-1', 'Halifax', 'halifax');
    await db.update(place).set({ name: 'Truro', nameNormalized: 'truro' });
    expect(await ftsMatch('hali*')).toEqual([]);
    expect(await ftsMatch('tru*')).toEqual(['Truro']);
    await db.delete(place);
    expect(await ftsMatch('tru*')).toEqual([]);
  });

  it('meta get/set and overwrite', async () => {
    expect(await getMeta(db, 'dataVersion:CA')).toBeNull();
    await setMeta(db, 'dataVersion:CA', 'x');
    await setMeta(db, 'dataVersion:CA', 'y');
    expect(await getMeta(db, 'dataVersion:CA')).toBe('y');
  });
});
