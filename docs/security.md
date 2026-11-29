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

## What the code guarantees

- Keys are sent only in the `Authorization` header to their own provider, and never appear in errors or logs.
  Tests check this (`apps/api/src/llm/generate.test.ts`, `packages/shared/src/embed.test.ts`).
- `llm_call_log` holds provider, model, latency and outcome only. Prompts, user text and provider error bodies are
  never stored or logged.
- Clients only ever see generic error messages with a request ID (`apps/api/src/errors.ts`).
- `wrangler.jsonc` and `.dev.vars.example` are checked by a test for secret-looking values.
- The pre-commit hook runs gitleaks on staged files; CI runs it on the whole history.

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
