import { copyFileSync, existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { beforeAll, describe, expect, it } from 'vite-plus/test';
import { buildPackSql } from '../../load/build-sql.ts';
import type { ParsedPack } from '../types.ts';
import { GB_FILES, parseGb, placeName } from './parse.ts';

// The regional rows are real ASHE 2026 rows; the national (Table 14) rows are illustrative.
const fx = fileURLToPath(new URL('./fixtures/', import.meta.url));
let p: ParsedPack;
beforeAll(async () => {
  p = await parseGb(fx, 'GB:test');
});

const set = (code: string) => p.wageSets.find((w) => w.occupationCode === code)?.set;
const levels = (code: string) => set(code)!.rows.map((r) => [r.geoLevel, r.geoCode]);
const row = (code: string, geoCode: string) => set(code)!.rows.find((r) => r.geoCode === geoCode)!;
const place = (name: string) => p.places.find((pl) => pl.name === name);

describe('parseGb occupations', () => {
  it('SOC 2020 4-digit codes', () => {
    expect(p.occupations.map((o) => o.code)).toEqual(['1112', '5432', '6221']);
  });
  it('description, tasks and related job titles', () => {
    const bakers = p.occupations.find((o) => o.code === '5432')!;
    expect(bakers.title).toBe('Bakers and flour confectioners');
    expect(bakers.definition).toMatch(/^Bakers and flour confectioners prepare/);
    expect(bakers.exampleTitles).toEqual(['Baker', 'Baker’s assistant', 'Cake decorator']);
    expect(bakers.duties).toBe(
      'weighs ingredients according to recipe; mixes ingredients using hand or machine to obtain dough or batter; bakes dough in oven',
    );
  });
});

describe('parseGb wages', () => {
  it('levels: UK national, regions by ONS code, no area', () => {
    expect(levels('5432')).toEqual([
      ['national', 'GB'],
      ['region', 'E12000003'],
      ['region', 'E12000007'],
    ]);
  });
  it('"East" is the East of England', () => {
    expect(row('6221', 'E12000006')).toMatchObject({
      geoName: 'East of England',
      low: 11.44,
      median: 12.6,
      high: 16.1,
      average: 13.4,
      isAnnual: false,
    });
  });
  it('suppressed "x" → null', () => {
    expect(row('5432', 'E12000003')).toMatchObject({ median: null, average: 13.97, low: null });
  });
  it('a row with nothing published is dropped, and so is an occupation with no rows', () => {
    expect(set('1112')).toBeUndefined();
  });
  it('source and period', () => {
    expect(set('5432')).toMatchObject({ source: 'ONS ASHE', refPeriod: '2026 (provisional)' });
  });
  it('without the national table, regions only', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'gb-'));
    for (const f of [`${GB_FILES.wages}.csv`, `${GB_FILES.soc}.csv`, `${GB_FILES.places}.csv`]) {
      copyFileSync(join(fx, f), join(dir, f));
    }
    try {
      const regional = await parseGb(dir, 'GB:test');
      const rows = regional.wageSets.find((w) => w.occupationCode === '5432')!.set.rows;
      expect(rows.map((r) => r.geoLevel)).toEqual(['region', 'region']);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});

describe('parseGb places', () => {
  it('places map to region', () => {
    expect(place('Leeds')).toMatchObject({
      id: 'gb-E63000784',
      regionCode: 'E12000003',
      regionName: 'Yorkshire and The Humber',
      areaCode: null,
      population: null,
    });
  });
  it('a built-up area split across councils is listed once', () => {
    expect(p.places.filter((pl) => pl.name === 'Glasgow')).toHaveLength(1);
    expect(place('Glasgow')).toMatchObject({ regionCode: 'S92000003' });
    expect(place('Richmond upon Thames')).toMatchObject({ regionCode: 'E12000007' });
  });
  it('English region from the electoral region, not the index region column (wrong for Bristol)', () => {
    expect(place('Bristol')).toMatchObject({ regionCode: 'E12000009', regionName: 'South West' });
  });
  it('Wales and Scotland by country', () => {
    expect(place('Cardiff')).toMatchObject({ regionCode: 'W92000004', regionName: 'Wales' });
  });
  it('London and the Northern Ireland cities are added', () => {
    expect(place('London')).toMatchObject({ id: 'gb-london', regionCode: 'E12000007' });
    expect(place('Belfast')).toMatchObject({ regionCode: 'N92000002' });
  });
  it('only built-up areas, no localities', () => {
    expect(place('Headingley')).toBeUndefined();
    expect(place("A' Chill")).toBeUndefined();
  });
  it('drops a disambiguation that repeats the name', () => {
    expect(placeName('Newport (Newport)')).toBe('Newport');
    expect(placeName('Newport (East Riding of Yorkshire)')).toBe(
      'Newport (East Riding of Yorkshire)',
    );
  });
});

const raw = fileURLToPath(new URL('../../../../peng-data-raw/gb/', import.meta.url));
describe.skipIf(!existsSync(`${raw}${GB_FILES.wages}.xlsx`))('the real UK files', () => {
  let real: ParsedPack;
  beforeAll(async () => {
    real = await parseGb(raw, 'GB:check');
  }, 600_000);
  it('pack stays under the write budget', () => {
    expect(buildPackSql(real).rowWrites).toBeLessThanOrEqual(90_000);
  });
  it('every SOC 2020 unit group and the 11 ASHE regions', () => {
    expect(real.occupations).toHaveLength(412);
    const regions = new Set(real.wageSets.flatMap((w) => w.set.rows.map((r) => r.geoCode)));
    for (const code of ['E12000001', 'E12000006', 'E12000009', 'W92000004', 'S92000003']) {
      expect(regions).toContain(code);
    }
  });
  it.skipIf(!existsSync(`${raw}${GB_FILES.nationalWages}.xlsx`))(
    'UK-wide rows from Table 14 come first',
    () => {
      const bakers = real.wageSets.find((w) => w.occupationCode === '5432')!.set.rows;
      expect(bakers[0]).toMatchObject({
        geoLevel: 'national',
        geoCode: 'GB',
        low: 12.71,
        median: 14.01,
        high: null,
        average: 14.91,
      });
      const national = real.wageSets.filter((w) => w.set.rows[0]?.geoLevel === 'national');
      expect(national.length).toBeGreaterThan(400);
    },
  );
  it('cities land in their own regions', () => {
    const region = (name: string) => real.places.find((pl) => pl.name === name)?.regionCode;
    expect(region('Leeds')).toBe('E12000003');
    expect(region('Bristol')).toBe('E12000009');
    expect(region('York')).toBe('E12000003');
    expect(region('Leicester')).toBe('E12000004');
    expect(region('Newcastle upon Tyne')).toBe('E12000001');
    expect(region('Norwich')).toBe('E12000006');
  });
});
