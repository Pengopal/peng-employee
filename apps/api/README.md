# @peng/api

The Cloudflare Worker: a small Hono REST API that also serves the built web app from the same origin.

- Routes: `POST /api/industry/match`, `POST /api/plans`, `GET /api/plans/:id`, `GET /api/places`, `GET /api/health`.
- Retrieval: in-memory vector search over occupations and industries (Workers AI `bge-m3` embeddings).
  `src/vector/index.ts` loads one index per kind, country and data version from D1 and keeps it for the life of the
  isolate (about 2–4 MB each). `src/embed/workers-ai.ts` embeds the user's query through the `AI` binding.
- LLM: free-tier fallback chain (Groq → Gemini → OpenRouter) in `src/llm/`, at most two calls per plan, never
  producing numbers. Providers without a key are skipped. See `docs/llm-providers.md`.
- Secrets come only from Wrangler secrets or `.dev.vars` (git-ignored). See `docs/security.md`.

**May import:** `@peng/shared`, `@peng/db`.

```bash
vp run @peng/api#test
```
