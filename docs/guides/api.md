# API reference

The API lives under `/api` on the same origin as the site. Every request and response shape is a Zod schema in
[packages/shared/src/schemas.ts](../../packages/shared/src/schemas.ts); that file is the contract, and this page
explains it.

- Bodies are JSON, at most 8 KB. Unknown fields are rejected.
- Every response has an `X-Request-Id` header. Quote it when reporting a problem.
- Responses are never cached (`Cache-Control: no-store`).

## Errors

Every error has the same body. The message is generic; details stay in the server logs.

```json
{ "error": "Something in the request was not valid.", "requestId": "4f6c…" }
```

| Status | When                                                       |
| ------ | ---------------------------------------------------------- |
| 400    | The body or query does not match the schema                |
| 403    | The Turnstile check failed (plans only)                    |
| 404    | Unknown route, or a plan that doesn't exist or was deleted |
| 413    | The body is over 8 KB                                      |
| 429    | More than 3 plans a minute from one IP (plans only)        |
| 500    | Something failed on the server                             |

## `GET /api/health`

The data loaded for each country and the embedding model.

```json
{
  "ok": true,
  "dataVersions": { "CA": "CA:jobbank-2026", "US": "US:oews-2025", "GB": "GB:ashe-2026p" },
  "embeddingModel": "@cf/baai/bge-m3"
}
```

A country with no pack loaded shows `null`.

## `GET /api/places?country=CA&q=hali`

Place search for the intake form. `country` is `CA`, `US` or `GB`. Each word of `q` (at least two letters in all,
64 characters at most) must start a word of the place name. Up to 8 results, biggest places first.

```json
[
  {
    "id": "ca-1209034",
    "country": "CA",
    "name": "Halifax",
    "regionCode": "NS",
    "regionName": "Nova Scotia",
    "areaCode": "1250",
    "areaName": "Halifax"
  }
]
```

`regionCode` is a province code (CA), a USPS state code (US) or an ONS region code (GB, for example `E12000003`).
`areaCode` is a Job Bank economic region (CA), a metropolitan area CBSA code (US), or `null`.

## `POST /api/industry/match`

Turns a description into the closest industries.

```json
{
  "country": "US",
  "description": "A taco truck. We sell tacos and burritos at lunch and on weekends."
}
```

`description` is 10 to 600 characters after trimming.

```json
{
  "needsMoreDetail": false,
  "top": {
    "code": "722330",
    "title": "Mobile food services",
    "plainSentence": "Food trucks and carts that sell meals on the street."
  },
  "alternatives": [
    {
      "code": "722512",
      "title": "Limited-service eating places",
      "plainSentence": "Counters where people order and pay before eating."
    }
  ]
}
```

When the description is too vague to match, `needsMoreDetail` is `true` and `top` is `null`. Industry codes are
NAICS 2022 (six digits) for every country.

## `POST /api/plans`

Makes and saves a plan. Answers `201` with the plan.

| Field            | Type                                                | Notes                                            |
| ---------------- | --------------------------------------------------- | ------------------------------------------------ |
| `country`        | `"CA"`, `"US"` or `"GB"`                            |                                                  |
| `description`    | string, 10–600 characters                           | The same text sent to the industry match         |
| `placeId`        | string                                              | An `id` from `/api/places`                       |
| `teamSize`       | `"1"`, `"2-5"` or `"6+"`                            | People working there now, including the owner    |
| `industryCode`   | six digits                                          | The industry the owner confirmed                 |
| `mode`           | `"ranked"` or `"budget"`                            |                                                  |
| `budget`         | `{ "amount": number, "period": "month" \| "year" }` | Required in budget mode, not allowed otherwise   |
| `turnstileToken` | string                                              | From the Turnstile widget; each token works once |

The plan:

| Field         | Notes                                                                                                      |
| ------------- | ---------------------------------------------------------------------------------------------------------- |
| `id`          | 21 characters; the plan's link is `/plan/<id>`                                                             |
| `createdAt`   | ISO date-time. Plans are deleted after 12 months                                                           |
| `industry`    | The confirmed industry's code and title                                                                    |
| `location`    | Place, region and area names                                                                               |
| `degraded`    | `true` when the LLM was unavailable: roles are the closest matches, with `tier` and `reason` set to `null` |
| `roles`       | Up to 8, in order                                                                                          |
| `dataVersion` | The country pack the wages came from                                                                       |

Each role has `code` (the country's occupation code), `title`, `whatTheyDo`, `tier` (`first`, `next`, `grow` or
`null`), `reason` (or `null`), `suggestedHours` (`full` or `part`) and `wage`:

| Wage field                       | Notes                                                                                   |
| -------------------------------- | --------------------------------------------------------------------------------------- |
| `low`, `median`, `high`          | 10th percentile (or the published low), median, 90th percentile (or the published high) |
| `average`                        | The mean, when published                                                                |
| `isAnnual`                       | `true` when the figures are yearly pay rather than hourly                               |
| `geoLevel`, `geoName`            | `area`, `region` or `national`: the most local level with a published figure            |
| `source`, `refPeriod`, `comment` | The survey and period, as the publisher states them                                     |

`wage` is `null` when no level publishes a figure. Any of the numbers may be `null`.

Costs are not in the response. The site works them out from the wage with `estimateYearlyCost()` and the country's
rules in `packages/shared`, so they always match the tested formulas and change instantly between full-time and
part-time.

## `GET /api/plans/:id`

A saved plan, in the same shape. Answers `404` for an unknown or deleted id. The response has
`X-Robots-Tag: noindex`.
