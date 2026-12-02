---
name: FleetWay
description: A calm operations console in coral on warm paper and pine green, with one relaxed public landing page.
colors:
  brand: "rgb(208 58 26)"
  brand-strong: "rgb(174 45 17)"
  brand-soft: "rgb(253 235 229)"
  brand-ink: "rgb(190 50 22)"
  canvas: "rgb(244 241 236)"
  surface: "rgb(255 255 255)"
  surface-muted: "rgb(250 248 245)"
  surface-sunken: "rgb(236 232 225)"
  line: "rgb(228 223 214)"
  line-strong: "rgb(205 198 186)"
  ink: "rgb(20 32 29)"
  ink-muted: "rgb(63 77 73)"
  ink-subtle: "rgb(90 103 98)"
  side-pine: "rgb(15 42 37)"
  side-line: "rgb(32 66 59)"
  side-ink: "rgb(181 203 196)"
  side-accent: "rgb(255 138 107)"
  success: "rgb(6 118 71)"
  success-soft: "rgb(233 247 238)"
  warning: "rgb(146 83 4)"
  warning-soft: "rgb(255 248 230)"
  danger: "rgb(179 22 45)"
  danger-soft: "rgb(253 241 242)"
  danger-solid: "rgb(190 24 48)"
  info: "rgb(23 92 211)"
  info-soft: "rgb(239 248 255)"
  series-1: "rgb(42 120 214)"
  series-2: "rgb(235 104 52)"
  dark-canvas: "rgb(11 20 18)"
  dark-surface: "rgb(18 32 29)"
  dark-ink: "rgb(238 243 240)"
  dark-brand-ink: "rgb(255 125 96)"
  lp-coral: "#d03a1a"
  lp-coral-hi: "#e4502f"
  lp-pine: "#0f2a25"
  lp-pine-deep: "#0a1d19"
  lp-paper: "#f6f3ee"
  lp-paper-2: "#ece7de"
  lp-cream: "#fbefe8"
typography:
  title:
    fontFamily: "Hanken Grotesk Variable, ui-sans-serif, system-ui, Noto Sans Ethiopic, Nyala, sans-serif"
    fontSize: "1.25rem (1.5rem from sm)"
    fontWeight: 600
    letterSpacing: "-0.025em"
  plate:
    fontFamily: "Hanken Grotesk Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: "20px"
    letterSpacing: "0.01em"
    fontFeature: "tabular-nums slashed-zero"
  body:
    fontFamily: "Hanken Grotesk Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: "1.25rem"
  caption:
    fontFamily: "Hanken Grotesk Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: "1.125rem"
  label:
    fontFamily: "Hanken Grotesk Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: "1rem"
    letterSpacing: "0.05em"
  counter:
    fontFamily: "Red Hat Mono Variable, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "clamp(3.5rem, 9vw, 7.5rem)"
    fontWeight: 300
    lineHeight: 1
    letterSpacing: "-0.04em"
    fontFeature: "tabular-nums"
  landing-h1:
    fontFamily: "Hanken Grotesk Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.8rem, 5.6vw, 5rem)"
    fontWeight: 500
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  landing-h2:
    fontFamily: "Hanken Grotesk Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.1rem, 4.2vw, 3.6rem)"
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: "-0.035em"
rounded:
  control: "8px"
  card: "12px"
  sheet: "16px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  row: "56px"
  control-height: "40px"
  field-height: "56px"
  touch-target: "44px"
components:
  button-primary:
    backgroundColor: "{colors.brand}"
    textColor: "#ffffff"
    rounded: "{rounded.control}"
    height: "40px"
    padding: "0 16px"
  button-primary-hover:
    backgroundColor: "{colors.brand-strong}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    height: "40px"
    padding: "0 16px"
  button-danger:
    backgroundColor: "{colors.danger-solid}"
    textColor: "#ffffff"
    rounded: "{rounded.control}"
    height: "40px"
  field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    height: "56px"
    padding: "22px 16px 6px"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.card}"
  dialog:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.sheet}"
    padding: "24px"
  sidebar:
    backgroundColor: "{colors.side-pine}"
    textColor: "{colors.side-ink}"
  landing-button-coral:
    backgroundColor: "{colors.lp-coral}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    height: "52px"
    padding: "0 26px"
