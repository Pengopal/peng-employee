# Setting up locally

## Requirements

- Node 24 or later (26 LTS recommended)
- pnpm 10
- [Vite+](https://viteplus.dev) — installed as a project dev dependency; run it with `pnpm vp …` or install the
  global `vp` CLI
- [gitleaks](https://github.com/gitleaks/gitleaks) — the pre-commit hook uses it to block secrets
- A Cloudflare account (free) for Workers AI embeddings and, later, deployment

No database server is needed. Tests use an in-memory SQLite database; local development uses Wrangler's local D1.

## Install

```bash
pnpm install
```

```bash
pnpm vp hooks enable
```

## Checks

```bash
pnpm vp check
```

```bash
pnpm vp run -r test
```

## Configuration

Secrets for local development go in `apps/api/.dev.vars`, which git ignores. Copy the example and fill in your own
keys — never commit the real file, and never put keys anywhere else:

```bash
cp apps/api/.dev.vars.example apps/api/.dev.vars
```

| Name                 | What it is                      | Where to get it                                                         |
| -------------------- | ------------------------------- | ----------------------------------------------------------------------- |
| `GROQ_API_KEY`       | First LLM in the fallback chain | console.groq.com (free, no billing)                                     |
| `GEMINI_API_KEY`     | Second LLM                      | aistudio.google.com (free project, no billing)                          |
| `OPENROUTER_API_KEY` | Third LLM                       | openrouter.ai (free models)                                             |
| `TURNSTILE_SECRET`   | Bot check on plan creation      | Cloudflare dashboard → Turnstile. Locally, use Cloudflare's test secret |

Every secret, where it lives in production and how to rotate it is listed in [security.md](security.md).

## Loading data

Data loading is added as the country packs land (plan Tasks 6, 15 and 16). This section will list the exact
download, load and embed commands per country.

## Running

Added with plan Task 11 (`wrangler dev`) and Task 12 (web dev server).
