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

**Not run yet.** The eval needs the local API with real Workers AI embeddings for all three countries and at least
one LLM key, which only the owner can provide. Fake (`--fake`) vectors make the numbers meaningless. Add one table per
run below, newest first, with the date, the data versions from `/api/health` and the `RETRIEVAL` values in
[apps/api/src/retrieval-config.ts](../apps/api/src/retrieval-config.ts).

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
