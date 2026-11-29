import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { beforeAll, describe, expect, it } from 'vite-plus/test';
import { buildPackSql } from '../../load/build-sql.ts';
import type { ParsedPack } from '../types.ts';
import { parseUs, placeName } from './parse.ts';

const fx = fileURLToPath(new URL('./fixtures/', import.meta.url));
let p: ParsedPack;
beforeAll(async () => {
  p = await parseUs(fx, 'US:test');
});

const set = (code: string) => p.wageSets.find((w) => w.occupationCode === code)!.set;
const levels = (code: string) => set(code).rows.map((r) => [r.geoLevel, r.geoCode]);
const row = (code: string, geoCode: string) => set(code).rows.find((r) => r.geoCode === geoCode)!;

describe('parseUs occupations', () => {
  it('SOC codes are detailed NN-NNNN', () => {
    expect(p.occupations.length).toBeGreaterThan(0);
    expect(p.occupations.every((o) => /^\d{2}-\d{4}$/.test(o.code))).toBe(true);
    expect(p.occupations.map((o) => o.code)).not.toContain('11-1010');
  });
  it('keeps the title and definition', () => {
    const cooks = p.occupations.find((o) => o.code === '35-2014')!;
    expect(cooks.title).toBe('Cooks, Restaurant');
    expect(cooks.definition).toMatch(/^Prepare, season, and cook/);
  });
});

describe('parseUs wages', () => {
  it('levels: national, state→region, MSA→area', () => {
    expect(levels('35-2014')).toEqual([
      ['national', 'US'],
      ['region', 'TX'],
      ['area', '12420'],
      ['area', '46520'],
    ]);
  });
  it('cross-industry, detailed rows only (no industry rows, territories or nonmetro areas)', () => {
    expect(p.wageSets.map((w) => w.occupationCode)).not.toContain('35-0000');
    expect(row('35-2014', 'US').median).toBe(17.94);
  });
  it('10th / median / 90th percentiles and the mean, hourly', () => {
    expect(row('35-2014', '12420')).toMatchObject({
      geoName: 'Austin-Round Rock-San Marcos, TX',
      low: 14,
      median: 18.1,
      high: 23.1,
      average: 18.4,
      isAnnual: false,
    });
  });
  it('"*" and "#" → null', () => {
    expect(row('11-1011', 'US')).toMatchObject({ median: 102.88, high: null });
    expect(p.wageSets.find((w) => w.occupationCode === '11-1011')!.set.rows).toHaveLength(1);
  });
  it('annual-only occupation isAnnual', () => {
    expect(row('25-2021', 'US')).toMatchObject({
      isAnnual: true,
      low: 46330,
      median: 63670,
      high: 103320,
      average: 70740,
    });
  });
  it('source and period', () => {
    expect(set('35-2014')).toMatchObject({ source: 'BLS OEWS', refPeriod: 'May 2025' });
  });
});

describe('parseUs places', () => {
  it('places map to state + CBSA', () => {
    expect(p.places.find((pl) => pl.name === 'Austin')).toMatchObject({
      id: 'us-4805000',
      regionCode: 'TX',
      regionName: 'Texas',
      areaCode: '12420',
      areaName: 'Austin-Round Rock-San Marcos, TX',
      population: 1004235,
    });
  });
  it('a town in a micropolitan area keeps its state only', () => {
    expect(p.places.find((pl) => pl.name === 'Alice')).toMatchObject({
      regionCode: 'TX',
      areaCode: null,
    });
  });
  it('a state with no incorporated places (Hawaii) lists its counties instead', () => {
    expect(p.places.find((pl) => pl.name === 'Honolulu')).toMatchObject({
      id: 'us-15003c',
      regionCode: 'HI',
      areaCode: '46520',
    });
    expect(p.places.map((pl) => pl.name)).not.toContain('Kalawao');
  });
  it('drops places under 2,500 people', () => {
    expect(p.places.map((pl) => pl.name)).not.toContain('Tinyville');
  });
  it('strips the legal suffix from names', () => {
    expect(placeName('Austin city')).toBe('Austin');
    expect(placeName('Nashville-Davidson metropolitan government (balance)')).toBe(
      'Nashville-Davidson',
    );
    expect(placeName('Winston-Salem city')).toBe('Winston-Salem');
    expect(placeName('Carson City')).toBe('Carson City');
  });
});

const raw = fileURLToPath(new URL('../../../../peng-data-raw/us/', import.meta.url));
describe.skipIf(!existsSync(`${raw}all_data_M_2025.xlsx`))('the real US files', () => {
  it('pack stays under the write budget and every wage set fits one D1 statement', async () => {
    const real = await parseUs(raw, 'US:check');
    const { rowWrites } = buildPackSql(real);
    expect(rowWrites).toBeLessThanOrEqual(90_000);
    const biggest = Math.max(...real.wageSets.map((w) => JSON.stringify(w.set.rows).length));
    expect(biggest).toBeLessThan(90_000);
  }, 600_000);
});
