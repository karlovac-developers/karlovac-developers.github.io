---
name: Karlovac Developers
description: A warm champagne-and-gold community meetup site, set in Inter with an Exo 2 accent, that reads like a well-kept notice board for local developers.
colors:
  gold-primary: "#a16207"
  gold-primary-hover: "#8a5303"
  gold-deep: "#713f12"
  gold-champagne: "#f9edc9"
  gold-champagne-soft: "#fdf7e7"
  gold-outline: "#d9ba7b"
  gold-star: "#c3963d"
  periwinkle: "#7d8ff2"
  periwinkle-subtle: "#eef0fd"
  ink-sunglass: "#141417"
  ink-deepest: "#0a0a0d"
  ink-body: "#243a47"
  ink-muted-on-wash: "#41535e"
  ink-muted: "#61727c"
  ink-quiet: "#8a98a1"
  ink-rule: "#b8c2c9"
  ink-hairline: "#dce2e6"
  ink-code-chip: "#eef1f3"
  ink-tertiary-band: "#f8f9fa"
  paper: "#ffffff"
  success: "#198754"
  warning: "#ffc107"
  danger: "#c8102e"
typography:
  display:
    fontFamily: "Exo 2, Inter, sans-serif"
    fontSize: "4rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  lead:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.75
  label:
    fontFamily: "Exo 2, Inter, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    letterSpacing: "0.04em"
rounded:
  sm: "0.25rem"
  md: "0.375rem"
  lg: "0.5rem"
  xl: "1rem"
  pill: "50rem"
  circle: "50%"
spacing:
  xs: "0.25rem"
  sm: "0.5rem"
  md: "1rem"
  lg: "1.5rem"
  xl: "3rem"
  xxl: "4.5rem"
  section: "4.5rem"
components:
  button-primary:
    backgroundColor: "{colors.gold-primary}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "0.6rem 1.4rem"
    height: "2.625rem"
  button-primary-hover:
    backgroundColor: "{colors.gold-primary-hover}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.gold-primary}"
    rounded: "{rounded.pill}"
  button-secondary:
    backgroundColor: "{colors.ink-sunglass}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
  button-ghost:
    textColor: "{colors.gold-deep}"
    rounded: "{rounded.pill}"
  card:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.xl}"
    padding: "1.5rem"
  badge-soft:
    backgroundColor: "{colors.gold-champagne-soft}"
    textColor: "{colors.gold-deep}"
    rounded: "{rounded.pill}"
    padding: "0.28em 0.7em"
  tag:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.pill}"
    padding: "0.2em 0.65em"
  filter-chip-active:
    backgroundColor: "{colors.gold-champagne-soft}"
    textColor: "{colors.gold-deep}"
    rounded: "{rounded.pill}"
    height: "2.25rem"
  input-field:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-body}"
    rounded: "{rounded.md}"
    padding: "0.5rem 0.75rem"
    height: "2.75rem"
  callout:
    backgroundColor: "{colors.gold-champagne-soft}"
    rounded: "{rounded.lg}"
    padding: "1.5rem"
  footer:
    backgroundColor: "{colors.ink-sunglass}"
    textColor: "{colors.ink-hairline}"
---

# Design System: Karlovac Developers

## Overview

**Creative North Star: "The Champagne Notice Board"**

A local meetup's site should feel like a well-kept notice board in a good café: warm, tidy, every card pinned in its own place, and nothing shouting. The theme is Popular's marquee gold and sunglass black; the site softens it into champagne washes behind white cards, with deep gold for links and a single periwinkle accent held in reserve.

The mode is mostly Read and Operate: an events list, a jobs wall, a companies directory and a handbook that people scan, filter and come back to. Only the home page persuades, lightly. So the system favors legible measure, full-border cards, quiet shadows and honest labels over atmosphere. It is bilingual (Croatian first, English at `/en/`) and every string is a dictionary entry, so layouts must survive longer words without wrapping nav labels or breaking cards.

