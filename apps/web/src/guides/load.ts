import { useQuery } from '@tanstack/react-query';
import type { Guide } from '@peng/shared/guides';

export interface GuideLibrary {
  all: Guide[];
  bySlug(slug: string): Guide | undefined;
}

/** The guide library, loaded on demand so it stays out of the first page load. */
export function useGuides(enabled = true) {
  return useQuery({
    queryKey: ['guides'],
    queryFn: async (): Promise<GuideLibrary> => {
      const m = await import('@peng/shared/guides');
      return { all: m.GUIDES, bySlug: m.guideBySlug };
    },
    staleTime: Infinity,
    structuralSharing: false,
    enabled,
  });
}

const PLAN_ID = /^[A-Za-z0-9_-]{21}$/;

/** A plan id from the URL, or undefined when it is not one. */
export function planIdOrUndefined(value: unknown): string | undefined {
  return typeof value === 'string' && PLAN_ID.test(value) ? value : undefined;
}

/** "November 2026" for a guide's checkedOn date. */
export function monthYear(isoDate: string): string {
  return new Intl.DateTimeFormat('en-CA', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${isoDate}T00:00:00Z`));
}
