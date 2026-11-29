import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { COUNTRIES, type WageRow, type WageSet } from '@peng/shared';
import { clean, num, streamCsv } from '../csv.ts';
import { readTable } from '../table.ts';
import type { ParsedOccupation, ParsedPack, ParsedPlace } from '../types.ts';

/**
 * File names inside the United Kingdom raw-data folder, without extension: each may be the original `.xlsx` or
 * a `.csv` with the same columns (the test fixtures). See scripts/SOURCES.md.
 */
export const GB_FILES = {
  /** ASHE 2026 provisional, Table 15.6a: hourly pay excluding overtime by work region and SOC 2020 unit group. */
  wages: 'ashe-table15-6a-2026',
  /** Optional. ASHE 2026 provisional, Table 14.6a: the same for the whole UK. */
  nationalWages: 'ashe-table14-6a-2026',
  /** ONS SOC 2020 Volume 1: structure and descriptions of unit groups. */
  soc: 'soc2020-volume1',
  /** ONS Index of Place Names in Great Britain, May 2024 (CSV, Latin-1). */
  places: 'IPN_GB_2024',
} as const;

export const GB_SOURCE = 'ONS ASHE';
export const GB_REF_PERIOD = '2026 (provisional)';
const REGIONS = COUNTRIES.GB.regions;

/** ASHE region names → ONS codes. ASHE says "East" for the East of England. */
const REGION_BY_NAME: Record<string, string> = {
  ...Object.fromEntries(Object.entries(REGIONS).map(([code, name]) => [name, code])),
  East: 'E12000006',
};
const COUNTRY_REGION: Record<string, string> = { Wales: 'W92000004', Scotland: 'S92000003' };

/**
 * Places the Index of Place Names does not give as built-up areas: London as a whole (the 2022 built-up areas
 * split it by borough), and the six cities of Northern Ireland, which the GB-only index leaves out.
 */
const EXTRA_PLACES: ParsedPlace[] = [
  ['london', 'London', 'E12000007'],
  ['ni-belfast', 'Belfast', 'N92000002'],
  ['ni-derry', 'Derry / Londonderry', 'N92000002'],
  ['ni-lisburn', 'Lisburn', 'N92000002'],
  ['ni-newry', 'Newry', 'N92000002'],
  ['ni-armagh', 'Armagh', 'N92000002'],
  ['ni-bangor', 'Bangor (Northern Ireland)', 'N92000002'],
].map(([id, name, region]) => ({
  id: `gb-${id}`,
  name: name!,
  regionCode: region!,
  regionName: REGIONS[region!]!,
  areaCode: null,
  areaName: null,
  population: null,
}));

function file(dir: string, stem: string): string | null {
  for (const ext of ['.xlsx', '.csv']) {
    const path = join(dir, stem + ext);
    if (existsSync(path)) return path;
  }
  return null;
}
function required(dir: string, stem: string): string {
  const path = file(dir, stem);
  if (!path) throw new Error(`Missing ${stem}.xlsx (or .csv) in ${dir}. See scripts/SOURCES.md.`);
  return path;
}

/** "~ weighs ingredients\n~ mixes …" → ["weighs ingredients", "mixes …"]. */
const tildeList = (s: string | undefined) =>
  (s ?? '')
    .split('~')
    .map((t) => clean(t))
    .filter((t) => t && t !== '<blank>');

/** SOC 2020 unit groups with description, tasks and related job titles. */
export async function parseGbOccupations(dir: string): Promise<ParsedOccupation[]> {
  const out: ParsedOccupation[] = [];
  for await (const r of readTable(required(dir, GB_FILES.soc), 'UNIQUE ID')) {
    const code = clean(r['SOC2020 Unit Group']);
    if (!/^\d{4}$/.test(code)) continue;
    out.push({
      code,
      title: clean(r['SOC2020 Group Title']),
      definition: clean(r['Group Description']),
      exampleTitles: tildeList(r['Related Job Titles']),
      duties: tildeList(r['Tasks']).join('; '),
    });
  }
  return out;
}

