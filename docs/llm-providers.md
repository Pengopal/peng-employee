# LLM providers

peng-employee uses free LLM tiers only, through each provider's OpenAI-compatible chat API. The code is in
`apps/api/src/llm/`.

## The chain

Each plan makes at most two LLM calls. Each call tries the providers in this order and moves to the next one on a
rate limit (429), an error, a 15-second timeout, or output that doesn't match the schema.

| Order | Provider   | Base URL                                                  | Default model              | Model variable         | Key secret           |
| ----- | ---------- | --------------------------------------------------------- | -------------------------- | ---------------------- | -------------------- |
| 1     | Groq       | `https://api.groq.com/openai/v1`                          | `openai/gpt-oss-120b`      | `LLM_GROQ_MODEL`       | `GROQ_API_KEY`       |
| 2     | Gemini     | `https://generativelanguage.googleapis.com/v1beta/openai` | `gemini-flash-lite-latest` | `LLM_GEMINI_MODEL`     | `GEMINI_API_KEY`     |
| 3     | OpenRouter | `https://openrouter.ai/api/v1`                            | `openrouter/free`          | `LLM_OPENROUTER_MODEL` | `OPENROUTER_API_KEY` |

- A provider with no key (or the `replace-me` placeholder) is skipped, so the app runs with any subset of keys.
- `gemini-flash-lite-latest` is Google's alias for the current Flash-Lite model (the spec's pick: the highest free limits). Gemini 2.5 models were shut down in
  October 2026, so pinned 2.x IDs no longer work.
- `openrouter/free` is OpenRouter's router. It picks a free model that supports the requested features, including
  structured output.
- Change a model by setting the variable in `apps/api/wrangler.jsonc` (`vars`). No code change is needed.

## Requests

- `temperature: 0.2` and `response_format: { type: "json_schema", strict: true }` with the schema from Zod.
- If a provider answers 400 and mentions `response_format`, the same provider is tried once more with
  `{ type: "json_object" }` and the schema written into the system prompt.
- Every answer is validated with Zod. Invalid output counts as a failure and the next provider is tried.

## Limits and logging

- `LLM_DAILY_CAP` (default 800) counts successful calls since midnight UTC. Once it is reached, plans are made
  without the LLM (retrieval order, no tiers or reasons) and the page says so.
- `llm_call_log` gets one row per attempt: provider, model, latency, outcome. Never the prompt, the user's text, a
  key, or a provider error body.

## Free limits observed

Free limits change often; check each console before relying on these.

| Provider   | Where to see your limits                         | Notes                                                            |
| ---------- | ------------------------------------------------ | ---------------------------------------------------------------- |
| Groq       | console.groq.com → Settings → Limits             | Per-model requests and tokens per minute and per day             |
| Gemini     | aistudio.google.com → your project's rate limits | Per project, not per key; daily quota resets at midnight Pacific |
| OpenRouter | openrouter.ai/settings/credits                   | Free models have a small daily request allowance                 |

The first real call per provider is recorded in the build log once its key is set.
