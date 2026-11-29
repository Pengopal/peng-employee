import { fileURLToPath } from 'node:url';
import { beforeAll, describe, expect, it } from 'vite-plus/test';
import type { ParsedPack } from '../types.ts';
import { englishName, parseCa } from './parse.ts';

const fx = fileURLToPath(new URL('./fixtures/', import.meta.url));
let p: ParsedPack;
beforeAll(async () => {
  p = await parseCa(fx, 'CA:test');
});

const set = (code: string) => p.wageSets.find((w) => w.occupationCode === code)!.set;
const levels = (code: string) => set(code).rows.map((r) => [r.geoLevel, r.geoCode]);

describe('parseCa occupations', () => {
  it('level-5 only', () => {
    expect(p.occupations.map((o) => o.code).sort()).toEqual(['00010', '63202']);
  });
  it('uses illustrative examples as example titles', () => {
    const bakers = p.occupations.find((o) => o.code === '63202')!;
    expect(bakers.exampleTitles).toEqual(['baker', 'baker apprentice', 'bakery supervisor']);
  });
  it('joins main duties, one per line, without the intro line', () => {
    const bakers = p.occupations.find((o) => o.code === '63202')!;
    const lines = bakers.duties.split('\n');
    expect(lines).toHaveLength(2);
    expect(lines[0]).toMatch(/^Prepare dough/);
    expect(bakers.definition).toMatch(/^Bakers prepare bread/);
  });
});

describe('parseCa wages', () => {
  it('ER00 national, ER+2 region (province code), ER+4 area', () => {
    expect(levels('63202')).toEqual(
      expect.arrayContaining([
        ['national', 'CA'],
        ['region', 'NS'],
        ['area', '1210'],
        ['area', '1250'],
        ['region', 'QC'],
        ['area', '2440'],
      ]),
    );
  });
  it('a single-region province (PEI, Yukon) also gets a region row', () => {
    expect(levels('63202')).toEqual(
      expect.arrayContaining([
        ['area', '1110'],
        ['region', 'PE'],
        ['area', '6010'],
        ['region', 'YT'],
      ]),
    );
  });
  it('blank low/high → null, numbers parsed', () => {
    const nl = set('00010').rows.find((r) => r.geoCode === 'NL')!;
    expect(nl.low).toBeNull();
    expect(nl.median).toBe(99000);
  });
  it('drops rows with no published numbers', () => {
    expect(levels('00010')).not.toContainEqual(['area', '1010']);
  });
  it('reads the annual flag and the comment', () => {
    const nat = set('00010').rows.find((r) => r.geoLevel === 'national')!;
    expect(nat.isAnnual).toBe(true);
    expect(nat.comment).toMatch(/annual rate/);
  });
  it('names the survey behind each row', () => {
    const r = set('63202').rows.find((x) => x.geoCode === '1210')!;
    expect(r.source).toBe('Job Bank (Labour Force Survey)');
    expect(r.refPeriod).toBe('2024-2025');
    expect(set('63202').source).toBe('Job Bank');
  });
  it('one wageSet per occupation', () => {
    expect(new Set(p.wageSets.map((w) => w.occupationCode)).size).toBe(p.wageSets.length);
  });
});

describe('parseCa places', () => {
  it('one place per census subdivision with province, economic region and population', () => {
    expect(p.places.find((x) => x.name === 'Halifax')).toEqual({
      id: 'ca-1209034',
      name: 'Halifax',
      regionCode: 'NS',
      regionName: 'Nova Scotia',
      areaCode: '1250',
      areaName: 'Halifax',
      population: 680,
    });
  });
  it('decodes accented names from the Latin-1 file', () => {
    expect(p.places.map((x) => x.name)).toContain('Montréal');
  });
  it('maps territories', () => {
    expect(p.places.find((x) => x.name === 'Whitehorse')).toMatchObject({
      regionCode: 'YT',
      areaCode: '6010',
    });
  });
});

describe('englishName', () => {
  it('keeps the English half of a bilingual census name', () => {
    expect(englishName('Northeast / Nord-est')).toBe('Northeast');
    expect(englishName('Montréal')).toBe('Montréal');
  });
});
