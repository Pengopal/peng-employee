/**
 * Golden-set scoring: pure functions, so they can be tested without an API. The CLI that calls the API is
 * `eval/cli.ts`.
 */
import { COUNTRY_CODES, type CountryCode } from '@peng/shared';

export const TARGETS = { industryHitRate: 0.8, precisionAt5: 0.6 } as const;

export interface GoldenCase {
  id: string;
  country: CountryCode;
  /** Place name exactly as the place search returns it, and its region code (to pick the right one). */
  place: string;
  region: string;
  teamSize: '1' | '2-5' | '6+';
  description: string;
  /** Industries that count as a hit. Empty for vague cases. */
  naics: string[];
  /** Roles that count as relevant for precision@5. Empty for vague cases. */
  codes: string[];
  /** A vague description: the right answer is "needs more detail". */
  vague: boolean;
}

export interface CaseResult {
  id: string;
  country: string;
  vague: boolean;
  industryHit: boolean;
  /** null for vague cases and for cases where no plan was made. */
  precisionAt5: number | null;
  /** The plan fell back to retrieval only (every LLM provider failed or the daily cap was reached). */
  degraded: boolean;
  error?: string;
}

export interface CountrySummary {
  cases: number;
  industryHitRate: number;
  precisionAt5: number | null;
  degraded: number;
  meetsTargets: boolean;
}

/** An industry hit means the top match is one of the expected industries; precision@5 = |top 5 ∩ expected| / 5. */
export function scoreCase(
  expected: { naics: string[]; codes: string[] },
  actual: { topIndustry: string | null; roles: string[] },
): { industryHit: boolean; precisionAt5: number } {
  const relevant = new Set(expected.codes);
  const top5 = [...new Set(actual.roles)].slice(0, 5);
  return {
    industryHit: actual.topIndustry !== null && expected.naics.includes(actual.topIndustry),
    precisionAt5: top5.filter((c) => relevant.has(c)).length / 5,
  };
}

/**
 * The industry the plan is made with. An owner corrects a wrong match before asking for a plan, so a miss is
 * replaced by the first expected industry: role precision is then measured on its own.
 */
export function planIndustry(expected: string[], matched: string | null): string {
  return matched !== null && expected.includes(matched) ? matched : expected[0]!;
}

export function summarize(results: CaseResult[]): Record<string, CountrySummary> {
  const out: Record<string, CountrySummary> = {};
  for (const country of new Set(results.map((r) => r.country))) {
    const rs = results.filter((r) => r.country === country);
    const ps = rs.map((r) => r.precisionAt5).filter((p): p is number => p !== null);
    const industryHitRate = rs.filter((r) => r.industryHit).length / rs.length;
    const precisionAt5 = ps.length ? ps.reduce((a, b) => a + b, 0) / ps.length : null;
    out[country] = {
      cases: rs.length,
      industryHitRate,
      precisionAt5,
      degraded: rs.filter((r) => r.degraded).length,
      meetsTargets:
        industryHitRate >= TARGETS.industryHitRate && (precisionAt5 ?? 0) >= TARGETS.precisionAt5,
    };
  }
  return out;
}

/**
 * The eval runs only against a local API: it sends Turnstile's always-passes test token and spends LLM quota,
 * so it must never be pointed at the live site.
 */
export function allowedBaseUrl(url: string): boolean {
  try {
    const u = new URL(url);
    return (
      (u.protocol === 'http:' || u.protocol === 'https:') &&
      ['localhost', '127.0.0.1', '[::1]'].includes(u.hostname)
    );
  } catch {
    return false;
  }
}

const str = (v: unknown, what: string): string => {
  if (typeof v !== 'string' || !v.trim()) throw new Error(`${what} must be a non-empty string`);
  return v;
};
const strList = (v: unknown, what: string): string[] => {
  if (v === undefined) return [];
  if (!Array.isArray(v) || !v.every((x) => typeof x === 'string')) {
    throw new Error(`${what} must be a list of strings`);
  }
  return v as string[];
};

/** Validate golden.json. Throws with the case id on the first problem. */
export function parseGolden(json: unknown): GoldenCase[] {
  const cases = (json as { cases?: unknown }).cases;
  if (!Array.isArray(cases)) throw new Error('golden.json needs a "cases" list');
  return cases.map((raw: Record<string, unknown>, i) => {
    const id = typeof raw.id === 'string' ? raw.id : `#${i}`;
    try {
      const country = str(raw.country, 'country') as CountryCode;
      if (!COUNTRY_CODES.includes(country)) throw new Error(`unknown country "${country}"`);
      const teamSize = str(raw.teamSize, 'teamSize');
      if (!['1', '2-5', '6+'].includes(teamSize)) throw new Error(`bad teamSize "${teamSize}"`);
      const vague = raw.vague === true;
      const c: GoldenCase = {
        id: str(raw.id, 'id'),
        country,
        place: str(raw.place, 'place'),
        region: str(raw.region, 'region'),
        teamSize: teamSize as GoldenCase['teamSize'],
        description: str(raw.description, 'description'),
        naics: strList(raw.naics, 'naics'),
        codes: strList(raw.codes, 'codes'),
        vague,
      };
      if (!vague && (!c.naics.length || !c.codes.length)) {
        throw new Error('a non-vague case needs naics and codes');
      }
      return c;
    } catch (e) {
      throw new Error(`golden.json case ${id}: ${(e as Error).message}`);
    }
  });
}
