---
name: "GAUNTLET — Futuristic Punk"
description: "Underground server-room zine design system for the GAUNTLET job application tracker. Dark mode only, sharp zero-radius geometry, acid green and hot magenta accents."
---

## Overview

GAUNTLET is a job application tracker for students and job seekers who treat the hiring pipeline like an obstacle course to beat. Its personality is an underground zine printed in a server room: anti-corporate, deliberate, slightly dangerous, and ruthlessly legible. The interface is strictly dark-mode only, pairing a near-black canvas with sharp zero-radius containers, hairline structural borders, and high-voltage neon acid green, hot magenta, and cold cyan signals.

## Colors

All colors are mode-agnostic and tuned for dark-mode-only contrast. Body text maintains at least 7:1 contrast against its surface. Hot magenta and cold cyan are never used as small body text on `#080808` without bumping weight or pairing with a text label.

- **Canvas & Surfaces:** `#080808` base canvas, `#111113` Surface 1 (cards, panels), `#18181C` Surface 2 (modals, sidebars).
- **Borders & Dividers:** `#2A2A30` structural borders, `#1E1E22` subtle dividers.
- **Primary (Acid Green):** `#AAFF00` primary action and active state, `#C8FF47` hover, `#88CC00` pressed, `#080808` text on neon.
- **Destructive & Error (Hot Magenta):** `#FF2D78` for destructive actions, error banners, and Rejected status.
- **Links & Current Marker (Cold Cyan):** `#00E5FF` for job links and the current-stage marker.
- **Text Hierarchy:** `#F0F0F0` primary, `#A0A0A8` secondary, `#606068` muted, `#3A3A40` disabled.

```yaml
colors:
  canvas: "#080808"
  surface: "#111113"
  on-surface: "#F0F0F0"
  surface-elevated: "#18181C"
  on-surface-elevated: "#F0F0F0"
  surface-secondary: "#A0A0A8"
  surface-muted: "#818187"
  surface-disabled: "#3A3A40"
  border: "#2A2A30"
  divider: "#1E1E22"
  primary: "#AAFF00"
  on-primary: "#080808"
  primary-hover: "#C8FF47"
  primary-pressed: "#88CC00"
  danger: "#FF2D78"
  on-danger: "#080808"
  cyan: "#00E5FF"
  on-cyan: "#080808"
  avatar-lime: "#1A1F10"
  avatar-cyan: "#101E22"
  avatar-magenta: "#221018"
  avatar-violet: "#181424"
  avatar-amber: "#201B10"
  avatar-emerald: "#101E16"
```

## Typography

Icons: Phosphor

Four complementary roles anchor the hierarchy:
- **Wordmark (`Bebas Neue`):** Used exclusively for the `GAUNTLET/` brand mark (96px desktop hero, 64px mobile hero, 22px top bar).
- **Headings (`Space Grotesk` Bold):** Tight `-0.02em` tracking; 24px page titles and 16px company names.
- **Body & Values (`IBM Plex Mono`):** 14px with `1.7` line-height for form values, notes, dates, counts, and tabular metrics.
- **UI Microtext (`Inter`):** 10px–11px with `0.1em`–`0.2em` tracking for section labels (`ALL CAPS`, 600 weight, muted), tags, and metadata.

```yaml
typography:
  wordmark-hero:
    fontFamily: "Bebas Neue"
    fontSize: 96px
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: 0.04em
  wordmark-hero-mobile:
    fontFamily: "Bebas Neue"
    fontSize: 64px
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: 0.04em
  wordmark-nav:
    fontFamily: "Bebas Neue"
    fontSize: 22px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: 0.05em
  headline-lg:
    fontFamily: "Space Grotesk"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: "Space Grotesk"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: -0.02em
  headline-sm:
    fontFamily: "Space Grotesk"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 22px
    letterSpacing: -0.02em
  body-md:
    fontFamily: "IBM Plex Mono"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: 0em
  body-sm:
    fontFamily: "IBM Plex Mono"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0em
  section-label:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2em
  label-md:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.1em
  label-xs:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.1em
```

## Layout & Spacing

Desktop uses a 1280px max-width 12-column grid with a 24px gutter, anchored by a fixed 52px top bar (`#080808`, 1px `#1E1E22` bottom border, no blur). A 220px left sidebar holds stage and campus filters, the center fluid column renders application cards, and a 280px right sidebar displays the read-only Pipeline Summary. Below 1024px, the right sidebar hides and the left sidebar becomes a horizontally scrolling stage-tab strip. Below 768px (390px mobile), the layout is single-column with a fixed bottom navigation bar and no sidebars.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-lg: 16px
  gutter-xl: 24px
  section: 32px
  page-margin: 24px
  topbar: 52px
  sidebar-left: 220px
  sidebar-right: 280px
```

## Elevation & Depth

No elevation drop shadows are used anywhere. Hierarchy is established exclusively through surface stepping (`#080808` → `#111113` → `#18181C`) and crisp `1px solid` borders (`#2A2A30` or `#1E1E22`). Focus, selection, and active hover states shift borders to `1px solid #AAFF00` (or `#FF2D78` for destructive/error states). Neon glow (`0 0 12px rgba(170,255,0,0.4)` and `0 0 10px rgba(255,45,120,0.35)`) is reserved strictly as an accent on primary actions, the current-stage pip, and destructive/error highlights. A fixed full-viewport SVG fractal-noise grain overlay sits at `0.035` opacity across all screens, and the auth hero block adds faint 1px scanlines at `0.04` opacity.

## Shapes

Zero border-radius (`0px`) is enforced across all cards, inputs, buttons, modals, avatars, and logos. Tags/chips use `2px` max radius only.

```yaml
rounded:
  none: 0px
  DEFAULT: 0px
  tag: 2px
```

## Motion & Micro-interaction

Motion is crisp, mechanical, and restrained. Hover color changes snap in `80ms`. Modals and slide-in panels enter with a `12px` upward slide and fade in `140ms`. Stage pip changes animate with a brief `1 → 1.15 → 1` scale pop over `120ms`. No looping animations exist, and `prefers-reduced-motion: reduce` disables transitions.

```yaml
motion:
  hover-snap:
    duration: 80ms
    delay: 0ms
    timingFunction: ease-out
  pip-pop:
    duration: 120ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-enter:
    duration: 140ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone:** Direct, understated, anti-corporate, and technical without jargon. Lowercase is used intentionally in empty/no-match headlines (`nothing tracked yet.`, `[ ] no matches.`).
- **Capitalisation:** Navigation, section labels, stage chips, and primary action buttons use `ALL CAPS`. Page titles and company names use title/brand case.
- **Terminology:** Applications move through exact stages: `Applied → OA → TR1 → TR2 → TR3 → HR Round → Offer`, or `Rejected`. Campus types are `ON CAMPUS` and `OFF CAMPUS`.
- **Dates & Counts:** Dates use `DD MMM YYYY` in uppercase monospace (e.g., `12 DEC 2026`). Counts use `tabular-nums`.
- **Do's and Don'ts:**
  - Do NOT add likes, comments, guilds, notifications, profiles, collections, light mode, forgot-password, remember-me, or social login.
  - Do NOT use `backdrop-blur` on sticky headers or overlays.
  - Do NOT use circular avatars, circular stage pips, or rounded buttons/cards.
  - Always pair color with a text label (stage name beside rail, `REJECTED` text on rejection chip).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Modal** → `@components/modal.html` — `modal-standard`, `modal-alert`, `modal-drawer`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
