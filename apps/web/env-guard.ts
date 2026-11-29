/** The only VITE_* variable allowed. Vite copies every VITE_* value into the public JavaScript bundle. */
export const ALLOWED_CLIENT_VARS = ['VITE_TURNSTILE_SITE_KEY'] as const;

/**
 * Stops the build if any other VITE_* variable is set, so a server key can never be shipped to browsers by
 * mistake. The error names the variable but never its value.
 */
export function assertClientEnv(env: Record<string, string | undefined>): void {
  const refused = Object.keys(env).filter(
    (k) => k.startsWith('VITE_') && !(ALLOWED_CLIENT_VARS as readonly string[]).includes(k),
  );
  if (refused.length > 0) {
    throw new Error(
      `Refusing to build: ${refused.join(', ')} would be published in the browser bundle. ` +
        `Only ${ALLOWED_CLIENT_VARS.join(', ')} may be a VITE_* variable. Keep server keys in Wrangler secrets.`,
    );
  }
}
