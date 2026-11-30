import { MAX_GUIDES, type PlanGuide } from '@peng/shared';
import { hasNumbersOrLinks } from './text.ts';

/** The fewest guides a plan shows; the fallback tops up to this. */
export const MIN_GUIDES = 3;
const MAX_WHY = 300;

/** Make the LLM's guide picks safe to show: known slugs only, once each, at most 5, plain "why" or null. */
export function sanitizeGuides(
  out: { slug: string; why: string }[],
  candidates: Set<string>,
): PlanGuide[] {
  const seen = new Set<string>();
  const guides: PlanGuide[] = [];
  for (const g of out) {
    if (guides.length >= MAX_GUIDES) break;
    if (!candidates.has(g.slug) || seen.has(g.slug)) continue;
    seen.add(g.slug);
    const why = g.why.trim();
    guides.push({
      slug: g.slug,
      why: why && why.length <= MAX_WHY && !hasNumbersOrLinks(why) ? why : null,
    });
  }
  return guides;
}

/** Keep the picked guides, topping up from the fallback slugs to at least 3. */
export function pickGuides(picked: PlanGuide[], fallback: string[]): PlanGuide[] {
  if (picked.length >= MIN_GUIDES) return picked;
  const out = [...picked];
  const have = new Set(out.map((g) => g.slug));
  for (const slug of fallback) {
    if (out.length >= MIN_GUIDES) break;
    if (have.has(slug)) continue;
    have.add(slug);
    out.push({ slug, why: null });
  }
  return out;
}
