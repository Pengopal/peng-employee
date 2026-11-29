import type { CountryCode, WageSet } from '@peng/shared';

export interface ParsedOccupation {
  code: string;
  title: string;
  definition: string;
  exampleTitles: string[];
  duties: string;
}

export interface ParsedPlace {
  id: string;
  name: string;
  regionCode: string;
  regionName: string;
  areaCode: string | null;
  areaName: string | null;
  population: number | null;
}

/** One country's occupations, wages and places, ready to turn into SQL. */
export interface ParsedPack {
  country: CountryCode;
  dataVersion: string;
  occupations: ParsedOccupation[];
  wageSets: { occupationCode: string; set: WageSet }[];
  places: ParsedPlace[];
}

export interface ParsedIndustry {
  code: string;
  title: string;
  definition: string;
  examples: string[];
}
