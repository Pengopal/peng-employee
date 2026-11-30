# Deploying

One Cloudflare Worker serves the API and the built site. Production data lives in the D1 database `peng`. Everything
here is free-tier.

**You enter every key yourself**, in your own terminal (Wrangler's hidden prompt) or in GitHub's settings. Never
paste a key into a chat, an issue, a commit or a file in the repo. The inventory and rotation steps are in
[security.md](security.md).

## First deploy (done once, from your machine)

All commands run from `apps/api`.

1. **Log in** (opens your browser):

```powershell
pnpm exec wrangler login
```

2. **Create the database** and put its `database_id` in `wrangler.jsonc` (not a secret; already done for this
   project), then create the tables:

```powershell
pnpm exec wrangler d1 create peng
```

```powershell
pnpm exec wrangler d1 migrations apply peng --remote
```

3. **Load the data.** Build the SQL files as in [SETUP.md](SETUP.md) ("Loading data"), then apply each one. D1 counts
   index and search-index writes too, so the real cost is about twice what the loader prints: the first load of all
   four packs and their vectors wrote about 95,500 rows (industry 1,848; CA 21,386; US 31,036; GB 35,814; vectors
   5,436), just under D1's free 100,000 a day. A reload deletes and rewrites, so **reload one country a day**.

```powershell
pnpm exec wrangler d1 execute peng --remote --file ../../scripts/out/industry.sql
```

Repeat for `ca.sql`, `us.sql`, `gb.sql`, `industry-vectors.sql`, `ca-vectors.sql`, `us-vectors.sql` and
`gb-vectors.sql`.

4. **Deploy** (builds the site first):

```powershell
pnpm vp run -r build
```

```powershell
pnpm exec wrangler deploy
```

The site's address is the custom domain in `wrangler.jsonc` (`routes`): **employee.pengopal.com**. Wrangler creates
its DNS record and certificate on the first deploy, as long as `pengopal.com` is a zone in the same Cloudflare account
and the name has no DNS record yet. The workers.dev and preview addresses are turned off, so the site has one host.
A network that looked the name up before the first deploy may answer "not found" for up to half an hour.

5. **Turnstile** (the bot check on plan creation): dashboard → **Turnstile** → **Add widget**, mode **Managed**,
   hostname `employee.pengopal.com`. The **site key** is public: it is built into the page as
   `VITE_TURNSTILE_SITE_KEY`. The **secret key** is not:

```powershell
pnpm exec wrangler secret put TURNSTILE_SECRET
```

Rebuild with the site key and deploy again:

```powershell
$env:VITE_TURNSTILE_SITE_KEY = Read-Host "Turnstile site key"; pnpm vp run -r build; pnpm exec wrangler deploy
```

6. **LLM keys.** At least Groq; the others are fallbacks. Each prompt hides what you type:

```powershell
pnpm exec wrangler secret put GROQ_API_KEY
```

```powershell
pnpm exec wrangler secret put GEMINI_API_KEY
```

```powershell
pnpm exec wrangler secret put OPENROUTER_API_KEY
```

7. **Check it:** `https://employee.pengopal.com/api/health` shows all three data versions.

## Deploys from GitHub

[.github/workflows/deploy.yml](../.github/workflows/deploy.yml) deploys every push to `main` after CI passes: build,
secret scan of the built site, migrations, `wrangler deploy`. The job sees only three values. Set them in the GitHub
repo → **Settings**:

| Name                      | Kind                 | Value                                                                                   |
| ------------------------- | -------------------- | --------------------------------------------------------------------------------------- |
| `CLOUDFLARE_API_TOKEN`    | Actions **secret**   | API Tokens → **Create Token** → **Edit Cloudflare Workers** template, plus **D1: Edit** |
| `CLOUDFLARE_ACCOUNT_ID`   | Actions **secret**   | dashboard → Workers & Pages → Account ID                                                |
| `VITE_TURNSTILE_SITE_KEY` | Actions **variable** | The Turnstile site key (public)                                                         |

Also turn on **secret scanning** and **push protection** (Settings → Code security). Make an environment named
`production` (Settings → Environments) and, if you like, require your approval before each deploy.

LLM keys and the Turnstile secret never go to GitHub: they stay Wrangler secrets.

## Rolling back

```powershell
pnpm exec wrangler deployments list
```

```powershell
pnpm exec wrangler rollback
```

A rollback restores the code, not the data. Data loads replace one pack at a time, so reload the previous SQL file
for that pack.
