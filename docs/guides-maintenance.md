# Keeping the AI guides honest

The AI guides are hand-written, step-by-step how-tos that the hiring plan suggests in its "Get more done with AI"
section, and that anyone can browse at `/guides`.

- **Where they live:** one file per guide in `packages/shared/src/guides/library/`.
- **What checks them:** the `GuideSchema` in `packages/shared/src/guides/schema.ts`.
- **Why:** [the design spec](superpowers/specs/2026-11-30-ai-guides-design.md).

## The 183-day rule

Every guide has a `checkedOn` date: the day its steps were checked against the tool maker's help pages and its user
reviews were read.

- `packages/shared/src/guides/library.test.ts` fails when any guide's `checkedOn` is more than **183 days** old.
- A failing test fails CI, and a failing CI blocks the deploy. **A stale guide stops every release until someone
  re-checks it.** This is on purpose: AI tools change their buttons and plans every few months.

The failing test is the reminder. There is no separate schedule.

## Re-checking a guide

1. **Open the tool and follow the steps as a new user would.** Fix any button, menu or plan name that has changed.
2. **Open each `sources` link.**
   - Vendor help pages must still describe the steps.
   - Review pages must still exist. Read the newest reviews for new common problems, and add any that matter to
     `checks`.
3. **Run the link checker:**

   ```powershell
   pnpm exec vpx packages/shared/scripts/check-guide-links.ts
   ```

   - **"blocked"** means a review site refuses scripts (G2, Capterra, Trustpilot and others). Confirm those pages
     in a browser.
   - **"BROKEN"** must be fixed.

4. **Set `checkedOn` to today**, then run the file check and the tests:

   ```powershell
   pnpm exec vpx packages/shared/scripts/check-guide-files.ts
   ```

   ```powershell
   pnpm exec vp run @peng/shared#test
   ```

5. **Commit** with `fix(shared): re-check <slug> guide` and note what changed in that batch's research file.

Changing any guide's `checkedOn` changes the guide library's version. Plans made after that pick guides afresh.

## When a tool closes, drops its free plan or changes a lot

- **A tool closes:** remove it from `tools` and the steps. If the guide no longer works without it, retire the
  guide.
- **A free plan goes:**
  - Set `cost` to `paid`, or swap in a free tool that does the job.
  - Say so in the research file. For example, Mailchimp was dropped in batch 1 when its free plan was cut.
- **Big changes:** rewrite the steps from the vendor's current help pages, as if writing a new guide.
- **Retiring a guide:**
  1. Delete its file.
  2. Remove its import and its entry from `library/index.ts`.
  3. Run the tests.

  Old plans that picked it skip it quietly. Never reuse a retired slug for a different guide.

## Writing rules (spec §5)

- Grade 8 language. Explain any term like "prompt" the first time it appears.
- Steps name the real buttons and menus as they appear on `checkedOn`.
- Prompts to copy are complete, with placeholders in square brackets: `[your business name]`.
- Give at least two tool options where two exist. Put a free or open-source option first where one does the job.
- **Not allowed:**
  - prices
  - claims like "saves X hours"
  - affiliate or tracking parameters in links (`utm_`, `ref=`, `aff`)

  Tests reject currency amounts and tracking links.

- Numbers are fine where they are instructions ("step 3", "up to ten stops").
- Every guide has `checks`: what to verify, what not to paste into an AI tool, and the legal points the owner must
  confirm locally.

## Choosing tools

A tool goes into a guide only when all of these hold:

- It is **popular and established**, not obscure.
- It has a **published privacy policy**.
- It has **good real-user reviews**:
  - at least one source on G2, Capterra, Trustpilot or an app store;
  - common complaints go into `checks`.
- It has a **free plan or free use** where possible. A paid-only tool is named as an option, never the only path,
  unless the guide is marked `paid`.
- It works in **every country the guide lists**.
- **Vendor documentation comes before blogs** as a source.

## Adding a batch

1. **Research and write the guides,** one file each in `packages/shared/src/guides/library/`, following the rules
   above. Record what was checked, kept and dropped in `docs/guides/batch-N-research.md`.
2. **Add each new guide to `library/index.ts`**: one import and one entry in `GUIDES`, in alphabetical order.
   `check-guide-files.ts` validates files that are not in the index yet.
3. **Add the batch's sector groups to `COVERED_SECTORS`** in `packages/shared/src/guides/sectors.ts`. The coverage
   test then requires at least 4 guides for each of those sectors in each country.
4. **Run the file check, the link check and all tests.**
5. **Spot-check:** the owner tries two or three of the new guides in the real tools before the batch ships, and the
   outcome goes in the research file.

**Planned batches:**

- **Batch 2:** 20 guides for `professional`, `health-care` and `personal-services`.
- **Batch 3:** 20 guides across the remaining groups.
