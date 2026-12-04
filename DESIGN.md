---
version: "0.2.0-retrofuturism"
name: "Inter + Mono Retro-Telemetry"
description: "Minimalist technical UI with restrained retro-futuristic instrumentation, high legibility, and crisp structural hierarchy."
colors:
  surface-primary: "#0A0C10"
  surface-elevated: "#11151C"
  surface-subtle: "#171C26"
  ink-primary: "#F3F5F8"
  ink-secondary: "#9AA4B2"
  ink-muted: "#647082"
  border-hairline: "#232A38"
  accent-signal: "#38BDF8"
  accent-amber: "#EAB308"
typography:
  display:
    fontFamily: "Inter"
    fontSize: "clamp(2.25rem, 4vw, 3.5rem)"
    fontWeight: 700
    letterSpacing: "-0.04em"
    lineHeight: 1.05
  h1:
    fontFamily: "Inter"
    fontSize: "2.25rem"
    fontWeight: 700
    letterSpacing: "-0.03em"
    lineHeight: 1.15
  h2:
    fontFamily: "Inter"
    fontSize: "1.5rem"
    fontWeight: 600
    letterSpacing: "-0.02em"
    lineHeight: 1.25
  body:
    fontFamily: "Inter"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    maxWidth: "72ch"
  label:
    fontFamily: "Inter"
    fontSize: "0.875rem"
    fontWeight: 500
    letterSpacing: "0.02em"
  mono:
    fontFamily: "JetBrains Mono"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
layout:
  containerMaxWidth: "1280px"
  containerPaddingX: "1.5rem"
  baseUnit: "0.5rem"
  sectionGap: "clamp(4rem, 8vw, 7rem)"
  radiusBase: "6px"
  radiusSharp: "2px"
motion:
  fast: "150ms"
  base: "220ms"
  entry: "360ms"
  ease: "cubic-bezier(0.22, 1, 0.36, 1)"
zIndex:
  base: 0
  stickyNav: 100
  overlay: 200
  modal: 300
  toast: 500
---

## Overview

Minimalist product and documentation design infused with restrained retro-futuristic cues: crisp hairline borders, technical index markers, monospace readouts, and spacious layout rhythm. Built for clarity, focused reading, and fast scanning without visual clutter.

- **Density:** 7/10 — Structured and informative with generous whitespace
- **Variance:** 5/10 — Minimalist base accented by technical retro-futuristic details
- **Motion:** 4/10 — Crisp, mechanical, and restrained
- **Style:** Minimalist Retro-Futurism (Technical / Instrumentational)
- **Keywords:** minimalist, retro-futuristic, technical, Inter, JetBrains Mono, hairline borders, high contrast
- **Era:** Contemporary Web with Retro-Computing / Aerospace Cues
- **Mode:** Dark-first (with optional high-contrast light surface tokens if needed)

## Colors

- **Primary Surface (`#0A0C10`):** Deep charcoal-slate ground (`surface-primary`). Avoids harsh pure `#000000` bleed while keeping a dark instrument feel.
- **Elevated Surface (`#11151C`):** Cards, panels, and sidebars (`surface-elevated`).
- **Subtle Surface (`#171C26`):** Code blocks, hover states, and technical badges (`surface-subtle`).
- **Primary Ink (`#F3F5F8`):** Main headings and body text (`ink-primary`) for strong legibility.
- **Secondary Ink (`#9AA4B2`):** Supporting copy, subtitles, and metadata (`ink-secondary`).
- **Muted Ink (`#647082`):** Placeholders, index tags, and secondary captions (`ink-muted`).
- **Hairline Border (`#232A38`):** Crisp `1px` structural dividers and technical frames (`border-hairline`).
- **Signal Accent (`#38BDF8`):** Primary interactive focus, active states, and key highlights (`accent-signal`).
- **Amber Cue (`#EAB308`):** Optional retro-instrument status marker (e.g., draft, pending, warning) used sparingly.

## Retro-Futuristic Identity Cues (Restrained)

- **Technical Framing:** Use fine `1px` borders, subtle corner ticks/crosshairs, or index numbers (`[01]`, `[02]`) on section headers and cards — never heavy sci-fi bezels or cluttered HUD overlays.
- **Monospace Telemetry:** Use `JetBrains Mono` for section indices, status tags, timestamps, shortcuts, and code snippets to evoke classic mainframe/flight-deck clarity.
- **Subtle Grid / Scanline Restraint:** Optional ultra-subtle background grid (`24px` or `32px` at very low opacity) only on hero or canvas backgrounds; never over dense reading paragraphs.
- **Minimalism First:** Every retro-futuristic detail must support hierarchy or scannability. If an element adds noise without clarity, remove it.

## Typography

- **Display / Hero:** `Inter` (`700`), `clamp(2.25rem, 4vw, 3.5rem)`, tight display tracking (`-0.04em`), line-height `1.05`.
- **H1:** `Inter` (`700`), `2.25rem`, tracking `-0.03em`, line-height `1.15`.
- **H2:** `Inter` (`600`), `1.5rem`, tracking `-0.02em`, line-height `1.25`.
- **Body:** `Inter` (`400`), `1rem` (`16px`), line-height `1.6`, capped at `72ch` measure for comfortable long-form reading.
- **UI Labels:** `Inter` (`500`), `0.875rem`, slight tracking (`+0.02em`) for buttons, tabs, and navigation items.
- **Monospace:** `JetBrains Mono` (`400`–`500`), `0.875rem`, line-height `1.5` for code, IDs/slugs, metrics, and retro-technical tags.

## Layout

- **Grid:** CSS Grid primary with `1280px` max-width container and `1.5rem` horizontal padding.
- **Spacing Rhythm:** `8px` (`0.5rem`) base unit; vertical section spacing `clamp(4rem, 8vw, 7rem)`.
- **Hero Layout:** Asymmetric split layout (narrative + action on one side, structured preview/index panel on the other).
- **Content Sections:** Alternating or asymmetric editorial blocks; avoid uniform 3-equal-column card walls.
- **Responsive Rule:** Collapse multi-column layouts cleanly below `768px` with zero horizontal overflow (`overflow-x: clip`).
- **Z-Index Contract:** `base: 0` / `sticky-nav: 100` / `overlay: 200` / `modal: 300` / `toast: 500`.

## Elevation & Motion

- **Depth Strategy:** Rely primarily on crisp `1px` borders (`#232A38`) and surface step shifts rather than heavy drop shadows.
- **Timing:** `150ms`–`220ms` for interactions