# @peng/api

The Cloudflare Worker: a small Hono REST API that also serves the built web app from the same origin.

- Routes: `POST /api/industry/match`, `POST /api/plans`, `GET /api/plans/:id`, `GET /api/places`, `GET /api/health`.
- Retrieval: in-memory vector search over occupations and industries (Workers AI `bge-m3` embeddings).
- LLM: free-tier fallback chain (Groq → Gemini → OpenRouter), at most two calls per plan, never producing numbers.
- Secrets come only from Wrangler secrets or `.dev.vars` (git-ignored). See `docs/security.md`.

**May import:** `@peng/shared`, `@peng/db`.

```bash
vp run @peng/api#test
```
