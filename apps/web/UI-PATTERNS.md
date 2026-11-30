# PengEmployee web: UI checklist

Every page in `src/pages` follows these lines. The look was approved on 2026-11-29 (`DESIGN.md`). "Settled by"
names what decided each line.

| Role                                                          | Use                                                                                                                                  | Settled by                 |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | -------------------------- |
| Page frame                                                    | Rendered inside `Shell`: top bar with `Logo` and an optional action, `main#main`, footer with sources, licences and the privacy note | approved mockups           |
| Brand                                                         | `Logo` (First seat mark + "PengEmployee" wordmark); `LogoMark` alone where space is tight                                            | owner's choice, 2026-11-29 |
| Page title                                                    | One `h1`, 28px semibold, with a muted lead line under it                                                                             | approved mockups           |
| Primary action                                                | At most one `Button` (default = Pengopal blue) per screen; others `secondary`, `outline` or `link`                                   | approved mockups           |
| Short choice (team size, ranked or budget, full or part time) | `Segmented` (a radio group); `size="sm"` only for the Full/Part switch on a role                                                     | approved mockups           |
| Longer choice                                                 | `Select`                                                                                                                             | shadcn                     |
| Form fields                                                   | `Label` + `Input`/`Textarea` stacked in `grid gap-2`, 44px tall; the server's message under the field                                | peng-opa pattern           |
| Show more (what they do, details, codes)                      | `Disclosure` (native details); codes appear only inside it                                                                           | AGENTS.md rule 4           |
| Intake progress on a phone                                    | `StepProgress` with a "Step N of 3" label                                                                                            | approved mockups           |
| Money                                                         | `formatMoney` / `formatWage` from `src/format.ts`, never hand-built strings; tabular figures; costs labelled "Estimate"              | plan Task 12, spec         |
| Fits / does not fit                                           | A 6px dot plus the word, green only for "fits"                                                                                       | approved mockups           |
| Failed request                                                | The message from `en.errors`, with the request id small; transient success → `toast` (sonner)                                        | plan Task 13               |
| Loading                                                       | `Skeleton` shaped like the content; buttons say what is happening and are disabled                                                   | peng-opa pattern           |
| Data                                                          | TanStack Query; all calls through `api` in `src/api/client.ts`, which checks every response against the shared schema                | plan Task 12               |
| Copy                                                          | Every string from `src/copy/en.ts`; user and AI text rendered as plain text                                                          | AGENTS.md rules 5 and 8    |
| Icons                                                         | lucide-react, `size-4`, decorative ones `aria-hidden`                                                                                | peng-opa pattern           |
| Focus                                                         | 2px blue outline offset 2px on every focusable element; skip link first                                                              | DESIGN.md                  |
| Outside link (tool, source)                                   | `a` with `target="_blank" rel="noopener noreferrer"`, `text-primary underline-offset-4 hover:underline`; print shows the URL         | CostExplainer, plan Task 5 |
| AI guide in a list                                            | `GuideCard`: same card frame as `RoleCard`, cost and effort as a muted line, an outline "Open the guide" button                      | plan Task 4                |
| Text to copy (an AI prompt)                                   | A tinted `figure` with an outline Copy button (`navigator.clipboard`, `toast`), hidden in print                                      | plan Task 5                |
