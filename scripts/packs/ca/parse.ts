import { join } from 'node:path';
import { COUNTRIES, PRUID_TO_PROVINCE, type WageRow, type WageSet } from '@peng/shared';
import { clean, num, readCsv, streamCsv } from '../csv.ts';
import type { ParsedOccupation, ParsedPack, ParsedPlace } from '../types.ts';

/** File names inside the Canada raw-data folder. See scripts/SOURCES.md. */
export const CA_FILES = {
  nocStructure: 'noc-2021-structure.csv',
  nocElements: 'noc-2021-elements.csv',
  wages: 'jobbank-wages.csv',
  geo: '2021_92-151_X.csv',
} as const;

/** The English half of a bilingual economic region name ("Northeast / Nord-est" → "Northeast"). Town names stay bilingual so either half can be searched. */
export function englishName(name: string): string {
  return name.split(' / ')[0]!.trim();
}

/** Job Bank's `prov` column uses a few non-standard codes. */
const JOB_BANK_PROV: Record<string, string> = { PEI: 'PE', YK: 'YT', NWT: 'NT' };
const MAX_EXAMPLE_TITLES = 8;

export function parseCaOccupations(dir: string): ParsedOccupation[] {
  const examples = new Map<string, { illustrative: string[]; all: string[] }>();
  const duties = new Map<string, string[]>();
  for (const r of readCsv(join(dir, CA_FILES.nocElements))) {
    const code = clean(r['Code - NOC 2021 V1.0']);
    const type = clean(r['Element Type Label English']);
    const text = clean(r['Element Description English']);
    if (!/^\d{5}$/.test(code) || !text) continue;
    if (type === 'Main duties') {
      // Skip the intro line ("This group performs some or all of the following duties:").
      if (!/the following duties:$/i.test(text)) {
        duties.set(code, [...(duties.get(code) ?? []), text]);
      }
    } else if (type === 'Illustrative example(s)' || type === 'All examples') {
      const e = examples.get(code) ?? { illustrative: [], all: [] };
      (type === 'All examples' ? e.all : e.illustrative).push(text);
      examples.set(code, e);
    }
  }

  return readCsv(join(dir, CA_FILES.nocStructure))
    .filter((r) => clean(r['Level']) === '5')
    .map((r) => {
      const code = clean(r['Code - NOC 2021 V1.0']);
      const e = examples.get(code);
      const titles = e?.illustrative.length ? e.illustrative : (e?.all ?? []);
      return {
        code,
        title: clean(r['Class title']),
        definition: clean(r['Class definition']),
        exampleTitles: [...new Set(titles)].slice(0, MAX_EXAMPLE_TITLES),
        duties: (duties.get(code) ?? []).join('\n'),
      };
    });
}

/** Job Bank ER code → wage level: ER00 national, ER + 2-digit province UID region, ER + 4 digits area. */
function geoOf(erCode: string, prov: string): Pick<WageRow, 'geoLevel' | 'geoCode'> | null {
  const digits = erCode.replace(/^ER/, '');
  if (digits === '00') return { geoLevel: 'national', geoCode: 'CA' };
  if (/^\d{2}$/.test(digits)) {
    const province = PRUID_TO_PROVINCE[Number(digits)];
    return province ? { geoLevel: 'region', geoCode: province } : null;
  }
  if (/^\d{4}$/.test(digits) && prov) return { geoLevel: 'area', geoCode: digits };
  return null;
}

