# Known issues

Limits of v1 and findings deliberately left for later. The reasoning behind each is in the
[build log](superpowers/build-log-2026-11-28.md).

## Data

| Issue                       | Effect                                                                                                          |
| --------------------------- | --------------------------------------------------------------------------------------------------------------- |
| Free LLM tiers change often | If every provider's free quota is used up, plans fall back to "closest matching roles" without reasons or order |

## Limits

| Issue                                                 | Effect                                                                                                                                                                                          |
| ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Rate limit is 3 plans a minute per IP, not 10 an hour | Workers rate limits only allow 10- or 60-second windows, and they are approximate per Cloudflare location. `LLM_DAILY_CAP` bounds total cost. A strict hourly limit would need a Durable Object |
| Rate limiter fails open                               | If the binding errors, plans are allowed; Turnstile and the daily cap still apply                                                                                                               |

## Not in v1

Accounts, countries beyond Canada, the US and the UK, languages other than English, and job posting or payroll.
