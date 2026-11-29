import { useEffect, useRef } from 'react';

/**
 * Cloudflare Turnstile, the "are you a person" check in front of POST /api/plans. The site key is public
 * (the only VITE_* variable allowed, AGENTS.md rule 2). In local development without one, Cloudflare's
 * always-pass test key is used; a production build without a key reports an error instead.
 */
const SCRIPT_URL = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
const DEV_TEST_KEY = '1x00000000000000000000AA';

type TurnstileApi = {
  render: (
    el: HTMLElement,
    opts: {
      sitekey: string;
      callback: (token: string) => void;
      'expired-callback': () => void;
      'error-callback': () => void;
      size?: 'normal' | 'flexible' | 'compact';
      theme?: 'light' | 'dark' | 'auto';
    },
  ) => string;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

let loading: Promise<TurnstileApi> | null = null;

function loadTurnstile(): Promise<TurnstileApi> {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  loading ??= new Promise<TurnstileApi>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = SCRIPT_URL;
    script.async = true;
    script.onload = () =>
      window.turnstile ? resolve(window.turnstile) : reject(new Error('Turnstile missing'));
    script.onerror = () => {
      loading = null;
      script.remove();
      reject(new Error('Turnstile failed to load'));
    };
    document.head.append(script);
  });
  return loading;
}

export function siteKey(): string | null {
  const key = import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined;
  if (key) return key;
  return import.meta.env.DEV ? DEV_TEST_KEY : null;
}

/**
 * Renders the widget and hands each fresh token to `onToken`. `onExpire` fires when a token runs out and
 * `onError` when the check cannot load (a blocker, no site key). Remount it (change its `key`) for a new
 * token after a failed request: each token works once.
 */
export function Turnstile({
  onToken,
  onExpire,
  onError,
}: {
  onToken: (token: string) => void;
  onExpire: () => void;
  onError: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const handlers = useRef({ onToken, onExpire, onError });
  handlers.current = { onToken, onExpire, onError };

  useEffect(() => {
    const key = siteKey();
    if (!key) {
      handlers.current.onError();
      return;
    }
    let widgetId: string | null = null;
    let cancelled = false;
    loadTurnstile()
      .then((ts) => {
        if (cancelled || !ref.current) return;
        widgetId = ts.render(ref.current, {
          sitekey: key,
          size: 'flexible',
          theme: 'light',
          callback: (t) => handlers.current.onToken(t),
          'expired-callback': () => handlers.current.onExpire(),
          'error-callback': () => handlers.current.onError(),
        });
      })
      .catch(() => {
        if (!cancelled) handlers.current.onError();
      });
    return () => {
      cancelled = true;
      if (widgetId && window.turnstile) window.turnstile.remove(widgetId);
    };
  }, []);

  return <div ref={ref} className="min-h-[65px]" />;
}
