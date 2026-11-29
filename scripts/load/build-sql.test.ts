import { fileURLToPath } from 'node:url';
import { getMeta, occupation, place, wageSet } from '@peng/db';
import { createTestDb, type TestDb } from '@peng/db/test';
import { sql } from 'drizzle-orm';
import { beforeEach, describe, expect, it } from 'vite-plus/test';
import { parseCa } from '../packs/ca/parse.ts';
import { parseIndustry } from '../packs/industry/parse.ts';
import type { ParsedPack } from '../packs/types.ts';
import { buildIndustrySql, buildPackSql, MAX_ROW_WRITES } from './build-sql.ts';

const caFx = fileURLToPath(new URL('../packs/ca/fixtures/', import.meta.url));
const indFx = fileURLToPath(new URL('../packs/industry/fixtures/', import.meta.url));

let db: TestDb;
beforeEach(async () => {
  db = await createTestDb();
});
const execSql = (text: string) => db.$client.executeMultiple(text);

const basePack = (over: Partial<ParsedPack> = {}): ParsedPack => ({
  country: 'CA',
  dataVersion: 'CA:test',
  occupations: [
    { code: '63202', title: 'Bakers', definition: 'd', exampleTitles: ['baker'], duties: 'bake' },
  ],
  wageSets: [],
  places: [],
  ...over,
});

const fakePlaces = (n: number) =>
  Array.from({ length: n }, (_, i) => ({
    id: `ca-${i}`,
    name: `Place ${i}`,
    regionCode: 'ON',
    regionName: 'Ontario',
    areaCode: null,
    areaName: null,
    population: null,
  }));

describe('buildPackSql', () => {
  it('loads into a test db and sets dataVersion', async () => {
    await execSql(buildPackSql(await parseCa(caFx, 'CA:test')).sql);
    expect(await getMeta(db, 'dataVersion:CA')).toBe('CA:test');
    expect((await db.select().from(occupation)).length).toBe(2);
    const [bakers] = await db
      .select()
      .from(wageSet)
      .where(sql`occupation_code = '63202'`);
    expect(bakers!.dataVersion).toBe('CA:test');
    expect(bakers!.rows.length).toBeGreaterThan(5);
  });
  it('places are searchable after loading, accents folded', async () => {
    await execSql(buildPackSql(await parseCa(caFx, 'CA:test')).sql);
    const rows = await db.all<{ name: string }>(
      sql`select p.name from place_fts f join place p on p.n = f.rowid where place_fts match 'montr*'`,
    );
    expect(rows.map((r) => r.name)).toEqual(['Montréal']);
  });
  it('replaces the country on reload instead of duplicating', async () => {
    const { sql: text } = buildPackSql(await parseCa(caFx, 'CA:test'));
    await execSql(text);
    await execSql(text);
    expect((await db.select().from(place)).length).toBe(4);
  });
  it('counts inserted rows plus one FTS row per place', () => {
    const { rowWrites } = buildPackSql(basePack({ places: fakePlaces(10) }));
    // 1 occupation + 10 places + 10 FTS rows + 1 meta row
    expect(rowWrites).toBe(22);
  });
  it('refuses packs over the write budget', () => {
    const places = fakePlaces(Math.ceil(MAX_ROW_WRITES / 2) + 1);
    expect(() => buildPackSql(basePack({ places }))).toThrow(/write budget/);
  });
  it('escapes quotes in text', async () => {
    const pack = basePack();
    pack.occupations[0]!.title = "Baker's helper";
    pack.occupations[0]!.exampleTitles = ['baker\'s "aide"'];
    await execSql(buildPackSql(pack).sql);
    const [row] = await db.select().from(occupation);
    expect(row!.title).toBe("Baker's helper");
    expect(row!.exampleTitles).toEqual(['baker\'s "aide"']);
  });
});

describe('buildIndustrySql', () => {
  it('loads the industry list', async () => {
    const { sql: text, rowWrites } = buildIndustrySql(parseIndustry(indFx), 'NAICS:2022-v1');
    await execSql(text);
    expect(rowWrites).toBe(4);
    expect(await getMeta(db, 'dataVersion:industry')).toBe('NAICS:2022-v1');
  });
});
