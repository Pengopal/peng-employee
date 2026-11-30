# peng-employee — AI guides: design

Date: 2026-11-30
Status: draft after builder check, awaiting the owner's approval
Builds on: [2026-11-28-peng-employee-design.md](2026-11-28-peng-employee-design.md). Everything there still holds
unless this document says otherwise.

## 1. Intent and why

By the end of 2026 a small business can get real work done with AI assistants and agents (Claude, ChatGPT, Grok,
Gemini, Copilot), with the AI features built into tools it already pays for, and with free or open-source tools.
A two-person bakery can now answer customer messages after hours, keep its books, write its menu descriptions and run
its social posts with far less staff time than before. Most owners don't know which of these are real, cheap and
safe, or how to set one up.

The hiring plan already answers "who should I hire first, and what will they cost?". This feature adds a second
answer beside it: **"what can my business get done with AI, and exactly how do I set it up?"**. It shows the owner
real value, using the same promise as the rest of the app: **nothing is made up**.

The owner's words: use cases that are "genuinely useful and possible and cheap", "not generic advice but actual use
advice", telling "in detail what exactly they should do to get that done", "explained in a way a non-technical person
can also get and set up and follow", with "the sources to the tools so they can follow".

## 2. Goals, non-goals, anti-goals

### Goals

