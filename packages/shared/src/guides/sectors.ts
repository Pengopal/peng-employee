import type { SectorGroup } from './schema.ts';

/**
 * Sector groups as NAICS code prefixes (spec §6). Groups rather than 2-digit sectors because NAICS files some
 * small businesses away from how owners see them: "Retail Bakeries" (311811) is manufacturing in NAICS.
 */
export const SECTOR_GROUPS: Record<SectorGroup, { label: string; prefixes: string[] }> = {
  'food-drink': { label: 'Food and drink', prefixes: ['72', '311', '312', '445'] },
  retail: { label: 'Shops and retail', prefixes: ['44', '45'] },
  trades: { label: 'Building and trades', prefixes: ['23'] },
  professional: { label: 'Professional services', prefixes: ['54'] },
  'health-care': { label: 'Health and care', prefixes: ['62'] },
  'personal-services': { label: 'Personal and repair services', prefixes: ['81'] },
  transport: { label: 'Transport and delivery', prefixes: ['48', '49'] },
  'real-estate': { label: 'Property and rentals', prefixes: ['53'] },
  'arts-recreation': { label: 'Arts, sport and leisure', prefixes: ['71'] },
  education: { label: 'Teaching and training', prefixes: ['61'] },
  agriculture: { label: 'Farming and growing', prefixes: ['11'] },
  making: { label: 'Making and manufacturing', prefixes: ['31', '32', '33'] },
  'admin-cleaning': { label: 'Cleaning and office services', prefixes: ['56'] },
};

/** The sector group for an industry code: the group with the longest matching prefix, or null. */
export function sectorOf(industryCode: string): SectorGroup | null {
  let best: { group: SectorGroup; len: number } | null = null;
  for (const group of Object.keys(SECTOR_GROUPS) as SectorGroup[]) {
    for (const p of SECTOR_GROUPS[group].prefixes) {
      if (industryCode.startsWith(p) && (!best || p.length > best.len)) {
        best = { group, len: p.length };
      }
    }
  }
  return best?.group ?? null;
}

/** Sectors whose guide batch has shipped. The library test requires at least 4 guides per country for each. */
export const COVERED_SECTORS: SectorGroup[] = ['food-drink', 'retail', 'trades'];
