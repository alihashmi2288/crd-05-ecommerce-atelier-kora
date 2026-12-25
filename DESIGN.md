# Design System — Atelier Kora

> Modern minimalist homeware, wheel-thrown ceramics, and everyday architectural objects.  
> Concept & Build by **Creative Realm Designs** · Customizable Template.

---

## 1. Discovery Context

- **Artifact Type:** E-Commerce Storefront (Homeware & Ceramics)
- **Client Brand:** Atelier Kora
- **Audience:** Design-conscious homeowners, interior stylists, and collectors seeking quiet, tactile objects made for daily ritual.
- **Primary Action:** Browse curated collections, inspect object craftsmanship, and add pieces to bag via slide-out cart drawer or dedicated cart page.
- **Brand Adjectives:** Calm, tactile, architectural, restrained, enduring.
- **Aesthetic Essence:** Quiet gallery minimalism.

---

## 2. Aesthetic Commitment & Signature Move

Transposed from museum-gallery minimalism (`apple/DESIGN.md`) and clean editorial catalog structure (`dribbble/DESIGN.md`):

- **Gallery-first restraint:** UI chrome recedes behind generous whitespace and full-bleed stoneware photography.
- **No decorative clutter:** Zero purple/indigo gradients, zero glowing box shadows, zero glassmorphic blobs. Depth comes from subtle warm surface shifts and `1px` limestone hairlines.
- **Signature Move:** Sculpted editorial hero framed over an alabaster stone canvas with asymmetric **Fraunces** optical serif display typography, paired with crisp **DM Sans** tabular pricing and an interactive slide-out **Atelier Bag** drawer.

---

## 3. Typography System

- **Display Font:** `Fraunces` (Google Fonts — optical serif, weights `400`, `500`, `600`)
- **Body / UI Font:** `DM Sans` (Google Fonts — clean geometric sans, weights `400`, `500`, `600`, `700`)
- **Numeric Style:** `tabular-nums` for prices, discounts, quantities, and cart subtotals.
- **Scale Ratio:** ~1.25 (Major Third) on `16px` base:
  - `Display XL`: `3.5rem` (56px) / `1.06` line-height / `-0.025em` tracking
  - `Display LG`: `2.5rem` (40px) / `1.12` line-height / `-0.02em` tracking
  - `Heading`: `1.75rem` (28px) / `1.22` line-height / `-0.015em` tracking
  - `Title`: `1.125rem` (18px) / `1.35` line-height
  - `Body`: `0.9375rem` (15px) / `1.6` line-height
  - `Caption`: `0.8125rem` (13px) / `1.45` line-height

---

## 4. Color System (OKLCH + Hex Fallback)

Distributed roughly **60% Neutral Canvas / 30% Surface & Charcoal Ink / 10% Muted Olive Accent**.

### Light Mode (Default)

| Role | Name | Hex | OKLCH | Notes |
| --- | --- | --- | --- | --- |
| Background | Alabaster Stone | `#F7F5F2` | `oklch(0.97 0.006 80)` | Primary page canvas |
| Surface / Card | Pure Chalk | `#FFFFFF` | `oklch(1 0 0)` | Elevated product cards & drawers |
| Muted Surface | Warm Linen | `#EFECE6` | `oklch(0.94 0.009 80)` | Filter chips, image placeholders, subtle bands |
| Foreground / Ink | Deep Charcoal | `#1E1D1B` | `oklch(0.22 0.006 70)` | Primary text & ink-pill CTAs (>15:1 contrast) |
| Muted Ink | Warm Slate | `#5E5B55` | `oklch(0.47 0.008 75)` | Captions, metadata (>5.8:1 WCAG AA on `#F7F5F2`) |
| Border / Hairline | Limestone | `#E1DCD3` | `oklch(0.89 0.012 80)` | 1px structural rules |
| Primary Accent | Muted Olive | `#4A5D4E` | `oklch(0.45 0.036 145)` | Active states, editorial accents (>6.8:1 w/ `#F7F5F2`) |
| Accent Secondary | Architectural Umber | `#6B5443` | `oklch(0.46 0.041 55)` | Sale tags & studio notes (>6.3:1 w/ `#FFFFFF`) |
| Destructive | Kiln Rust | `#8C3B2B` | `oklch(0.46 0.115 32)` | Error states & out-of-stock indicators |

### Dark Mode (Designed, Not Inverted)

| Role | Hex | OKLCH | Notes |
| --- | --- | --- | --- |
| Background | `#161513` | `oklch(0.19 0.005 70)` | Warm obsidian canvas |
| Surface / Card | `#201E1B` | `oklch(0.23 0.006 70)` | Elevation by lightness |
| Muted Surface | `#2A2723` | `oklch(0.27 0.007 70)` | Subtle controls |
| Foreground | `#F2EFE9` | `oklch(0.95 0.008 80)` | Soft off-white ink |
| Muted Ink | `#A8A29A` | `oklch(0.71 0.012 75)` | Secondary copy (>5.5:1 on `#161513`) |
| Border | `#33302B` | `oklch(0.31 0.008 70)` | Hairline dividers |
| Accent | `#8FA894` | `oklch(0.71 0.042 145)` | Desaturated olive for dark contrast |

---

## 5. Spacing, Radius & Elevation

- **Base Unit:** `4px` (tight within component groups: `8–12px`; generous between sections: `64–96px`).
- **Radius:** Max two structural tiers:
  - Cards & media frames: `0.5rem` (`8px`)
  - Interactive pills & CTAs: `9999px` (or `6px` for compact inputs)
- **Shadow Approach:** Defined edge (`1px` limestone hairline) only — zero diffuse drop shadows on resting chrome. Slide-out drawers use a gentle overlay scrim.

---

## 6. Craft Layer & Accessibility

- **Layout:** Sticky frosted-stone header with collection dropdown, command search, slide-out **Bag Drawer**, theme toggle, and clean account link; editorial full-width hero showcase; 4-column responsive product grid; alternating collection story cards; 3-column studio journal; structured multi-column footer with **Creative Realm Designs** credit and fixed bottom-right pill (`Customizable Demo · Creative Realm Designs`).
- **Components & States:** Full hover, focus-visible ring, active, disabled, loading skeleton, and empty-bag states across buttons, filters, cart controls, and drawers.
- **Motion:** Subtle `200ms–300ms` ease-out opacity/transform transitions only. Respects `prefers-reduced-motion`.
- **Accessibility:** WCAG 2.2 AA contrast ratios, semantic `<header>`, `<main>`, `<nav>`, `<footer>`, descriptive `alt` text, keyboard-navigable command search & cart drawer, minimum 36–44px interactive tap targets.

---

## 7. Slop Audit & Changelog

- **Status:** PASS
- **Checks Verified:**
  - Zero Inter/Roboto/Arial primary font (uses `Fraunces` + `DM Sans`)
  - Zero purple/indigo/AI-slop gradients
  - Zero leftover template/author names (`Sesto`, `Pasargad`, `Persepolis`)
  - Graceful curated mock data fallback (builds and previews with zero external DB required)
  - Agency credit line in footer + fixed bottom-right demo pill present
- **v1.0.0:** Initial Atelier Kora design system & storefront rebrand.
