const SITEVERIFY = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';

/**
 * Cloudflare Turnstile check for plan creation. Fails closed: a missing secret, a network error or
 * any unexpected answer counts as "not verified". The secret is sent only to Cloudflare.
 */
export function verifyTurnstile(secret: string | undefined, fetchFn: typeof fetch = fetch) {
  return async (token: string, ip: string): Promise<boolean> => {
    if (!secret || !token) return false;
    try {
      const body = new FormData();
      body.append('secret', secret);
      body.append('response', token);
      if (ip && ip !== 'unknown') body.append('remoteip', ip);
      const res = await fetchFn(SITEVERIFY, { method: 'POST', body });
      if (!res.ok) return false;
      const json = (await res.json()) as { success?: unknown };
      return json.success === true;
    } catch {
      return false;
    }
  };
}