/** ASHE marks suppressed cells "x" (and ".." or ":" in older tables); all become null. */
const cell = (s: string | undefined) => num(clean(s).replace(/,/g, ''));
const socCode = (s: string | undefined) => clean(s).replace(/^'/, '');

function values(r: Record<string, string>) {
  return {
    low: cell(r['10']),
    median: cell(r['Median']),
    high: cell(r['90']),
    average: cell(r['Mean']),
  };
}

async function parseWages(dir: string): Promise<{ occupationCode: string; set: WageSet }[]> {
  const byCode = new Map<string, WageRow[]>();
  const add = (
    code: string,
    geo: Pick<WageRow, 'geoLevel' | 'geoCode' | 'geoName'>,
    r: Record<string, string>,
  ) => {
    const v = values(r);
    if (v.median === null && v.average === null) return;
    const rows = byCode.get(code) ?? [];
    rows.push({ ...geo, ...v, isAnnual: false, comment: null, source: null, refPeriod: null });
    byCode.set(code, rows);
  };

  const national = file(dir, GB_FILES.nationalWages);
  if (national) {
    for await (const r of readTable(national, 'Description')) {
      const code = socCode(r['Code']);
      if (/^\d{4}$/.test(code))
        add(code, { geoLevel: 'national', geoCode: 'GB', geoName: 'United Kingdom' }, r);
    }
  }
  for await (const r of readTable(required(dir, GB_FILES.wages), 'Description')) {
    const code = socCode(r['Code']);
    if (!/^\d{4}$/.test(code)) continue; // footnotes
    const regionName = clean(r['Description']).split(',')[0]!;
    const region = REGION_BY_NAME[regionName];
    if (!region) continue;
    add(code, { geoLevel: 'region', geoCode: region, geoName: REGIONS[region]! }, r);
  }

  return [...byCode].map(([occupationCode, rows]) => ({
    occupationCode,
    set: { source: GB_SOURCE, refPeriod: GB_REF_PERIOD, rows },
  }));
}

/** "Newport (Newport)" → "Newport"; a disambiguation naming another place stays. */
export function placeName(name: string): string {
  const n = clean(name);
  const m = /^(.*) \((.*)\)$/.exec(n);
  return m && m[1] === m[2] ? m[1]! : n;
}

/**
 * Built-up areas (2022) from the Index of Place Names, one per area code. The index gives the English region only
 * on locality rows, so each council's region is learned from those, and a built-up area takes its council's.
 */
async function parsePlaces(dir: string): Promise<ParsedPlace[]> {
  const ladRegion = new Map<string, string>();
  const buas = new Map<string, { name: string; country: string; lads: string[] }>();
  for await (const r of streamCsv(required(dir, GB_FILES.places), 'latin1')) {
    const lad = clean(r['lad23cd']);
    const rgn = clean(r['rgn23cd']);
    if (/^E12\d{6}$/.test(rgn) && lad) ladRegion.set(lad, rgn);
    if (clean(r['descnm']) !== 'BUA') continue;
    const bua = clean(r['bua22cd']);
    if (!/^[EWS]\d{8}$/.test(bua)) continue;
    const b = buas.get(bua) ?? {
      name: placeName(r['place23nm']!),
      country: clean(r['ctry23nm']),
      lads: [],
    };
    b.lads.push(lad);
    buas.set(bua, b);
  }

  const places: ParsedPlace[] = [];
  for (const [bua, b] of buas) {
    const region =
      COUNTRY_REGION[b.country] ?? b.lads.map((l) => ladRegion.get(l)).find((x) => x !== undefined);
    if (!region || !b.name) continue;
    places.push({
      id: `gb-${bua}`,
      name: b.name,
      regionCode: region,
      regionName: REGIONS[region]!,
      areaCode: null,
      areaName: null,
      population: null,
    });
  }
  return [...places, ...EXTRA_PLACES];
}

/** Parse the United Kingdom pack from the raw files in `dir` (names in `GB_FILES`). */
export async function parseGb(dir: string, dataVersion: string): Promise<ParsedPack> {
  return {
    country: 'GB',
    dataVersion,
    occupations: await parseGbOccupations(dir),
    wageSets: await parseWages(dir),
    places: await parsePlaces(dir),
  };
}