---

# Design System: Fleet Management System

## Overview

**Creative North Star: "The Dispatch Board"**

The app is a calm operations console for transport operators: flat warm-paper surfaces, hairline borders, one coral accent, and a pine-green sidebar that anchors the left edge. It is Operate mode. Scanability and consistency outrank expression, and every screen reads the same way for dispatchers, managers and drivers. A vehicle registration number is the product's identity, so the plate is the one place type is allowed to be assertive.

The public landing page at `/` is Persuade mode and the single sanctioned exception. It is a poster for the product, not a screen inside it, with its own fixed palette that ignores the theme toggle. Its coral field, pine night sections and warm paper are the same hues as the app, pushed to full volume. Every picture on it is a real capture of the running app.

This system replaced an indigo "calm operations console" set in Inter, then Geist. Coral and pine give the product a character of its own, drawn from the landing direction the team pinned.

**Key Characteristics:**
- Flat at rest: hairline borders, almost no shadow, elevation only on floating layers.
- One accent (coral) on warm off-white neutrals; pine-black in dark mode.
- One sans family (Hanken Grotesk) plus a mono used only for counters.
- 8 / 12 / 16 px corners, an 8px spacing grid, 44px touch targets on coarse pointers.
- The app has no gradients, glows or blur; the landing page relaxes that rule and only the landing page.

## Colors

A warm paper field, one coral voice, and a pine-green night; status colours stay well away from coral so alarms never read as brand.

Colours are CSS variables holding "R G B" channels (`src/index.css`), exposed as Tailwind tokens (`tailwind.config.js`), so `bg-brand/10` works and one class serves light and dark.

