import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { COUNTRIES, type WageRow, type WageSet } from '@peng/shared';
import { clean, num } from '../csv.ts';
import { readTable } from '../table.ts';
import type { ParsedOccupation, ParsedPack, ParsedPlace } from '../types.ts';

/**
 * File names inside the United States raw-data folder, without extension: each may be the original
 * `.xlsx` or a `.csv` with the same columns (the test fixtures). See scripts/SOURCES.md.
 */
export const US_FILES = {
  /** BLS OEWS May 2025, all data (unzipped from oesm25all.zip). */
  wages: 'all_data_M_2025',
  /** BLS SOC 2018 definitions. */
  soc: 'soc_2018_definitions',
  /** OMB CBSA delineation, July 2023 (list 1). */
  cbsa: 'list1_2023',
  /** Census Bureau city and town population estimates, vintage 2025. */
  places: 'sub-est2025',
} as const;

export const US_SOURCE = 'BLS OEWS';
export const US_REF_PERIOD = 'May 2025';
const MIN_POPULATION = 2500;

/** State FIPS code → USPS code (50 states and DC). */
const FIPS_TO_USPS: Record<string, string> = {
  '01': 'AL', '02': 'AK', '04': 'AZ', '05': 'AR', '06': 'CA', '08': 'CO', '09': 'CT', '10': 'DE',
  '11': 'DC', '12': 'FL', '13': 'GA', '15': 'HI', '16': 'ID', '17': 'IL', '18': 'IN', '19': 'IA',
  '20': 'KS', '21': 'KY', '22': 'LA', '23': 'ME', '24': 'MD', '25': 'MA', '26': 'MI', '27': 'MN',
  '28': 'MS', '29': 'MO', '30': 'MT', '31': 'NE', '32': 'NV', '33': 'NH', '34': 'NJ', '35': 'NM',
  '36': 'NY', '37': 'NC', '38': 'ND', '39': 'OH', '40': 'OK', '41': 'OR', '42': 'PA', '44': 'RI',
  '45': 'SC', '46': 'SD', '47': 'TN', '48': 'TX', '49': 'UT', '50': 'VT', '51': 'VA', '53': 'WA',
  '54': 'WV', '55': 'WI', '56': 'WY',
}; // prettier-ignore

function file(dir: string, stem: string): string {
  for (const ext of ['.xlsx', '.csv']) {
    const path = join(dir, stem + ext);
    if (existsSync(path)) return path;
  }
  throw new Error(`Missing ${stem}.xlsx (or .csv) in ${dir}. See scripts/SOURCES.md.`);
}

const pad = (s: string, n: number) => clean(s).padStart(n, '0');

/** "Austin city" → "Austin": drops the legal form Census appends to every incorporated place. */
export function placeName(name: string): string {
  return clean(name)
    .replace(/ \(balance\)$/, '')
    .replace(
      / (city and borough|metropolitan government|metro government|consolidated government|unified government|urban county|municipality|borough|city|town|village|township|plantation|corporation)$/,
      '',
    );
}

/** SOC 2018 detailed occupations (title and definition; the SOC file has no example titles or duties). */
export async function parseUsOccupations(dir: string): Promise<ParsedOccupation[]> {
  const out: ParsedOccupation[] = [];
  for await (const r of readTable(file(dir, US_FILES.soc), 'SOC Group')) {
    const code = clean(r['SOC Code']);
    if (clean(r['SOC Group']) !== 'Detailed' || !/^\d{2}-\d{4}$/.test(code)) continue;
    out.push({
      code,
      title: clean(r['SOC Title']),
      definition: clean(r['SOC Definition']),
      exampleTitles: [],
      duties: '',
    });
  }
  return out;
}

/** OEWS suppresses cells with "*" (too few responses) and tops them out with "#"; both become null. */
const cell = (s: string | undefined) => num(clean(s).replace(/,/g, ''));

