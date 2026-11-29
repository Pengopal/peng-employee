/**
 * Retrieval thresholds and sizes. Starting values; tuned against the golden set (plan Task 17).
 * Scores are cosine similarities of bge-m3 vectors.
 */
export const RETRIEVAL = {
  /** Industries retrieved per description. */
  industryTopK: 8,
  /** Occupations retrieved per plan, before the LLM ranks them. */
  occupationTopK: 40,
  /** Top industry counts as clear when it leads the second by at least this much... */
  confidentGap: 0.05,
  /** ...and scores at least this. Then no LLM call is made. */
  confidentMin: 0.55,
  /** Below this top score the description is too vague and the user is asked for more detail. */
  needsDetailMax: 0.35,
  /** Roles shown when the LLM is unavailable. */
  degradedRoles: 6,
  /** Industry alternatives shown under the top match. */
  industryAlternatives: 5,
} as const;

/** How long LLM results are cached. */
export const CACHE_TTL_MS = 30 * 86_400_000;