### Primary
- **Signal Coral** (brand): solid fills under white text (primary buttons, active toggle, active sidebar item). It is deliberately darker than the first pass (the lighter coral near #E4502F) because white on it fell short of AA; at rgb 208 58 26 white text measures 4.9:1. The same value is the focus colour in light mode.
- **Pressed Coral** (brand-strong): hover and pressed fill. In dark mode it flips lighter (rgb 232 84 50) so hover still reads against pine-black.
- **Coral Ink** (brand-ink): coral text and icons on surfaces (floating field labels, links). Dark mode lifts it to rgb 255 125 96 to stay above 4.5:1.
- **Coral Wash** (brand-soft): tinted background for an active filter or selected row.

### Secondary
- **Pine Night** (side-pine): the sidebar and the one dark surface inside the app (a darker rgb 8 22 19 in dark mode). Its text is Sidebar Mist (side-ink) and its icon accent is Sidebar Ember (side-accent, rgb 255 138 107).

### Neutral
- **Warm Paper** (canvas): the page behind everything; **Clean Sheet** (surface): cards and panels; **Soft Sheet** (surface-muted): table headers and footers; **Pressed Paper** (surface-sunken): wells, skeletons, icon tiles.
- **Hairline** (line) and **Control Line** (line-strong): card borders; control borders.
- **Pine Ink** (ink), **Muted Ink** (ink-muted), **Quiet Ink** (ink-subtle): headings and values; body; captions and placeholders. Quiet Ink on Clean Sheet is the weakest text pair at about 4.9:1.
- Dark mode (`data-theme='dark'`): canvas pine-black, surfaces a step lighter in the same hue, ink near-white green. Brand fill stays the same coral.

### Status and data
- **Crimson** (danger, with `danger-solid` for destructive buttons), **Amber** (warning), **Green** (success, `success-solid` for go-ahead buttons such as START TRIP), **Blue** (info) and a slate neutral. Colour is never the only signal: badges carry labels.
- **Series 1 and 2** (blue rgb 42 120 214, orange rgb 235 104 52): categorical chart slots, unchanged from the earlier system and kept apart from the brand so a data colour never reads as chrome.

### Landing palette (fixed, `landing.css`)
Coral #D03A1A with a brighter #E4502F for gradients, pine #0F2A25 (deeper #0A1D19), paper #F6F3EE (and #ECE7DE), cream #FBEFE8 for card text panels. It does not follow the theme toggle.

### Named Rules
**The One Voice Rule.** Coral is the only accent. Status and data colours are never coral and coral is never used to mean danger or warning.
**The Contrast Floor Rule.** Every text and background pair meets WCAG AA (4.5:1). Coral was darkened from a brighter orange-red to rgb 208 58 26 for this reason; do not lighten it to look livelier.
**The Token Rule.** Use tokens, never raw hex or Tailwind greys, so light and dark both work. The landing page is the only place with literal hex.

## Typography

**Display and Body Font:** Hanken Grotesk Variable (self-hosted via `@fontsource-variable/hanken-grotesk`, fallback ui-sans-serif, system-ui, Noto Sans Ethiopic, Nyala)
**Counter Font:** Red Hat Mono Variable (self-hosted), for counters and measurements only

**Character:** One friendly, slightly humanist grotesque carries the whole UI; hierarchy comes from size and weight, not from a second family. The mono appears only where digits are the content (the landing loader counter), never as a stand-in for "technical". Ethiopic text falls back to a system face because Hanken Grotesk has no Ethiopic glyphs.

Font history, so it is not re-litigated: Inter was replaced by Geist, and Geist was then replaced by Hanken Grotesk plus Red Hat Mono after the design detector flagged Geist as overused.

### Hierarchy
- **Title** (600, 1.25rem, 1.5rem from `sm`, tight tracking): one per screen.
- **Plate** (600, 15px, 20px line, tabular and slashed zero, `.plate`): a vehicle registration number wherever it leads a row.
- **Body and data** (400, 14px): table cells, form values.
- **Caption** (400, 13px): secondary lines, table headers, badges.
- **Group label** (600, 12px, uppercase, wide tracking): sidebar groups only where they label real navigation groups.
- **Landing display** (500, clamp 2.8-5rem H1, clamp 2.1-3.6rem H2, tracking -0.035em, balanced wrap): landing headlines. Stat figures are weight 300 up to 8.5rem, tabular.

### Named Rules
**The Twelve Floor Rule.** Nothing in the app is set under 12px.
**The Digits Rule.** Numbers in tables and stats use tabular figures; the plate also uses a slashed zero so 0 and O never read alike.

## Layout

An 8px grid: paddings and gaps in steps of 8, 4px only inside small components. Table rows are 56px, controls 40px, floating-label fields 56px. The sidebar is a 72px rail from `md`, 256px from `lg` (collapsible), and a left-hand menu sheet below 1024px. On touch devices every control reaches 44px through the `coarse:` variant, so desktop stays dense; row actions are always visible and hover styles apply only where hover exists.

The landing page uses wide editorial bands: sections padded `clamp(64px, 8vw, 120px)`, content capped at 1280px, a three-up card grid that stacks below 980px, a pinned two-column tab list (5fr / 7fr) and rule stack from 1024px that become ordinary stacked sections below it.

## Elevation & Depth

Flat by default, with tonal layering (canvas, surface, muted, sunken) and hairline borders doing the work. Shadows are small and tinted pine, not black.

### Shadow Vocabulary
- **soft** (`0 1px 2px rgb(var(--shadow) / 0.06)`): controls.
- **card** (`0 1px 2px rgb(var(--shadow) / 0.04)`): cards.
- **elevated** (`0 16px 40px -12px rgb(var(--shadow) / 0.28), 0 4px 12px -4px rgb(var(--shadow) / 0.12)`): menus, drawers, dialogs, toasts only.
- **focus** (`0 0 0 3px rgb(var(--c-brand) / 0.25)`): field focus halo; the keyboard ring is a 2px `focus-ring` with a surface offset.

### Named Rules
**The Flat-By-Default Rule.** Surfaces are flat at rest; cards do not lift on hover; only floating layers carry `elevated`.
**The Operate Exception Rule.** The app has no gradients, glows or blur. The landing page relaxes this (a radial-gradient loader, a coral gradient field, frosted cards with `backdrop-filter: blur(14px)`, drop shadows under screenshots). That licence belongs to `/` and is not inherited by any app screen.

## Shapes

Tight, consistent corners: controls 8px (`rounded-control`), cards 12px (`rounded-card`), sheets and dialogs 16px (`rounded-sheet`), badges and avatars fully round. Borders are 1px hairlines. The landing page is rounder and is its own scale: pill buttons and chips (999px), 24px frosted cards, 14-20px panels, 38px phone frames.

## Components

Quiet, solid and unmistakable; state is shown by fill and ring, never by lift.

### Buttons
- **Shape:** 8px corners; sm 32px, md 40px, lg 48px high; 44px under a coarse pointer.
- **Primary:** Signal Coral fill, white text, `shadow-soft`; hover to Pressed Coral.
- **Secondary:** Clean Sheet with a 1px inset Control Line ring; **Ghost:** muted ink, sunken fill on hover; **Danger:** `danger-solid` fill, white text, brightens on hover.
- **Press and focus:** 1px downward press, 150ms `ease-smooth`; one keyboard `focus-ring`; disabled drops to 50% opacity; `loading` shows a spinner and sets `aria-busy`.
- **Landing button:** 52px (42px small) pill, coral fill with a soft coral drop, or a quiet translucent white pill with a hairline inset ring.

### Cards / Containers
- 12px corners, Clean Sheet fill, 1px Hairline border, `shadow-card`, no hover lift. A stat strip is a row of figures in one panel separated by hairlines.

### Inputs / Fields
- 56px floating-label fields: a real label sits inside the control and rises on focus or value; 8px corners, Control Line border, `shadow-soft`. Focus swaps the border to coral with a 4px 15% coral halo; error swaps to danger with an alert icon and a message line that always exists so the live region announces. Disabled uses the sunken fill.

### Navigation
- Pine Night sidebar: Sidebar Mist text, white on hover over a faint white wash, the active item filled coral. Group labels 12px uppercase. Collapses to a 72px rail; below 1024px it becomes a menu sheet on the left.

### Dialogs and drawers
- 16px corners, `shadow-elevated`, `scale-in` entrance; the dimmed `overlay/40` backdrop; side drawers slide in 280-320ms; footer on Soft Sheet.

### Landing signature pieces
- **Loader:** pine screen, a tilting pass card, a 000-100 Red Hat Mono counter bottom right, a skip button; the card expands into the hero.
- **Headline reveal:** line-by-line rise, then nav and subtext fade up.
- **Rolling stat digits** on a coral band; **pinned tab list** beside a screenshot; **fanning rule-card stack** on pine; **orbiting role chips** ring (a wrapped chip cluster on phones); an accordion by role; a pine closing and footer.
- All of it is gated on `prefers-reduced-motion` (`data-motion='on'` only when allowed): a visitor who asked for less sees every section still from first paint. The app turns motion down to 1ms under the same setting.

## Do's and Don'ts

### Do:
- **Do** use tokens (`bg-brand`, `text-ink-muted`, `border-line`) in the app; coral fill always carries white text.
- **Do** keep status colours separate from coral: danger is crimson, warning amber, success green.
- **Do** use `.plate` for registration numbers and `tabular` for figures.
- **Do** use one `focus-ring` for keyboard focus everywhere (coral in light, lighter coral in dark).
- **Do** use real captures of the running app for any landing picture.
- **Do** honour `prefers-reduced-motion` for every animation, on and off the landing page.

### Don't:
- **Don't** use gradients, glows or blur on any app screen; only `/` may.
- **Don't** lighten the coral fill below 4.5:1 with white text.
- **Don't** use Red Hat Mono for general data or "technical" flavour; counters and measurements only.
- **Don't** set anything under 12px in the app.
- **Don't** lift cards on hover or use coloured side stripes.
- **Don't** use stock people, invented logos or fake testimonials on the landing page.