function parseWages(dir: string): { occupationCode: string; set: WageSet }[] {
  type Entry = { rows: WageRow[]; areasByProvince: Map<string, WageRow[]> };
  const byCode = new Map<string, Entry>();
  for (const r of readCsv(join(dir, CA_FILES.wages))) {
    const code = clean(r['NOC_CNP']).replace(/^NOC_/, '');
    const prov = JOB_BANK_PROV[clean(r['prov'])] ?? clean(r['prov']);
    const geo = geoOf(clean(r['ER_Code_Code_RE']), prov);
    if (!/^\d{5}$/.test(code) || !geo) continue;

    const low = num(r['Low_Wage_Salaire_Minium']);
    const median = num(r['Median_Wage_Salaire_Median']);
    const high = num(r['High_Wage_Salaire_Maximal']);
    const average = num(r['Average_Wage_Salaire_Moyen']);
    if (low === null && median === null && high === null && average === null) continue;

    const dataSource = clean(r['Data_Source_E']);
    const refPeriod = clean(r['Reference_Period']);
    const row: WageRow = {
      ...geo,
      geoName: clean(r['ER_Name']),
      low,
      median,
      high,
      average,
      isAnnual: clean(r['Annual_Wage_Flag_Salaire_annuel']) === '1',
      comment: clean(r['Wage_Comment_E']) || null,
      source: dataSource && dataSource !== 'NA' ? `Job Bank (${dataSource})` : null,
      refPeriod: refPeriod && refPeriod !== 'NA' ? refPeriod : null,
    };
    const entry: Entry = byCode.get(code) ?? { rows: [], areasByProvince: new Map() };
    entry.rows.push(row);
    if (geo.geoLevel === 'area') {
      entry.areasByProvince.set(prov, [...(entry.areasByProvince.get(prov) ?? []), row]);
    }
    byCode.set(code, entry);
  }

  return [...byCode].map(([occupationCode, { rows, areasByProvince }]) => {
    // PEI and the territories are a single economic region with no separate province row.
    for (const [prov, areas] of areasByProvince) {
      const hasRegion = rows.some((r) => r.geoLevel === 'region' && r.geoCode === prov);
      if (!hasRegion && areas.length === 1) {
        rows.push({
          ...areas[0]!,
          geoLevel: 'region',
          geoCode: prov,
          geoName: COUNTRIES.CA.regions[prov] ?? prov,
        });
      }
    }
    const nationalPeriod = rows.find((r) => r.geoLevel === 'national')?.refPeriod;
    return { occupationCode, set: { source: 'Job Bank', refPeriod: nationalPeriod ?? '', rows } };
  });
}

/**
 * Census subdivisions from the 2021 Geographic Attribute File (one row per dissemination block, Latin-1).
 * Each place takes the economic region holding most of its population.
 */
async function parsePlaces(dir: string): Promise<ParsedPlace[]> {
  const csds = new Map<
    string,
    { name: string; province: string; population: number; ers: Map<string, number> }
  >();
  const erNames = new Map<string, string>();
  for await (const r of streamCsv(join(dir, CA_FILES.geo), 'latin1')) {
    const uid = clean(r['CSDUID_SDRIDU']);
    const province = PRUID_TO_PROVINCE[Number(clean(r['PRUID_PRIDU']))];
    const er = clean(r['ERUID_REIDU']);
    if (!/^\d{7}$/.test(uid) || !province || !/^\d{4}$/.test(er)) continue;
    const pop = num(r['DBPOP2021_IDPOP2021']) ?? 0;
    erNames.set(er, englishName(clean(r['ERNAME_RENOM'])));
    const c = csds.get(uid) ?? {
      name: clean(r['CSDNAME_SDRNOM']),
      province,
      population: 0,
      ers: new Map(),
    };
    c.population += pop;
    c.ers.set(er, (c.ers.get(er) ?? 0) + pop);
    csds.set(uid, c);
  }

  const places: ParsedPlace[] = [];
  for (const [uid, c] of csds) {
    if (c.population <= 0) continue;
    const [er] = [...c.ers].sort((a, b) => b[1] - a[1])[0]!;
    places.push({
      id: `ca-${uid}`,
      name: c.name,
      regionCode: c.province,
      regionName: COUNTRIES.CA.regions[c.province] ?? c.province,
      areaCode: er,
      areaName: erNames.get(er) ?? null,
      population: c.population,
    });
  }
  return places;
}

/** Parse the Canada pack from the raw files in `dir` (file names in `CA_FILES`). */
export async function parseCa(dir: string, dataVersion: string): Promise<ParsedPack> {
  return {
    country: 'CA',
    dataVersion,
    occupations: parseCaOccupations(dir),
    wageSets: parseWages(dir),
    places: await parsePlaces(dir),
  };
}
