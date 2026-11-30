import type { Db } from '@peng/db';
import { normalizeText, type CountryCode, type Place } from '@peng/shared';
import { sql } from 'drizzle-orm';

interface Row {
  id: string;
  country: string;
  name: string;
  region_code: string;
  region_name: string;
  area_code: string | null;
  area_name: string | null;
}

/**
 * Place autocomplete. Every word of `q` must be a prefix of a word in the place name.
 * `q` is reduced to `[a-z0-9 ]` before the FTS expression is built, so FTS syntax can't be injected.
 */
export async function searchPlaces(
  db: Db,
  country: CountryCode,
  q: string,
  limit = 8,
): Promise<Place[]> {
  const words = normalizeText(q)
    .replace(/[^a-z0-9 ]/g, ' ')
    .split(' ')
    .filter(Boolean)
    .slice(0, 5);
  if (words.join('').length < 2) return [];
  const match = words.map((w) => `"${w}"*`).join(' ');
  // Words are [a-z0-9] only, so the LIKE pattern has no wildcards of its own.
  const startsWith = `${words[0]}%`;
  const rows = await db.all<Row>(sql`
    SELECT p.id, p.country, p.name, p.region_code, p.region_name, p.area_code, p.area_name
    FROM place_fts f JOIN place p ON p.n = f.rowid
    WHERE place_fts MATCH ${match} AND p.country = ${country}
    ORDER BY p.name_normalized LIKE ${startsWith} DESC, p.population IS NULL, p.population DESC, p.name
    LIMIT ${Math.min(Math.max(limit, 1), 20)}`);
  return rows.map((r) => ({
    id: r.id,
    country: r.country as CountryCode,
    name: r.name,
    regionCode: r.region_code,
    regionName: r.region_name,
    areaCode: r.area_code,
    areaName: r.area_name,
  }));
}
