import { describe, expect, it } from 'vite-plus/test';
import { pickWage, type WageRow, type WageSet } from './wage.ts';

const row = (geoLevel: WageRow['geoLevel'], geoCode: string, median: number | null): WageRow => ({
  geoLevel,
  geoCode,
  geoName: geoCode,
  low: null,
  median,
  high: null,
  average: null,
  isAnnual: false,
  comment: null,
  source: null,
  refPeriod: null,
});

const nat = row('national', 'CA', 20);
const reg = row('region', 'NS', 21);
const area = row('area', '1210', 22);
const set = (rows: WageRow[]): WageSet => ({ source: 'Job Bank', refPeriod: '2025', rows });
const w = { areaCode: '1210', regionCode: 'NS' };

describe('pickWage', () => {
  it('prefers area', () => {
    expect(pickWage(set([nat, reg, area]), w)!.geoLevel).toBe('area');
  });
  it('skips area with no median and no average', () => {
    const empty = { ...area, median: null, average: null };
    expect(pickWage(set([nat, reg, empty]), w)!.geoLevel).toBe('region');
  });
  it('uses an area row that only has an average', () => {
    const avgOnly = { ...area, median: null, average: 23 };
    expect(pickWage(set([nat, reg, avgOnly]), w)!.average).toBe(23);
  });
  it('ignores rows for other areas and regions', () => {
    const rows = [nat, row('region', 'ON', 30), row('area', '0535', 31)];
    expect(pickWage(set(rows), w)!.geoLevel).toBe('national');
  });
  it('uses the region when there is no area code (UK)', () => {
    expect(pickWage(set([nat, reg]), { areaCode: null, regionCode: 'NS' })!.geoLevel).toBe(
      'region',
    );
  });
  it('falls back to national', () => {
    expect(pickWage(set([nat]), w)!.geoLevel).toBe('national');
  });
  it('null set → null', () => {
    expect(pickWage(null, w)).toBeNull();
  });
  it('no usable row → null', () => {
    expect(pickWage(set([{ ...nat, median: null }]), w)).toBeNull();
  });
  it('row source and period override the set', () => {
    const lfs = { ...nat, source: 'Job Bank (Labour Force Survey)', refPeriod: '2024-2025' };
    const wage = pickWage(set([lfs]), w)!;
    expect(wage.source).toBe('Job Bank (Labour Force Survey)');
    expect(wage.refPeriod).toBe('2024-2025');
  });
  it('carries source and refPeriod', () => {
    const wage = pickWage(set([nat]), w)!;
    expect(wage.source).toBe('Job Bank');
    expect(wage.refPeriod).toBe('2025');
  });
});
