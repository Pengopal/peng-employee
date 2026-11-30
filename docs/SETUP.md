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

1. Download the raw files listed in [scripts/SOURCES.md](../scripts/SOURCES.md) into `../peng-data-raw/<pack>/`
   (next to the repo folder, never inside it), using the local names shown there.
2. Build the SQL. The loader prints the row writes; each run must stay under 90,000 (D1's free plan allows 100,000
   per day, and replacing an earlier load costs about the same again). D1 itself counts about twice the printed
   figure, because it also counts index entries (the UK pack prints 17,907 and D1 reports 35,814).

```bash
pnpm vp run @peng/scripts#load -- --pack industry --dir ../../peng-data-raw/industry --version NAICS:2022-v1 --out out/industry.sql
```

```bash
pnpm vp run @peng/scripts#load -- --pack ca --dir ../../peng-data-raw/ca --version CA:jobbank-2026 --out out/ca.sql
```

```bash
pnpm vp run @peng/scripts#load -- --pack us --dir ../../peng-data-raw/us --version US:oews-2025 --out out/us.sql
```

```bash
pnpm vp run @peng/scripts#load -- --pack gb --dir ../../peng-data-raw/gb --version GB:ashe-2026p --out out/gb.sql
```

3. Apply each file to D1 from `apps/api` (use `--local` instead of `--remote` for the local database):

```bash
wrangler d1 execute peng --remote --file ../../scripts/out/ca.sql
```

4. Embed industries and occupations with Workers AI. Create a Cloudflare API token from the **Workers AI** template
   (step by step: [guides/cloudflare-setup.md](guides/cloudflare-setup.md)), then set it in your own shell only. Never
   put it in a file in the repo, and never paste it into a chat:

```powershell
$env:CLOUDFLARE_ACCOUNT_ID = Read-Host "Cloudflare account ID"; $env:CLOUDFLARE_API_TOKEN = [System.Net.NetworkCredential]::new("", (Read-Host "Cloudflare API token" -AsSecureString)).Password
```

```bash
pnpm vp run @peng/scripts#embed -- --kind industry --dir ../../peng-data-raw/industry --out out/industry-vectors.sql
```

```bash
pnpm vp run @peng/scripts#embed -- --kind occupation --pack ca --dir ../../peng-data-raw/ca --out out/ca-vectors.sql
```

```bash
pnpm vp run @peng/scripts#embed -- --kind occupation --pack us --dir ../../peng-data-raw/us --out out/us-vectors.sql
```

```bash
pnpm vp run @peng/scripts#embed -- --kind occupation --pack gb --dir ../../peng-data-raw/gb --out out/gb-vectors.sql
```

Apply each file with `wrangler d1 execute` as in step 3. Add `--fake` to either command for offline,
non-semantic vectors (fine for UI work, useless for real rankings).

## Running

The Worker serves the API and the built web app on one origin, http://127.0.0.1:8787. First create the local
database once (from `apps/api`), then load data as above with `--local`:

```bash
pnpm vp run @peng/api#db:migrate:local
```

**Offline** — no Cloudflare login. Query embeddings are fake, so load vectors made with `--fake`. Matches are poor
but everything else is real (wages, places, LLM ranking with your keys):

```bash
pnpm vp run @peng/api#dev:offline
```

**With Workers AI** — run `pnpm exec wrangler login` once in `apps/api`, load real vectors, then:

```bash
pnpm vp run @peng/api#dev
```

Plan creation needs a Turnstile token. Locally, set `TURNSTILE_SECRET` in `.dev.vars` to Cloudflare's always-pass
test secret `1x0000000000000000000000000000000AA`; any token then passes.

**Working on the pages only** — the web dev server reloads as you edit and sends `/api` to the Worker on port 8787,
so start one of the above first:

```bash
pnpm vp run @peng/web#dev
```

## Testing

```bash
pnpm vp check
```

```bash
pnpm vp run -r test
```

Browser journeys build the site and answer the API with fixtures, so they need no data or keys. Use a browser you
already have:

```powershell
$env:PW_CHANNEL = "msedge"; pnpm --filter @peng/web test:e2e
```

To refresh the README screenshots in `docs/images`, add `$env:SCREENSHOTS = "1"` first.

The golden-set eval needs real vectors and LLM keys: see [eval-results.md](eval-results.md).

## More

- [Adding a country](guides/adding-a-country.md) and [refreshing the data](guides/refreshing-data.md)
- [API reference](guides/api.md)
