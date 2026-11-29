# Cloudflare setup

Everything Cloudflare-related you need, in the order you need it. It's all free. You do every step yourself:
keys and tokens go only into your own terminal, `.dev.vars`, Wrangler secrets or GitHub secrets. Never paste them
into a chat, an issue or a file in the repo.

## Stage 1: now (real embeddings and local AI)

You need this to make real search vectors and to run the app locally with real AI matching. Until then, the app
runs offline with stand-in vectors (`pnpm vp run @peng/api#dev:offline`), which is fine for UI work but gives poor
role matches.

1. **Create a free Cloudflare account** at dash.cloudflare.com/sign-up. No card is needed.
2. **Find your account ID:** dash.cloudflare.com → Workers & Pages (left menu) → the **Account ID** on the right.
   It's not a secret, but keep it beside the token.
3. **Create an API token for Workers AI:** dash.cloudflare.com → your profile icon → **My Profile** → **API Tokens**
   → **Create Token** → the **Workers AI** template → **Continue to summary** → **Create Token**. Copy it once; it is
   shown only once.
4. **Make the real vectors.** In PowerShell from the repo folder (the token prompt hides what you type):

   ```powershell
   $env:CLOUDFLARE_ACCOUNT_ID = Read-Host "Cloudflare account ID"; $env:CLOUDFLARE_API_TOKEN = [System.Net.NetworkCredential]::new("", (Read-Host "Cloudflare API token" -AsSecureString)).Password
   ```

   ```powershell
   pnpm vp run @peng/scripts#embed -- --kind industry --dir ../../peng-data-raw/industry --out out/industry-vectors.sql
   ```

   ```powershell
   pnpm vp run @peng/scripts#embed -- --kind occupation --pack ca --dir ../../peng-data-raw/ca --out out/ca-vectors.sql
   ```

   This uses about 440 of the 10,000 free Workers AI "neurons" a day.

5. **Load them into your local database.** Wrangler is installed in `apps/api`, so move there first (steps 5
   and 6 both run from there):

   ```powershell
   cd apps/api
   ```

   ```powershell
   pnpm exec wrangler d1 execute peng --local --file ../../scripts/out/industry-vectors.sql
   ```

   ```powershell
   pnpm exec wrangler d1 execute peng --local --file ../../scripts/out/ca-vectors.sql
   ```

6. **Log Wrangler in** so `wrangler dev` can reach Workers AI. This opens your browser:

   ```powershell
   pnpm exec wrangler login
   ```

   Then `cd ../..` back to the repo folder, where `pnpm vp run @peng/api#dev` runs the app with real AI at http://127.0.0.1:8787.

Close the terminal when you're done; the token only lived in that session.

## Stage 2: at deploy time (plan Task 20)

Needed only when the app goes live. `docs/DEPLOY.md` (added with plan Task 20) will walk through it step by step; in short:

| What                    | Where to get it                                                                         | Where it goes                                                                               |
| ----------------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| D1 database             | `pnpm exec wrangler d1 create peng`                                                     | Its `database_id` replaces the zeros in `wrangler.jsonc` (not a secret)                     |
| Turnstile widget        | Dashboard → **Turnstile** → **Add widget**, domain = your workers.dev or own domain     | Site key → `VITE_TURNSTILE_SITE_KEY`; secret → `wrangler secret put TURNSTILE_SECRET`       |
| LLM keys                | The same keys as in `.dev.vars`                                                         | `wrangler secret put GROQ_API_KEY` (and the others you have)                                |
| Deploy token for GitHub | API Tokens → **Create Token** → **Edit Cloudflare Workers** template, plus **D1: Edit** | GitHub repo → Settings → Secrets → Actions: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID` |

## Optional: more LLM keys

The app works with Groq alone. Adding Gemini and OpenRouter keys gives it fallbacks when Groq's free limit is hit.
Put them in `apps/api/.dev.vars` (and later as Wrangler secrets). See [llm-providers.md](../llm-providers.md).

| Key                  | Where                                                            |
| -------------------- | ---------------------------------------------------------------- |
| `GEMINI_API_KEY`     | aistudio.google.com → **Get API key** (free project, no billing) |
| `OPENROUTER_API_KEY` | openrouter.ai → **Keys** → **Create key**                        |
