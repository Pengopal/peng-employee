# Known issues

Limits of v1 and findings deliberately left for later. The reasoning behind each is in the
[build log](superpowers/build-log-2026-11-28.md).

## Data

| Issue                       | Effect                                                                                                                                                                        |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Free LLM tiers change often | If every provider's free quota is used up, plans fall back to "closest matching roles" without reasons or order                                                               |
| US: unincorporated places   | Census-designated places (for example Arlington, Virginia, or The Woodlands, Texas) are not in the place search; owners pick the nearest city                                 |
| US: state unemployment tax  | Left out in states where a new business's rate depends on its industry (Louisiana, Maryland, Minnesota, Montana, New Mexico, Utah, Washington, Wyoming); the cost box says so |
| US: occupation matching     | The US occupation list has no example job titles or duties, so matching leans on the title and definition                                                                     |
| UK: Northern Ireland wages  | ASHE publishes no Northern Ireland occupation table, so a Northern Ireland plan shows UK-wide wages (Table 14) and says so                                                    |
| UK: regions only            | ASHE has no smaller areas, so every place in a region gets the same wage                                                                                                      |
| UK: place search order      | The Index of Place Names has no population, so results come in name order; a big city can drop out of the first eight until more letters are typed                            |
| UK: Northern Ireland places | The index covers Great Britain only; Northern Ireland has its six cities, added by hand                                                                                       |

## Limits

| Issue                                                 | Effect                                                                                                                                                                                          |
| ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Rate limit is 3 plans a minute per IP, not 10 an hour | Workers rate limits only allow 10- or 60-second windows, and they are approximate per Cloudflare location. `LLM_DAILY_CAP` bounds total cost. A strict hourly limit would need a Durable Object |
| Golden set below target                               | First run (Groq only): industry hit 29–75%, precision@5 0.46–0.54 against 80% and 0.6. Vague descriptions are not caught by score alone ([eval-results.md](eval-results.md))                    |
| Loader write count is about half of D1's              | D1 also counts index entries, so a pack that prints 17,907 writes costs about 35,800. Every pack still fits a day; a full reload of all four does not ([DEPLOY.md](DEPLOY.md))                  |
| Rate limiter fails open                               | If the binding errors, plans are allowed; Turnstile and the daily cap still apply                                                                                                               |

## Not in v1

Accounts, countries beyond Canada, the US and the UK, languages other than English, and job posting or payroll.
