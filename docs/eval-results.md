# Golden-set results

How well the app picks the industry and the roles, measured on the golden set in
[scripts/eval/golden.json](../scripts/eval/golden.json): 35 realistic businesses (20 in Canada, 8 in the United States,
7 in the United Kingdom), 4 of them deliberately vague.

- **Industry hit:** the top industry match is one of the case's expected industries. For a vague case, a hit means the
  app asked for more detail.
- **Precision@5:** of the first five roles in the plan, the share that are in the case's list of sensible roles. The
  plan is made with the right industry even when the match missed, because an owner corrects it first.
- **Targets (spec):** industry hit ≥ 80% and precision@5 ≥ 0.6 in every country.

## Results

Add one table per run below, newest first, with the date, the data versions from `/api/health` and the `RETRIEVAL`
values in [apps/api/src/retrieval-config.ts](../apps/api/src/retrieval-config.ts). Fake (`--fake`) vectors make the
numbers meaningless.

### 2026-11-30 — Groq only, starting thresholds

Data: `NAICS:2022-v1`, `CA:jobbank-2026`, `US:oews-2025`, `GB:ashe-2026p`; real `@cf/baai/bge-m3` vectors. LLM:
Groq `openai/gpt-oss-120b` only (no Gemini or OpenRouter key locally). `RETRIEVAL`: industryTopK 8, occupationTopK
40, confidentGap 0.05, confidentMin 0.55, needsDetailMax 0.35.

| Country | Cases | Industry hit | Precision@5 | Degraded | Meets targets |
| ------- | ----- | ------------ | ----------- | -------- | ------------- |
| CA      | 20    | 75%          | 0.46        | 9        | no            |
| US      | 8     | 63%          | 0.54        | 2        | no            |
| GB      | 7     | 29%          | 0.53        | 3        | no            |

**No country meets the targets.** What the run shows:

- **14 of 35 plans were degraded:** Groq's free tier rate-limited the burst, and with no second provider the plans
  fell back to the closest roles without ranking. Degraded industry matches also keep the retrieval order, which cost
  `gb-salon`, `gb-builder` and `us-candles` their hit (the right industry was 2nd to 5th). Production has Gemini as a
  fallback, so this run understates it. **Next run: add a Gemini key to `.dev.vars`** to separate quality from
  provider limits.
- **All four vague cases missed** (they got an industry instead of "tell us more"). Their top industry scores were
  0.515–0.556, inside the range of clear descriptions (0.527–0.762), so no `needsDetailMax` separates them: raising it
  to 0.52 would catch one vague case, and anything above 0.53 starts refusing real businesses. Thresholds are
  unchanged. Spotting vagueness needs another signal, such as asking the LLM whether the description names a trade.
- **Retrieval puts the right industry first in 22 of 31 clear cases** and in the top 6 for all but one. The others:
  a Nunavut outfitter (38th), a greenhouse (6th), a candle maker (5th), a UK builder (4th), home care in Canada and
  the UK (3rd), and a taco truck, a UK salon and a UK café (2nd). Those are the cases the LLM pick has to fix.
- **Precision@5 is the weakest number** (0.46–0.54), and ranking barely helped it: ranked plans averaged 0.51,
  degraded ones 0.47. The golden role lists or the ranking prompt (`apps/api/src/services/plan.ts`) need a look.

## How to run it

1. Load all three packs and their real vectors into the local database (see [SETUP.md](SETUP.md), "Loading data",
   with `--local`).
2. In `apps/api/.dev.vars`, set `TURNSTILE_SECRET` to Cloudflare's always-passes test secret and add your LLM keys.
   To score one provider, leave only that provider's key in the file.
3. Start the API with Workers AI (`pnpm vp run @peng/api#dev`, after `wrangler login`).
4. In another terminal:

```bash
pnpm vp run @peng/scripts#eval -- --base-url http://127.0.0.1:8787 --label groq --out out/eval-groq.json
```

The plan endpoint allows 3 plans a minute, so the runner waits when it is rate limited; a full run takes about ten
minutes. It refuses any address other than `localhost` or `127.0.0.1`, because it sends Turnstile's test token and spends
LLM quota.

## Tuning

If a country misses a target, change one thing at a time and run again:

- Industry hits low, and vague cases are asked for more detail as they should be: lower `confidentMin` or raise
  `industryTopK`, so the LLM sees more candidates.
- Clear descriptions get "needs more detail": lower `needsDetailMax`.
- Vague descriptions get an industry: raise `needsDetailMax`.
- Precision@5 low with the right industry: raise `occupationTopK`, or tighten the ranking prompt in
  `apps/api/src/services/plan.ts`.
