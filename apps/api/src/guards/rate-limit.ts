/** The Workers Rate Limiting binding (`ratelimits` in wrangler.jsonc). */
export interface RateLimitBinding {
  limit(options: { key: string }): Promise<{ success: boolean }>;
}

/**
 * Per-IP limit on plan creation. If the binding itself fails the request is allowed: the daily LLM
 * cap still bounds cost, and an outage shouldn't lock everyone out.
 */
export function rateLimiter(binding: RateLimitBinding | undefined) {
  return async (ip: string): Promise<boolean> => {
    if (!binding) return true;
    try {
      return (await binding.limit({ key: `plan:${ip}` })).success;
    } catch {
      return true;
    }
  };
}
