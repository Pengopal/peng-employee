---
name: PengEmployee
description: Hiring plans for small business owners, from government wage data.
original-brand-approved: 2026-11-29
colors:
  background: '#ffffff'
  foreground: '#12224a'
  ink: '#12224a'
  canvas: '#f4f7fc'
  primary: '#2164aa'
  primary-foreground: '#ffffff'
  secondary: '#e8effa'
  muted: '#f5f6fa'
  muted-foreground: '#4a5a86'
  border: '#dfe3ef'
  ring: '#2164aa'
  success: '#15803d'
  success-muted: '#ecfdf3'
  warning: '#b45309'
  warning-muted: '#fffbeb'
  destructive: '#dc2626'
typography:
  family: 'Geist Variable (bundled with @fontsource-variable/geist), system-ui fallback'
  mono: 'Geist Mono Variable (plan ids and share links only)'
  page-title:
    { fontSize: '1.875–2.25rem', fontWeight: 600, letterSpacing: '-0.04em', lineHeight: 1.2 }
  section: { fontSize: '1.125rem', fontWeight: 600, letterSpacing: '-0.015em' }
  role-name: { fontSize: '20px', fontWeight: 600 }
  body: { fontSize: '16px', lineHeight: 1.5 }
  label: { fontSize: '14px', fontWeight: 500 }
  caption: { fontSize: '13px' }
  numbers: 'tabular-nums wherever money is shown'
spacing:
  field-gap: '8px'
  section-gap: '24px'
  page-gap: '32px'
  page-width: '1152px frame with a 256px intake rail or 296px plan summary at desktop widths'
radius: { sm: '4px', md: '8px (controls)', lg: '12px (cards, frames)', xl: '16px' }
controls:
  height: '44px for buttons, inputs, selects and segmented choices; 32px only for the small Full/Part switch'
motion: 'colour and transform transitions under 200ms; none when prefers-reduced-motion is set'
---

# PengEmployee design

## Look

White work areas sit on a cool blue canvas. Navy type and strong section headings make the active step and
current plan tab easy to find. Role cards give published wages and yearly estimates separate surfaces, with
tabular figures for both.

## Colour

- **Navy ink `#12224a`** for all text and the logo's seats.
- **Blue `#2164aa`** for primary actions, links and focus.
- **Muted text `#4a5a86`** for labels and captions (6.6:1 on white).
- **Selected choice** in a segmented control uses `#e8effa` with navy text. Active plan tabs use navy with white text.
- **Green `#15803d`** only for "Fits your budget". Never use colour alone: every state has a word.
- **The opal mosaic** (`/brand/opal-mosaic.webp`) appears only in the logo: the person in the mark and the
  "Employee" half of the wordmark. Deepened with `brightness(.7) saturate(1.25)` on white.

## Type

Geist is bundled with the site. App page titles are 30–36px semibold with tight tracking. Body copy is 16px,
labels are 14px and captions are 13px.

## Layout

- **Intake** shows one active step alongside a progress rail with completed answers. A progress bar takes the
  place of the rail on phones. Back controls return to earlier steps with the business details filled in.
- **Plan** opens on the first available group of roles. Tabs show hiring stages or budget groups, cost rules,
  and AI guides when available. The desktop summary and actions stay on the right. On phones the summary moves
  above the tabs and the actions sit at the bottom of the screen. Print includes all sections.
- **Guides** use a filter rail alongside the desktop library. Guide articles group setup, tools, steps and sources.
- **Frame:** a 64px top bar with the logo, the page, and a footer with every wage source, its licence and the
  privacy note.

## Logo

`components/Logo.tsx`: the First seat mark (32×32 grid: three 14px navy seats with 3.5px corners, the top-left
seat taken by a person in opal) and the wordmark "Peng" + opal "Employee", Geist 500. Standalone files in
`public/brand/` and `docs/images/logo-card.svg`. The favicon uses a blue gradient for the person, because
browsers do not load images inside favicons.

## Landing page

The navy hero pairs the headline and primary action with an interactive example plan. A source strip leads into
three how-it-works cards. Separate sections cover employer costs, AI guides, wage sources and privacy before
the final action.
