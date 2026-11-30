import { place } from '@peng/db';
import { createTestDb, type TestDb } from '@peng/db/test';
import { normalizeText } from '@peng/shared';
import { beforeEach, describe, expect, it } from 'vite-plus/test';
import { searchPlaces } from './places.ts';

const p = (
  n: number,
  name: string,
  regionCode: string,
  population: number | null,
  country = 'CA',
) => ({
  n,
  id: `${country.toLowerCase()}-${n}`,
  country,
  name,
  nameNormalized: normalizeText(name),
  regionCode,
  regionName: regionCode,
  areaCode: null,
  areaName: null,
  population,
});

let db: TestDb;
beforeEach(async () => {
  db = await createTestDb();
  await db
    .insert(place)
    .values([
      p(1, 'Halifax', 'NS', 439819),
      p(2, 'Haliburton', 'ON', 4000),
      p(3, 'Montréal', 'QC', 1762949),
      p(4, "St. John's", 'NL', 110525),
      p(5, 'Saint John', 'NB', 69895),
      p(6, 'Halifax', 'VA', 1200, 'US'),
    ]);
});

describe('searchPlaces', () => {
  it('prefix match within the country, biggest first', async () => {
    const r = await searchPlaces(db, 'CA', 'hali');
    expect(r.map((x) => x.name)).toEqual(['Halifax', 'Haliburton']);
    expect(r[0]).toEqual({
      id: 'ca-1',
      country: 'CA',
      name: 'Halifax',
      regionCode: 'NS',
      regionName: 'NS',
      areaCode: null,
      areaName: null,
    });
  });
  it('names that start with the query come first (UK places have no population)', async () => {
    await db
      .insert(place)
      .values([
        p(10, 'Carlton (Leeds)', 'E12000003', null, 'GB'),
        p(11, 'Leeds', 'E12000003', null, 'GB'),
        p(12, 'Bramley (Leeds)', 'E12000003', null, 'GB'),
      ]);
    expect((await searchPlaces(db, 'GB', 'leeds')).map((x) => x.name)).toEqual([
      'Leeds',
      'Bramley (Leeds)',
      'Carlton (Leeds)',
    ]);
  });
  it('is accent-insensitive', async () =>
    expect((await searchPlaces(db, 'CA', 'montreal'))[0]!.name).toBe('Montréal'));
  it('matches every word as a prefix', async () =>
    expect((await searchPlaces(db, 'CA', 'st jo')).map((x) => x.name)).toEqual(["St. John's"]));
  it('neutralizes FTS syntax', async () => {
    for (const q of ['hali" OR name:*', 'NEAR(hali)', '*', '"', 'hali AND -x', '^hali'])
      await expect(searchPlaces(db, 'CA', q)).resolves.toBeInstanceOf(Array);
    expect((await searchPlaces(db, 'CA', 'hali" OR name:*')).map((x) => x.name)).toEqual([]);
  });
  it('fewer than 2 usable characters → []', async () => {
    expect(await searchPlaces(db, 'CA', 'h')).toEqual([]);
    expect(await searchPlaces(db, 'CA', '!!')).toEqual([]);
  });
  it('respects the limit', async () =>
    expect(await searchPlaces(db, 'CA', 'hali', 1)).toHaveLength(1));
});
