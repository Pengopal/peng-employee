# Security

How peng-employee keeps keys and user data safe. To report a problem, see [SECURITY.md](../SECURITY.md).

## Secrets

Every secret lives in exactly one of two places: Wrangler secrets (production) or `apps/api/.dev.vars` (your
machine, git-ignored). Nothing else: not `wrangler.jsonc`, not a `VITE_*` variable, not a chat, not an issue.

| Name                    | What it is                            | Production                               | Local                        | Rotate                                                         |
| ----------------------- | ------------------------------------- | ---------------------------------------- | ---------------------------- | -------------------------------------------------------------- |
| `GROQ_API_KEY`          | First LLM                             | `wrangler secret put GROQ_API_KEY`       | `.dev.vars`                  | console.groq.com → API Keys: create new, put it, delete old    |
| `GEMINI_API_KEY`        | Second LLM (optional)                 | `wrangler secret put GEMINI_API_KEY`     | `.dev.vars`                  | aistudio.google.com → API keys                                 |
| `OPENROUTER_API_KEY`    | Third LLM (optional)                  | `wrangler secret put OPENROUTER_API_KEY` | `.dev.vars`                  | openrouter.ai/settings/keys                                    |
| `TURNSTILE_SECRET`      | Bot check on plan creation            | `wrangler secret put TURNSTILE_SECRET`   | Cloudflare's test secret     | Cloudflare dashboard → Turnstile → your widget → Rotate secret |
| `CLOUDFLARE_API_TOKEN`  | Embed script and CI deploys           | GitHub Actions secret                    | Your shell only, per session | dash.cloudflare.com → My Profile → API Tokens → Roll           |
| `CLOUDFLARE_ACCOUNT_ID` | Not secret, but kept beside the token | GitHub Actions secret                    | Your shell                   | —                                                              |

Not secrets, and fine to commit: the D1 `database_id`, the Turnstile **site** key (`VITE_TURNSTILE_SITE_KEY`, the
only allowed client variable), model names and `LLM_DAILY_CAP`.

### Cloudflare token scopes

Make two tokens, each limited to **this account only**, so one leaking does not give the other's powers:

- **Embedding (your shell):** the **Workers AI** template (Workers AI: Read). It can run models and nothing else.
- **Deploy (GitHub Actions):** the **Edit Cloudflare Workers** template plus **D1: Edit**. Remove any zone or account
  permission the template adds that the deploy does not use.

Step by step: [guides/cloudflare-setup.md](guides/cloudflare-setup.md).

### The old project's key

The university project this app replaces used an OpenAI key. This app never uses it. If it still exists, revoke it at
platform.openai.com → API keys.

## If a key leaks

1. **Rotate it now**, before anything else: create a new key at the provider (the "Rotate" column above), then
   `wrangler secret put <NAME>` from `apps/api` (or update the GitHub secret), then delete the old key at the
   provider. Deleting is what stops the leak; adding the new one only keeps the app running.
2. **Check for misuse.** Look at the provider's own usage page for calls you did not make. For the LLM keys, compare
   with this app's own count of calls per day:

   ```bash
   wrangler d1 execute peng --remote --command "SELECT date(created_at / 1000, 'unixepoch') AS day, provider, outcome, COUNT(*) AS calls FROM llm_call_log GROUP BY day, provider, outcome ORDER BY day DESC LIMIT 60"
   ```

   Calls at the provider that this table does not show came from somebody else.

3. **Find how it leaked** (a commit, a screenshot, a pasted log) and remove it. A key in git history stays readable
   after it is deleted from the latest commit, so rotating is the fix; rewriting history is not.
4. If the Cloudflare deploy token leaked, also check the Workers and D1 audit log (dashboard → Manage account →
   Audit log) for deploys or database changes you did not make.

## What the code guarantees

- Keys are sent only in the `Authorization` header to their own provider, and never appear in errors or logs.
  Tests check this (`apps/api/src/llm/generate.test.ts`, `packages/shared/src/embed.test.ts`).
- `llm_call_log` holds provider, model, latency and outcome only. Prompts, user text and provider error bodies are
  never stored or logged.
- Clients only ever see generic error messages with a request ID (`apps/api/src/errors.ts`).
- `wrangler.jsonc` and `.dev.vars.example` are checked by a test for secret-looking values.
- The pre-commit hook runs gitleaks on staged files; CI runs it on the whole history.
- The web build stops if any `VITE_*` variable other than `VITE_TURNSTILE_SITE_KEY` is set, naming the variable but
  never its value (`apps/web/env-guard.ts`).
- After every build, CI scans the built site for key shapes (Groq, Google, OpenRouter, OpenAI-style, PEM blocks) and
  fails on any match: `node scripts/security/scan-bundle.ts apps/web/dist`. It prints file names only.
- The browser checks every API response against the shared schemas before a page sees it (`apps/web/src/api/client.ts`).

## Site headers

`apps/web/public/_headers` sets, for every page: a Content-Security-Policy that allows only this site plus
Cloudflare Turnstile (`challenges.cloudflare.com`), with no `unsafe-eval`, no inline scripts, `frame-ancestors 'none'`
and `connect-src 'self'`; HSTS for a year; `nosniff`; a strict referrer policy; and camera, microphone and location
turned off. Saved plans (`/plan/*`) also get `X-Robots-Tag: noindex`. Fonts are bundled with the site, so no font
CDN is needed. A test (`apps/web/headers.test.ts`) keeps these in place.

## Abuse limits

- Plan creation needs a Turnstile token and is rate limited per IP (`PLAN_LIMITER`).
- At most `LLM_DAILY_CAP` successful LLM calls a day; past that, plans are made without the LLM.
- Request bodies are capped at 8 KB and validated with strict Zod schemas (unknown fields are rejected).
- User text is put in prompts only inside `<business_description>` tags, with tag look-alikes removed, and the
  prompt says to treat it as data.

## Personal data

No accounts and no personal information. Saved plans hold the business description, place and choices, and are
deleted after 12 months by the nightly cron. IP addresses are used only for the rate limit and Turnstile, and are
never stored.
