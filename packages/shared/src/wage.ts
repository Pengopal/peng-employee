import type { GeoLevel, WageInfo } from './schemas.ts';

/** One wage row for an occupation at one geography, as stored by the country packs. */
export interface WageRow {
  geoLevel: GeoLevel;
  geoCode: string;
  geoName: string;
  low: number | null;
  median: number | null;
  high: number | null;
  average: number | null;
  isAnnual: boolean;
  comment: string | null;
  /** Overrides the set's source for this row (Job Bank mixes surveys). */
  source: string | null;
  /** Overrides the set's reference period for this row. */
  refPeriod: string | null;
}

/** All wage rows for one occupation in one country, from one source and period. */
export interface WageSet {
  source: string;
  refPeriod: string;
  rows: WageRow[];
}

const usable = (r: WageRow) => (r.median ?? r.average) !== null;

/** The most local usable wage: the place's area, then its region, then the national figure. */
export function pickWage(
  set: WageSet | null,
  where: { areaCode: string | null; regionCode: string },
): WageInfo | null {
  if (!set) return null;
  const find = (level: GeoLevel, code?: string | null) =>
    set.rows.find(
      (r) => r.geoLevel === level && (code === undefined || r.geoCode === code) && usable(r),
    );
  const row =
    (where.areaCode !== null ? find('area', where.areaCode) : undefined) ??
    find('region', where.regionCode) ??
    find('national');
  if (!row) return null;
  return {
    low: row.low,
    median: row.median,
    high: row.high,
    average: row.average,
    isAnnual: row.isAnnual,
    geoLevel: row.geoLevel,
    geoName: row.geoName,
    source: row.source ?? set.source,
    refPeriod: row.refPeriod ?? set.refPeriod,
    comment: row.comment,
  };
}
