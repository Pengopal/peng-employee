# @peng/api

The Cloudflare Worker: a small Hono REST API that also serves the built web app from the same origin.

- Routes: `POST /api/industry/match`, `POST /api/plans`, `GET /api/plans/:id`, `GET /api/places`, `GET /api/health`.
- Retrieval: in-memory vector search over occupations and industries (Workers AI `bge-m3` embeddings).
  `src/vector/index.ts` loads one index per kind, country and data version from D1 and keeps it for the life of the
  isolate (about 2–4 MB each). `src/embed/workers-ai.ts` embeds the user's query through the `AI` binding.
- LLM: free-tier fallback chain (Groq → Gemini → OpenRouter) in `src/llm/`, at most two calls per plan, never
  producing numbers. Providers without a key are skipped. See `docs/llm-providers.md`.
- AI guides: the same rank call also picks 3 to 5 guides from the library in `@peng/shared/guides`, for the
  plan's country and sector (`src/services/guides.ts` cleans the picks). If the LLM is down or picks too few, the
  library's top guides fill the gap. The guide library's version is part of the rank cache key.
- Secrets come only from Wrangler secrets or `.dev.vars` (git-ignored). See `docs/security.md`.

**May import:** `@peng/shared`, `@peng/db`.

```bash
vp run @peng/api#test
```

```bash
vp run @peng/api#dev:offline
```

`dev` needs `wrangler login` for Workers AI; `dev:offline` doesn't. See `docs/SETUP.md`.

## Layout

| Path                      | What it does                                                                                   |
| ------------------------- | ---------------------------------------------------------------------------------------------- |
| `src/app.ts`              | `createApp(deps)`: routes, request IDs, 8 KB body limit, security headers, generic JSON errors |
| `src/deps.ts`             | `AppDeps`: database, embedder, LLM providers, guards, clock and ID maker. Tests pass stubs     |
| `src/errors.ts`           | The only error messages clients see. Every error body is `{ error, requestId }`                |
| `src/retrieval-config.ts` | Retrieval thresholds and top-k                                                                 |
| `src/services/`           | `industry.ts` (match), plus the cache and text helpers. Prompts live with their service        |
| `src/llm/`                | Providers and `generateStructured`                                                             |
| `src/vector/`             | In-memory vector search                                                                        |
| `src/test/helpers.ts`     | Test-only builders                                                                             |

User text goes into prompts only inside `<business_description>` tags, with anything tag-like removed first.
LLM sentences with digits, currency or links are dropped and replaced with the definition's first sentence.