Inter is the deliberate incumbent body face. Exo 2 (a squared geometric face with Croatian letters, replacing the theme's Quantico) is a small accent for dates, year headings, brand sub-line and numbers.

**Key Characteristics:**
- Champagne-wash bands (hero, page hero, notice) alternating with white sections and one dark ink footer.
- Pill buttons, pill chips, 1rem-rounded cards; hairline borders plus soft ink-tinted shadows.
- Gold is the single voice; periwinkle appears only as a rare accent button.
- Gentle motion: 120-320ms ease-out lifts and fades, no bounces; disabled under reduced motion for scrolling.
- Text is always from i18n dictionaries; mock content is always labelled.

## Colors

A warm gold-and-ink palette: one saturated brand hue, a deep-ink neutral family with a cool blue-grey cast, and tinted champagne surfaces.

### Primary
- **Marquee Gold** (#a16207, `--color-primary`): primary buttons, active nav text, icons in meta lines, quote marks, focus ring base (45% alpha). Hover darkens to **Burnished Gold** (#8a5303).
- **Deep Gold** (#713f12, `--gold-700`, `--text-link`): link text, active filter and chip text, anything gold that must pass contrast on a tint. Link hover is Marquee Gold.
- **Champagne** (#f9edc9, `--surface-wash`): hero, page hero, event date block, notice banner, "available" job badge. **Soft Champagne** (#fdf7e7, `--gold-50`): active chips, hover rows, callouts, soft badges.
- **Gold Rule** (#d9ba7b) borders callouts; **Star Gold** (#c3963d) is a ramp stop; the footer stat numerals use `--gold-300` (#d9ba7b) on ink.

### Secondary
- **Sunglass Black** (#141417, `--color-secondary`): secondary and dark buttons, strong text, footer band.

### Tertiary
- **Periwinkle** (#7d8ff2, `--color-accent`): the accent button only, with `#eef0fd` as its subtle tint. Rare by design.

### Neutral
- **Ink Body** (#243a47): body text. **Ink Muted** (#61727c): captions, card text, meta. **Ink Muted on Wash** (#41535e): the muted text color re-pointed on champagne surfaces for contrast.
- **Hairline** (#dce2e6): default card and table borders. **Rule** (#b8c2c9): stronger borders. **Quiet** (#8a98a1): social icons, footer meta.
- **Tertiary Band** (#f8f9fa), **Code Chip** (#eef1f3), **Code Block** (#0a0a0d), **Paper** (#ffffff).
- Semantic: success #198754 (soft #e6f3ec / #0f6e44), warning #ffc107 (soft #fff7e0 / #946a00), danger #c8102e (soft #fde7ea / #a01023).

### Named Rules
**The One Voice Rule.** Gold is the only brand hue on a screen; periwinkle is a rare exception, never a second theme.
**The Wash Contrast Rule.** On champagne surfaces (`.g-bg-wash`, `.g-hero`, `.g-pagehero`, `.g-event__date`, `.g-notice`) muted text is re-pointed to #41535e and gold text uses Deep Gold. Never put Ink Muted or Marquee Gold small text on a wash.

## Typography

**Display Font:** Exo 2 (with Inter, sans-serif); set at runtime by `BRAND.fontDisplay` in `src/config.ts`
**Body Font:** Inter (with system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial)
**Label/Mono Font:** Exo 2 for small caps labels; `ui-monospace` stack for code

**Character:** Inter carries everything with neutral clarity; Exo 2's squared forms echo the logo wordmark and mark only dates, numerals and small structural labels. Both fonts are self-hosted (no Google Fonts requests).

### Hierarchy
- **Display** (700, 4rem / 2.75rem under 920px, 1.15): home hero h1 only.
- **Headline** (700, 2.25rem / 1.9rem on mobile, 1.15, -0.02em): h1 elsewhere is 3rem (2.25rem mobile); h2 is 2.25rem.
- **Title** (600, 1.375rem, 1.3): card and event titles; h3 is 1.75rem at 600.
- **Body** (400, 1rem, 1.6): UI and card text. Long-form prose uses 1.125rem at 1.75.
- **Label** (Exo 2, 700, 0.75rem, 0.04em, uppercase): event weekday, brand sub-line, footer column titles, docs TOC label.

Measure: long-form text (prose paragraphs and list items, callout bodies, event bodies, section leads, page hero lead) is capped at 58ch, about 72 characters per line in Inter. Headings use `text-wrap: balance`; paragraphs, list items and captions use `text-wrap: pretty`.

### Named Rules
**The Single Workhorse Rule.** Inter for everything readable; Exo 2 only for dates, numerals and structural labels. Never set a paragraph in Exo 2.
**The No Eyebrow Rule.** No kicker or eyebrow label sits above a heading. The `.g-card__eyebrow` class survives only as plain muted sentence-case meta (month, authors), not an uppercase label.

## Layout

A 1140px centered container with 1.5rem gutters; reading columns are 52rem. Sections breathe at 4.5rem vertical padding (3rem under 920px); small sections use 3rem. Grids are 2 or 3 equal columns with a 1.5rem gap and collapse to one column at 920px (docs, hero, event rows and feature blocks too). The spacing scale is the Bootstrap 0.25rem ladder: 4, 8, 16, 24, 48, 72, 96px.

Home grids size their columns to the number of cards (`.kd-fit`, with `--kd-n` set per grid), so two cards fill two columns instead of leaving a gap. Jobs use `repeat(auto-fill, minmax(18rem, 1fr))`; the photo gallery uses minmax(180px, 1fr). The companies directory is a table that becomes stacked rows under 760px, with chips in a horizontal scroll strip.

Header is sticky, translucent white with a blur. From 921px nav links stay on one line (`white-space: nowrap`, tighter padding between 921 and 1100px); below 920px nav becomes a toggled drop panel. Touch targets are at least 2.25rem for filter chips, 2.75rem for form fields, 2.5rem for mobile chips, with a 44px token available.

## Elevation & Depth

Hybrid, restrained: surfaces are separated first by hairline borders and champagne tonal bands, then by very soft ink-tinted shadows (rgb 20,42,54). Cards sit at `--shadow-sm` and lift on hover; a gold glow appears only on a hovered primary button.

### Shadow Vocabulary
- **xs** (`0 1px 2px rgba(20,42,54,.06)`): hairline lift.
- **sm** (`0 2px 8px rgba(20,42,54,.08)`): cards, persona, checklist, prose images.
- **md** (`0 6px 20px rgba(20,42,54,.10)`): feature media.
- **lg** (`0 16px 40px rgba(20,42,54,.14)`): hovered cards, hero media.
- **brand** (`0 10px 28px rgba(161,98,7,.25)`): hovered primary button only.
- **focus** (`0 0 0 .25rem` gold at 45%): every `:focus-visible`; form fields in the companies directory use a 2px gold outline instead.

### Named Rules
**The Lift-On-Hover Rule.** Cards rise 4px (`translateY(-4px)`, 320ms ease-out) and deepen to the lg shadow on hover; buttons rise 1px. Nothing bounces.

## Shapes

Soft and rounded. Cards, images and hero media use 1rem; personas, callouts, FAQ items and post navigation use 0.5rem; inputs and brand marks 0.375rem; inline code 0.25rem. Buttons, badges, tags, chips, pager items and nav links are full pills (50rem). Avatars and icon medallions are circles. Cards carry a full 1px border; the hero and feature media add a 4px white frame.

## Components

### Buttons
- **Shape:** full pill (50rem), 2.625rem tall, 2px transparent border, semibold, 0.6rem 1.4rem padding. Sizes sm (2rem) and lg (3.25rem).
- **Primary:** Marquee Gold fill, white text. Hover: Burnished Gold, 1px lift, gold glow.
- **Outline:** gold text and border; fills gold on hover. On champagne washes it uses Deep Gold for contrast.
- **Secondary / Dark:** sunglass black fill. **Ghost:** Deep Gold text, soft champagne on hover. **Accent:** periwinkle, rare.
- **Mock button:** `.kd-btn-mock`, not-allowed cursor, 75% opacity, carries the MockBadge.

### Chips and tags
- Filter chips: pill, hairline border, 2.25rem tall; active = soft champagne fill, gold border, Deep Gold text. Tags: pill with a leading "#". Badges: pill, xs semibold, solid or soft tint.
- **MockBadge:** a dashed-outline uppercase xs pill reading "PRIMJER" / "EXAMPLE".

### Cards / Containers
- 1rem corners, white, 1px hairline border, sm shadow, 1.5rem padding, optional 16:9 media with a champagne placeholder. Job cards align "recommended by" and the action to the bottom edge. The speaker invite is a dashed gold outline on transparent, not a speaker card.
- Pull quotes and testimonials use a large gold opening quote mark in the display font instead of a side bar.

### Inputs / Fields
- White, 1px hairline border, 0.375rem corners, 2.75rem tall, a small label above in sm medium. Focus: 2px gold outline with gold border.

### Navigation
- Pill links, medium weight, 1rem; hover turns gold; active = gold text on soft champagne. Dropdown subnav opens on hover or focus. The language switch is semibold with 0.04em tracking. Below 920px: a toggle button and a full-width drop panel; the header CTA hides.

### Event row
- Three columns: a 160px champagne date block (Exo 2 weekday in Deep Gold, bold day, muted time), the body, and an aside for actions. Collapses to a single column on mobile. The date also sits under the title on the event page.

### Docs and footer
- Handbook: 260px sticky TOC with its own scroll, active entry gold on soft champagne; on mobile it becomes a pill row.
- Footer: sunglass black band, light-grey underlined links, circular translucent social buttons, Exo 2 uppercase column titles.

## Do's and Don'ts

### Do:
- **Do** take every user-facing string from `t(locale, key)` or `pick(locale, pair)`, with a key in both Croatian and English.
- **Do** show the dashed MockBadge ("PRIMJER" / "EXAMPLE") on every mock; mock pages and docs also carry the warning callout.
- **Do** use a full border, a soft tint, or a quote mark to set a box apart.
- **Do** size home-page grids to their card count with `.kd-fit`.
- **Do** keep nav labels on one line (`white-space: nowrap`) and size touch targets to at least 2.25rem.
- **Do** hold reading measure near 58ch (about 72 characters) and apply `text-wrap: balance` to headings, `pretty` to paragraphs.
- **Do** re-point `--text-muted` to #41535e and use Deep Gold on champagne surfaces.
- **Do** put site-specific styles in `src/styles/site.css` and record any theme-file change in `THEME.md`; the site's decisions win over the theme's.

### Don't:
- **Don't** put an eyebrow or kicker label above a heading.
- **Don't** use a one-sided border bar (left or top accent stripe) on a box.
- **Don't** use em dashes in copy.
- **Don't** write literal user-facing text in a view or component.
- **Don't** set small gold text on a champagne wash, or Ink Muted text on one.
- **Don't** use a real person, venue or company in mock content.
- **Don't** introduce a second brand hue or a gradient; periwinkle stays rare.
- **Don't** edit `public/old/` or the standalone decks in `public/slides/` to match this system.