1. **A guide library of at least 80 researched guides, released in batches:** 40 in the first release, then 20,
   then 20 (§6). Each guide is one concrete job (for example "Answer customer
   emails after hours with an AI draft you approve"), with numbered setup steps that a non-technical owner can follow
   from start to finish.
2. **Every plan gets a "Get more done with AI" section** below the hires (and below the budget groups in budget mode),
   with **3 to 5 guides** picked for this business's sector, country and description. Each one shows as a short card
   with a plain "why it fits you" line, and opens the full guide.
3. **A full guide page per guide** at `/guides/<slug>`. It can be shared, printed, and opened without making a plan.
4. **An "All guides" page** at `/guides`, filterable by sector and by job area (the eight areas in §5), and linked from the landing page and the header.
5. **Every tool link goes to the tool's own official page,** and every guide lists its sources and the date it was
   last checked.
6. **Popular, safe tools only (owner's call).** A tool is used only if it is widely used and well known, from an
   established vendor, has a published privacy policy that says how business data is used, and has good real-user
   reviews. Obscure, new or poorly reviewed tools are left out even when they are cheaper.
7. **Cheap first.** Each guide leads with a free or low-cost way to do the job. Paid-only guides are allowed only where
   nothing free does the job well, and they say so.

### Non-goals (this release)

- AI changing which roles are hired, or moving roles to "later". The hires and their costs stay exactly as they are.
- Prices in dollars or pounds, and claims about hours saved. Tool prices change every few months and time savings
  aren't measured anywhere we can cite.
- Sign-ups, affiliate links, referral codes or any money from tool vendors.
- Writing guides with an LLM at request time.
- Other parts of a business plan (marketing plan, finances). Possible later, as separate work.
- Languages other than English.

### Anti-goals (failure even if it works)

- **Invented steps.** A menu name, setting, button or link that doesn't exist in the real tool.
- **Generic advice.** "Use AI to improve your marketing" with no steps is a failure.
- **Overselling.** Every guide says what to check and what not to paste in. Nothing promises results.
- **Reading as an advert.** Tool names are examples, with at least two options where two exist, including a free or
  open-source one where possible.
- **Stale guides shown as current.** A guide past its re-check date is caught by a test before it ships.
- **Unsafe advice.** No guide tells an owner to paste card numbers, passwords, health records or other people's
  personal details into an AI tool, or to let an agent send money or sign anything without them.

## 3. Constraints

- All of the parent design's rules apply:
  - The LLM never produces numbers, prices or links (AGENTS.md rule 3).
  - User and LLM text renders as plain text (rule 5).
  - Plain language at about grade 8, and all UI strings live in `apps/web/src/copy/en.ts` (rule 8).
  - Tests come first (rule 1), and docs change with the code (rule 9).
- **Guide text is curated data, not UI copy,** so it lives with the guides, not in `en.ts`. The labels around it
  ("Get more done with AI", "Steps", "What you need") go in `en.ts`.
- **Links:** only links written in the guide files are rendered as `<a>`, each `https`, opening in a new tab with
  `rel="noopener noreferrer"`. The LLM's "why it fits you" line keeps the existing rule: one with digits, currency or a
  URL is dropped.
- **No new third-party requests from the browser.** No tool logos fetched from other sites and no embeds. The
  Content-Security-Policy in `apps/web/public/_headers` stays as it is.
- **Free LLM budget:** no extra LLM call per plan. Guide picking rides in the existing ranking call.
- **D1 daily write limit:** guides are not stored in D1. A plan stores only the picked guide slugs and their "why"
  lines inside the existing `plan.result` JSON, so there's no migration.
- **Old saved plans must still open.** `Plan.guides` defaults to an empty list when it's missing.

## 4. Approaches

|       | Approach                                                                                       | Trade-off                                                                                                                           | Verdict                 |
| ----- | ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| **A** | Guides as typed data files in the repo; the LLM picks from them; a page per guide and an index | An update means a commit, but deploys already run on push. Every change is reviewed and tested                                      | **Chosen by the owner** |
| B     | Guides stored in D1 and loaded by a script, like wage data                                     | Updates without a code change, but it costs D1 writes (the daily limit was already hit once), adds a loader, and has no review step | Rejected                |
| C     | The LLM writes setup steps live for each business                                              | Most personal, but it will invent menus, settings and links, which breaks the app's core promise                                    | Rejected                |

## 5. What a guide contains

One file per guide, `packages/shared/src/guides/<slug>.ts`, exporting a value checked by a Zod schema `GuideSchema`.
Each guide has:

| Field       | Meaning                                                                                                                                                                                                                                          |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `slug`      | URL name, lowercase words with dashes, unique                                                                                                                                                                                                    |
| `title`     | The job, as a verb phrase: "Answer customer emails after hours"                                                                                                                                                                                  |
| `summary`   | One or two sentences: what changes for the owner                                                                                                                                                                                                 |
| `area`      | One of `customers`, `money`, `marketing`, `paperwork`, `scheduling`, `operations`, `hiring-people`, `learning`                                                                                                                                   |
| `sectors`   | Sector groups the guide is meant for, or `['all']` (see §6)                                                                                                                                                                                      |
| `countries` | Which of `CA`, `US`, `GB` it works in (some tools aren't in all three)                                                                                                                                                                           |
| `cost`      | `free`, `free-plan` (free plan, paid extras) or `paid`. No amounts                                                                                                                                                                               |
| `effort`    | `under-an-hour`, `an-afternoon` or `a-few-days` (setup time, a band, not a promise)                                                                                                                                                              |
| `skill`     | `none` (just sign up and type) or `some` (connects two tools or edits a template)                                                                                                                                                                |
| `youNeed`   | Short list: accounts, devices or files needed before starting                                                                                                                                                                                    |
| `tools`     | 1–4 entries: `{ name, url, kind: 'assistant' \| 'built-in' \| 'app' \| 'open-source', note }`, where `url` is the tool's own official page                                                                                                       |
| `steps`     | 4–12 numbered steps. Each step has a `title` and a `body` of plain sentences, optionally an `example` (a prompt to copy, written in full), and optionally a `tip`                                                                                |
| `checks`    | 1–4 "check before you rely on it" lines (accuracy, privacy, what not to paste in)                                                                                                                                                                |
| `sources`   | 2–6 `{ title, url, kind: 'vendor' \| 'reviews' \| 'independent' }`: the vendor help pages the steps were checked against, and at least one real-user review source (for example G2, Capterra, Trustpilot or app store reviews) for the main tool |
| `checkedOn` | ISO date the steps and links were last checked against the real tool                                                                                                                                                                             |
| `priority`  | Whole number; lower shows first when guides are filled in without the LLM (§7) and on `/guides`                                                                                                                                                  |

**Writing rules for guide text** (enforced in review; the last three also by tests):

- Grade 8 language. No unexplained jargon; a term like "prompt" is explained the first time.
- The steps name the real buttons and menus as they appear on `checkedOn`.
- Prompts to copy are complete, with placeholders in square brackets: `[your business name]`.
- At least two tool options where two exist, and a free or open-source option first where one does the job.
- No prices, no "saves X hours", no affiliate or tracking parameters in URLs (`utm_`, `ref=`, `aff`).
- A guide may contain numbers where they are instructions ("step 3", "set it to 24 hours"), because this is curated,
  reviewed text, not LLM output.

## 6. Sectors, coverage and batches

**Batches (owner's call):**

- **Batch 1, 40 guides, ships with the code:** about 25 `all` guides plus 5 each for food service and accommodation
  (72), retail (44–45) and construction and trades (23).
- **Batch 2, 20 guides:** professional services (54), health and care (62), personal and repair services (81),
  5 each.
- **Batch 3, 20 guides:** the remaining sectors below, 4 each for as many as fit, chosen by how often owners pick them.
- The per-sector coverage test (§9) lists the sectors covered so far, and each batch adds its sectors to that list.

Guides are tagged by **sector group**, a named group of NAICS code prefixes defined once in `packages/shared`. A plan's
group is the one whose prefix is the longest match for the confirmed industry code. Groups are used rather than
plain 2-digit sectors because NAICS files some obvious small businesses away from their customers' idea of them. For
example, "Retail Bakeries" (311811) sits under manufacturing (31), but it belongs with food and drink. The groups and
prefixes are `food-drink` (72, 311, 312, 445), `retail` (44, 45), `trades` (23), `professional` (54), `health-care`
(62), `personal-services` (81), `transport` (48, 49), `real-estate` (53), `arts-recreation` (71), `education` (61),
`agriculture` (11), `making` (31, 32, 33) and `admin-cleaning` (56). An industry that matches no group gets `all`
guides only. _(Design call, made while planning.)_

**Coverage target:**

- About 25–30 `all` guides that every business can use: email, bookkeeping, invoices, scheduling, reviews, social
  posts, website text, meeting notes, policies, job ads, and learning a new skill.
- At least **4 sector guides for each sector small owners commonly pick**:
  - food service and accommodation (72)
  - retail (44–45)
  - construction and trades (23)
  - professional services (54)
  - health and care (62)
  - personal and repair services (81)
  - transport (48–49)
  - real estate (53)
  - arts and recreation (71)
  - education (61)
  - agriculture (11)
  - manufacturing and making (31–33)
  - admin and cleaning services (56)
- Sectors with fewer than four guides get `all` guides only, and that's fine.

## 7. Picking guides for a plan

- **Candidates:** every guide whose `countries` includes the plan's country and whose `sectors` includes the plan's
  sector group or `all`. That's at most about 40, so no vector search is needed.
- **The LLM pick:** the existing ranking call gets a second list, `<guides>`, with one line per candidate:
  `slug: title. summary`. Its output schema gains:

  ```
  guides: [{ slug, why }]  // 3 to 5 entries
  ```

  - `why` is one plain sentence about this business.
  - It's sanitized like role reasons: known slugs only, no duplicates, at most 5, and the `why` is dropped (set to
    null) if it has digits, currency or a link.

- **Fallback when the LLM is down or returns fewer than 3 valid guides:** fill up to 3 from the candidates in a fixed
  order. Sector guides come first, then `all` guides, each in the order given by a `priority` number in the guide
  file. The filled-in ones have `why: null`. The plan isn't marked degraded for this. Degraded still means roles only.
- **Caching:** the cached ranking includes the guide picks, and the cache key gains the guide library version (a hash
  of the slugs and `checkedOn` dates), so editing guides doesn't serve stale picks.
- **What a plan stores:** `guides: [{ slug, why }]`.
  - The guide's text is read from the current library when the plan is shown, so fixes reach old plans.
  - A slug no longer in the library is skipped.

## 8. What the owner sees

**On the plan page,** a section "Get more done with AI" after the hires. Each card shows:

- the title
- the cost band ("Free", "Free plan", "Paid")
- the setup band ("Under an hour")
- the "why it fits you" line, when there is one
- the tool names
- an "Open the guide" link to `/guides/<slug>`

A one-line note under the heading says the guides are checked by hand, show no prices, and name tools as examples, not
endorsements. Printing the plan prints the cards, not the full guides.

**The guide page `/guides/<slug>`:**

- title, summary, and the cost, setup and skill bands
- "What you need"
- the numbered steps, with copyable prompts and a Copy button on each prompt
- "Check before you rely on it"
- the tools, with links
- sources, and "Last checked <month year>"
- a link back to the plan it was opened from, when there is one, and to all guides

It prints cleanly.

**The all-guides page `/guides`:**

- a short intro
- filters for sector and job area (plain words, never NAICS codes)
- a list of guide titles with their bands

The landing page gets a short section and nav link pointing to it.

**Mobile:** all three fit a 375 px screen, the same as the existing pages, and are checked the same way in e2e.

## 9. Keeping guides honest

**Tests in `packages/shared`** check every guide:

- It passes `GuideSchema`.
- Slugs are unique.
- Every `url` is `https` and free of tracking parameters.
- `checkedOn` is no more than **183 days** before the date the tests run, so a stale guide fails CI and blocks the
  deploy until someone re-checks it.
- Each sector in §6 that's listed as covered has at least 4 guides.
- No guide text has a currency amount (`$`, `£`, `CA$`, `US$` followed by a digit).

**Research process for each guide (builder, owner's call: "check research properly"):**

- Choose tools by the §2 goal 6 rule: popular, established, published privacy policy, good real-user reviews.
- Check every step against the vendor's current help pages, and list those pages as `sources`.
- Read real-user reviews (G2, Capterra, Trustpilot, app store reviews, or owner forums) for the main tool. Use them
  to confirm it works for small businesses, and to find common problems, which go into `checks`. List at least one
  as a source.
- Prefer each vendor's own documentation over blogs.
- Where steps differ by plan or country, say so in the step.
- Open every link to confirm it loads and is the official page.
- `checkedOn` means: steps checked against the vendor's help pages, and reviews read, on that date. The guide page
  says "Checked against the tool makers' help pages and user reviews, <month year>".
- The owner spot-checks two or three guides from each batch in the real tools before the batch ships.

**`docs/guides-maintenance.md`** (new) says:

- how to re-check a guide and bump `checkedOn`
- what to do when a tool closes or changes a lot (remove the guide or rewrite the steps)
- the writing rules from §5

**A scheduled reminder is out of scope.** The failing date test is the reminder.

## 10. Calls made in this design (easy to change)

- Guides live in `packages/shared` so both the API (picking) and the web app (rendering) read the same files.
- The plan gets **3 to 5** guides.
- The re-check window is **six months**.
- Effort, cost and skill are bands, never numbers.
- Sector comes from named groups of NAICS prefixes, longest match wins (§6).
- Tool links open in a new tab.
- No tool logos, to keep the CSP closed and avoid trademark questions.

## 11. Left to the builder

- The exact list of guides, within the coverage targets, chosen for being genuinely useful, possible and cheap for
  small owners in late 2026.
- The visual design of the cards and guide pages, following the existing plan page and landing page.
- How the Copy button confirms (toast or inline).
- Whether the guide files are grouped in folders by area.
