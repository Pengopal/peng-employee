---
name: PengEmployee
description: Hiring plans for small business owners, from government wage data.
approved: 2026-11-29 (landing page and app screens shown to the owner as static mockups)
colors:
  background: '#ffffff'
  foreground: '#12224a'
  ink: '#12224a'
  primary: '#2b77c0'
  primary-foreground: '#ffffff'
  secondary: '#e9ebf0'
  muted: '#f5f6fa'
  muted-foreground: '#4a5a86'
  border: '#dfe3ef'
  ring: '#2b77c0'
  success: '#15803d'
  success-muted: '#ecfdf3'
  warning: '#b45309'
  warning-muted: '#fffbeb'
  destructive: '#dc2626'
typography:
  family: 'Geist Variable (bundled with @fontsource-variable/geist), system-ui fallback'
  mono: 'Geist Mono Variable (plan ids and share links only)'
  page-title: { fontSize: '1.75rem', fontWeight: 600, letterSpacing: '-0.025em', lineHeight: 1.2 }
  section: { fontSize: '1.125rem', fontWeight: 600, letterSpacing: '-0.015em' }
  role-name: { fontSize: '17px', fontWeight: 600 }
  body: { fontSize: '16px', lineHeight: 1.5 }
  label: { fontSize: '14px', fontWeight: 500 }
  caption: { fontSize: '13px' }
  numbers: 'tabular-nums wherever money is shown'
spacing:
  field-gap: '8px'
  section-gap: '24px'
  page-gap: '32px'
  page-width: 'intake 680px, plan 1120px (roles plus a 300px summary)'
radius: { sm: '4px', md: '8px (controls)', lg: '12px (cards, frames)', xl: '16px' }
controls:
  height: '44px for buttons, inputs, selects and segmented choices; 32px only for the small Full/Part switch'
motion: 'colour and transform transitions under 200ms; none when prefers-reduced-motion is set'
---

# PengEmployee design

## Look

Quiet and trustworthy, like a good bank letter: navy type on white, thin cool-grey rules, lots of air. The page
is about numbers, so numbers get the weight: tabular figures, one big yearly cost, ranges drawn as a thin bar
with the median marked.

## Colour

- **Navy ink `#12224a`** for all text and the logo's seats.
- **Pengopal blue `#2b77c0`** for the one main action on a screen, links and the selected state. 4.7:1 on white.
- **Muted text `#4a5a86`** for labels and captions (6.6:1 on white).
- **Selected choice** in a segmented control: `#e9ebf0` fill with navy text, never a navy fill.
- **Green `#15803d`** only for "Fits your budget". Never use colour alone: every state has a word.
- **The opal mosaic** (`/brand/opal-mosaic.webp`) appears only in the logo: the person in the mark and the
  "Employee" half of the wordmark. Deepened with `brightness(.7) saturate(1.25)` on white.

## Type

Geist, bundled with the site (the CSP allows no font CDN). Page titles 28px semibold with tight tracking; role
names 17px semibold; body 16px; labels 14px medium; captions 13px.

## Layout

- **Intake:** one column, 680px wide. On desktop the three steps sit on one page and open as you go; on a phone,
  one step per screen with a thin progress bar and the action pinned to the bottom.
- **Plan:** roles grouped under "Hire first", "Hire next" and "As you grow" on the left; a 300px summary on the
  right with the first hire's yearly cost and what the cost includes and leaves out. On a phone the summary
  becomes a bar above the roles and Share and Print pin to the bottom.
- **Frame:** a 64px top bar with the logo, the page, and a footer with every wage source, its licence and the
  privacy note.

## Logo

`components/Logo.tsx`: the First seat mark (32×32 grid: three 14px navy seats with 3.5px corners, the top-left
seat taken by a person in opal) and the wordmark "Peng" + opal "Employee", Geist 500. Standalone files in
`public/brand/` and `docs/images/logo-card.svg`. The favicon uses a blue gradient for the person, because
browsers do not load images inside favicons.

## Landing page

The approved marketing page (split hero with the intake form, the sample plan on a navy band, cost cards, the
sources statement, steps, questions, a closing action) was designed with the taste skill as a static mockup. It
is not part of this app yet; Task 19 decides where it lives.