async function parseWages(dir: string): Promise<{
  wageSets: { occupationCode: string; set: WageSet }[];
  areaCodes: Set<string>;
}> {
  const byCode = new Map<string, WageRow[]>();
  const areaCodes = new Set<string>();
  for await (const r of readTable(file(dir, US_FILES.wages), 'AREA')) {
    if (clean(r['I_GROUP']) !== 'cross-industry' || clean(r['O_GROUP']) !== 'detailed') continue;
    const code = clean(r['OCC_CODE']);
    if (!/^\d{2}-\d{4}$/.test(code)) continue;

    const type = clean(r['AREA_TYPE']);
    const state = clean(r['PRIM_STATE']);
    let geo: Pick<WageRow, 'geoLevel' | 'geoCode' | 'geoName'>;
    if (type === '1') geo = { geoLevel: 'national', geoCode: 'US', geoName: 'United States' };
    else if (type === '2' && COUNTRIES.US.regions[state])
      geo = { geoLevel: 'region', geoCode: state, geoName: COUNTRIES.US.regions[state] };
    else if (type === '4' && /^\d{5}$/.test(clean(r['AREA'])))
      geo = { geoLevel: 'area', geoCode: clean(r['AREA']), geoName: clean(r['AREA_TITLE']) };
    else continue; // territories (3) and nonmetropolitan areas (6)

    const hourly = {
      low: cell(r['H_PCT10']),
      median: cell(r['H_MEDIAN']),
      high: cell(r['H_PCT90']),
      average: cell(r['H_MEAN']),
    };
    const annual = {
      low: cell(r['A_PCT10']),
      median: cell(r['A_MEDIAN']),
      high: cell(r['A_PCT90']),
      average: cell(r['A_MEAN']),
    };
    const isAnnual = Object.values(hourly).every((v) => v === null);
    const values = isAnnual ? annual : hourly;
    if (values.median === null && values.average === null) continue;

    if (geo.geoLevel === 'area') areaCodes.add(geo.geoCode);
    const rows = byCode.get(code) ?? [];
    rows.push({ ...geo, ...values, isAnnual, comment: null, source: null, refPeriod: null });
    byCode.set(code, rows);
  }
  const order = { national: 0, region: 1, area: 2 } as const;
  const wageSets = [...byCode].map(([occupationCode, rows]) => ({
    occupationCode,
    set: {
      source: US_SOURCE,
      refPeriod: US_REF_PERIOD,
      rows: rows.sort((a, b) => order[a.geoLevel] - order[b.geoLevel]),
    },
  }));
  return { wageSets, areaCodes };
}

/** County (state + county FIPS) → metropolitan CBSA. Micropolitan areas have no OEWS wages of their own. */
async function parseCbsas(dir: string): Promise<Map<string, { code: string; title: string }>> {
  const byCounty = new Map<string, { code: string; title: string }>();
  for await (const r of readTable(file(dir, US_FILES.cbsa), 'CBSA Code')) {
    if (clean(r['Metropolitan/Micropolitan Statistical Area']) !== 'Metropolitan Statistical Area')
      continue;
    const county = pad(r['FIPS State Code']!, 2) + pad(r['FIPS County Code']!, 3);
    byCounty.set(county, { code: clean(r['CBSA Code']), title: clean(r['CBSA Title']) });
  }
  return byCounty;
}

/**
 * Incorporated places of 2,500 people or more. Each place takes the county holding most of its people,
 * and through it the metro area, but only one OEWS publishes wages for.
 */
async function parsePlaces(dir: string, areaCodes: Set<string>): Promise<ParsedPlace[]> {
  const cbsas = await parseCbsas(dir);
  const totals = new Map<string, { name: string; state: string; population: number }>();
  const counties = new Map<string, { county: string; population: number }>();
  // Hawaii has no incorporated places; its counties stand in for them (Honolulu, Maui, Hilo's Hawaii County).
  const countyRows: {
    id: string;
    name: string;
    state: string;
    county: string;
    population: number;
  }[] = [];
  for await (const r of readTable(file(dir, US_FILES.places), 'SUMLEV')) {
    const level = clean(r['SUMLEV']);
    const state = pad(r['STATE']!, 2);
    const id = state + pad(r['PLACE']!, 5);
    const population = num(r['POPESTIMATE2025']) ?? 0;
    if (level === '162') {
      totals.set(id, { name: placeName(r['NAME']!), state, population });
    } else if (level === '050') {
      const county = state + pad(r['COUNTY']!, 3);
      countyRows.push({
        id: `${county}c`,
        name: placeName(r['NAME']!).replace(/ County$/, ''),
        state,
        county,
        population,
      });
    } else if (level === '157') {
      const best = counties.get(id);
      if (!best || population > best.population) {
        counties.set(id, { county: state + pad(r['COUNTY']!, 3), population });
      }
    }
  }

  const statesWithPlaces = new Set([...totals.values()].map((t) => t.state));
  for (const c of countyRows) {
    if (statesWithPlaces.has(c.state)) continue;
    totals.set(c.id, { name: c.name, state: c.state, population: c.population });
    counties.set(c.id, { county: c.county, population: c.population });
  }

  const places: ParsedPlace[] = [];
  for (const [id, t] of totals) {
    const usps = FIPS_TO_USPS[t.state];
    if (!usps || t.population < MIN_POPULATION || !t.name) continue;
    const cbsa = cbsas.get(counties.get(id)?.county ?? '');
    const area = cbsa && areaCodes.has(cbsa.code) ? cbsa : null;
    places.push({
      id: `us-${id}`,
      name: t.name,
      regionCode: usps,
      regionName: COUNTRIES.US.regions[usps] ?? usps,
      areaCode: area?.code ?? null,
      areaName: area?.title ?? null,
      population: t.population,
    });
  }
  return places;
}

/** Parse the United States pack from the raw files in `dir` (names in `US_FILES`). */
export async function parseUs(dir: string, dataVersion: string): Promise<ParsedPack> {
  const { wageSets, areaCodes } = await parseWages(dir);
  return {
    country: 'US',
    dataVersion,
    occupations: await parseUsOccupations(dir),
    wageSets,
    places: await parsePlaces(dir, areaCodes),
  };
}
