---
name: "Cinema Lobby — Liquid UI Portfolio System"
description: "A 60fps cinematographic portfolio design system pairing deep nocturnal obsidian-indigo surfaces with frosted Liquid UI glass panels, luminous cyan-violet accents, and editorial serif-geometric typography."
---

## Overview

Cinema Lobby is a lightweight, 60fps cinematographic portfolio system designed for a senior web developer and UI/UX engineer showcasing four full-screen, independent web templates. The Lobby (Page 1) embodies **Frosted Glassy Liquid UI** and **Editorial Cinematography**: translucent glass panels with soft specular borders, gentle ambient depth, widescreen 16:9 stage framing, and human, expressive typography.

Pages 2 through 5 act as independent **Website Screening Rooms**—each preserving 100% of its own color palette, typography, layout, and interactive features without contamination from the Lobby's Liquid UI—connected by a persistent floating glass Portfolio Switcher and an interruptible Cross-Page Guided Live Tour HUD.

## Colors

The Lobby palette anchors on deep nocturnal obsidian-indigo (`#0E1225` / `#161B2D`) so widescreen 16:9 template previews and frosted glass layers pop with cinematic contrast. Luminous periwinkle-violet (`#C3C0FF` in dark mode, `#3525CD` in light mode) drives primary actions, while ice-cyan (`#6CD3F7`) and brushed champagne-brass (`#E0C292`) highlight active reel stages, tour controls, and live status indicators.

- **Primary:** Drives primary CTAs ("Start Live Tour", "Enter Site"), active switcher pills, and focus rings.
- **Secondary:** Ice-cyan accent for telemetry badges, active stage indicators, and hover highlights.
- **Tertiary:** Warm champagne-brass for editorial eyebrows, awards, and highlight reel frames.
- **Semantic Status:** `success` (`#34D399`) and `warning` (`#FBBF24`) are reserved for live availability and tour status.

```yaml
colors:
  success: "#34D399"
  warning: "#FBBF24"
  light:
    primary: "#3525CD"
    on-primary: "#FFFFFF"
    primary-container: "#4F46E5"
    on-primary-container: "#DAD7FF"
    secondary: "#006780"
    on-secondary: "#FFFFFF"
    secondary-container: "#76DCFF"
    on-secondary-container: "#006077"
    tertiary: "#5A4520"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#735D35"
    on-tertiary-container: "#F6D7A6"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FBF8FF"
    on-background: "#161B2D"
    surface: "#FBF8FF"
    surface-dim: "#D6D8F2"
    surface-bright: "#FBF8FF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F3F2FF"
    surface-container: "#ECECFF"
    surface-container-high: "#E4E7FF"
    surface-container-highest: "#DEE1FB"
    on-surface: "#161B2D"
    surface-variant: "#E3E0F4"
    on-surface-variant: "#464555"
    outline: "#777587"
    outline-variant: "#C7C4D8"
    inverse-surface: "#2B2F43"
    inverse-on-surface: "#F0EFFF"
    inverse-primary: "#C3C0FF"
  dark:
    primary: "#C3C0FF"
    on-primary: "#1D00A5"
    primary-container: "#4F46E5"
    on-primary-container: "#DAD7FF"
    secondary: "#6CD3F7"
    on-secondary: "#003543"
    secondary-container: "#269DBE"
    on-secondary-container: "#001F29"
    tertiary: "#E0C292"
    on-tertiary: "#3F2D0A"
    tertiary-container: "#735D35"
    on-tertiary-container: "#F6D7A6"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#0E1225"
    on-background: "#DEE1FB"
    surface: "#0E1225"
    surface-dim: "#0E1225"
    surface-bright: "#34384C"
    surface-container-lowest: "#090D1F"
    surface-container-low: "#161B2D"
    surface-container: "#1B1F31"
    surface-container-high: "#25293C"
    surface-container-highest: "#303448"
    on-surface: "#DEE1FB"
    surface-variant: "#464555"
    on-surface-variant: "#C7C4D8"
    outline: "#918FA1"
    outline-variant: "#464555"
    inverse-surface: "#DEE1FB"
    inverse-on-surface: "#2B2F43"
    inverse-primary: "#4D44E3"
```

## Typography

A refined editorial-modern triad:
- **Playfair** (`display`, `headline`): High-contrast editorial serif for the developer's name, cinema lobby title, and widescreen stage headings.
- **Alata** (`title`, `body`, `label`): Clean, humanist-geometric sans-serif for crisp legibility across profile cards, switcher pills, and capability descriptions.
- **Red Hat Mono** (`mono`): Precision monospace with `tabular-nums` for stage indices (`01 / 04`), tour step counters, and frame timings.

```yaml
typography:
  display-lg:
    fontFamily: "Playfair"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 62px
    letterSpacing: -1.0px
  display-lg-mobile:
    fontFamily: "Playfair"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.5px
  display-md:
    fontFamily: "Playfair"
    fontSize: 42px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -0.75px
  display-md-mobile:
    fontFamily: "Playfair"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Playfair"
    fontSize: 34px
    fontWeight: 600
    lineHeight: 40px
    letterSpacing: -0.4px
  headline-lg-mobile:
    fontFamily: "Playfair"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.2px
  headline-md:
    fontFamily: "Playfair"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.2px
  title-lg:
    fontFamily: "Alata"
    fontSize: 20px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Alata"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0.1px
  body-lg:
    fontFamily: "Alata"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Alata"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Alata"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.2px
  label-md:
    fontFamily: "Alata"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.4px
  label-sm:
    fontFamily: "Alata"
    fontSize: 11px
    fontWeight: 400
    lineHeight: 14px
    letterSpacing: 0.6px
  mono-md:
    fontFamily: "Red Hat Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop layouts use a **12-column Fluid-Max-Width Grid** (`max-w-[1360px]`) with `24px` page margins and `24px` gutters. On Page 1, an anchored 4-column Profile Card sits beside an 8-column widescreen 16:9 Cinematographic Stage, with the persistent Floating Portfolio Switcher docked cleanly at the bottom-center (`z-50`). Tablet (`768px`) collapses to 8 columns, and mobile (`390px`) stacks cleanly in a 4-column grid with `16px` margins.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  section-lg: 72px
  page-margin: 24px
```

## Elevation, Depth & Page 1 Card System

Depth is conveyed through **Frosted Glassy Liquid UI**: translucent panels (`backdrop-blur-xl`), crisp 1px specular borders, and soft nocturnal ambient glow behind the widescreen stage.

On **Page 1 (Cinema Lobby)** strictly, cards adopt the **NexusGrid Glass-Sheen Card Style** (`.lovable-card`):
- **Surface Fill:** `rgba(255, 255, 255, 0.06)`
- **Border:** `1px solid rgba(255, 255, 255, 0.10)` (`rgba(255, 255, 255, 0.22)` on hover)
- **Top Specular Highlight:** `inset 0 1px 0 0 rgba(255, 255, 255, 0.08)`
- **Backdrop Filter:** `blur(20px) saturate(1.4)`
- **Radius:** `24px` (`16px` on compact filmstrip and metric tiles)
- **Strict Scope:** Applied exclusively to Page 1 (`CinemaLobby.html`). Pages 2–5 preserve 100% independent brand systems, and Page 6 (`CinematographicRoom.html`) uses nocturnal obsidian theatre framing.

## Shapes

Generous architectural radii frame the cinema lobby (`24px` for the widescreen stage, profile card, and NexusGrid glass-sheen cards, `16px` for filmstrip and metric tiles, and `9999px` full pill radii for the Floating Portfolio Switcher, stage indicators, and primary CTAs).

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 16px
  lg: 20px
  xl: 24px
  full: 9999px
```

## Motion, Timing & Transitions

All motion is **GPU-composited (`transform` and `opacity` only)** with `backface-visibility: hidden` and `will-change` hints—zero heavy 3D/WebGL scripts—and honors `@media (prefers-reduced-motion: reduce)`.

### Implemented Timing & Easing Matrix

| System / Element | Cadence / Interval | Transition Duration | Easing Curve | Transform / Effect |
| :--- | :--- | :--- | :--- | :--- |
| **Cinema Reel (Page 1 & Page 6)** | `2800ms` (2.8s) | `700ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | Optical cross-dissolve (`opacity 0 -> 1`) + gentle horizontal dolly glide (`translate3d(10px -> 0 -> -10px, 0, 0)`). Page 6 uses `requestAnimationFrame` dual-layer swaps. |
| **Reel Progress Bar** | `2800ms` | `2800ms` | `linear` | `transform: scaleX(0 -> 1)` along the bottom edge of each active screen. |
| **Ambilight Back-Glow (Page 1)** | Synced to scene | `850ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | Per-site radial gradient aura (`opacity 0 <-> 1`) behind the screening theatre. |
| **Profile Menu Auto-Cycle (Page 1)** | `3500ms` (3.5s) | `680ms` panel / `640ms` cards | `cubic-bezier(0.22, 1, 0.36, 1)` | Cycles `1. Skills -> 2. Tools -> 3. Professional Characteristics` with staggered upward card glide (`translate3d(0, 8px, 0) -> 0`) at `60ms`, `120ms`, `180ms`, `240ms` delays. |
| **Profile Tab Pill** | On switch | `420ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | Vibrant per-tab accent fill (`primary`, `secondary`, `tertiary`) with soft glow shadow. |
| **Theater Lights Dim (Page 1)** | On toggle | `420ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | Dims surrounding lobby elements (`opacity: 0.28`) while keeping the Screening Theatre at full brightness. |
| **Filmic Page Wipe** | On navigation | `260ms–380ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | Stage subtle scale (`1.04–1.06`) + non-blocking `#filmic-curtain` fade-in before route change; `lensFocusIn` entrance (`650ms–680ms`) on arrival. |
| **Zoom-Out Overview Modal** | On toggle / `Z` | `620ms` stage / `560ms` panel | `cubic-bezier(0.16, 1, 0.3, 1)` & `cubic-bezier(0.22, 1, 0.36, 1)` | Scales background stage (`1 -> 0.86`, `opacity: 0.25`, `blur(4px)`) while zooming the 5-destination overview panel (`scale(1.06 -> 1)`, `opacity: 0 -> 1`). |
| **Parallel Wall Hover Isolation (Page 6)** | On hover | `600ms` / `500ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | Focused room scales to `1.015` (`opacity: 1`); sibling rooms recede to `0.985` (`opacity: 0.58`). |

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  stage-dissolve:
    duration: 700ms
    interval: 2800ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  profile-cycle:
    duration: 680ms
    interval: 3500ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  filmic-wipe:
    duration: 380ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
  ambilight-shift:
    duration: 850ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
```

### Smart-Pause & Preloading
- **Image Preloading:** Both `CinemaLobby.html` and `CinematographicRoom.html` preload all unique website images into memory on `init()` for zero-stutter transitions.
- **Hover Smart-Pause:** Hovering over `#cinema-theatre-frame`, `#profile-menu-section` (Page 1), or `#screening-wall` (Page 6) automatically pauses the active timer and resumes cleanly on `mouseleave`.
- **Manual Selection:** Clicking a filmstrip thumbnail or Play/Pause button pauses autoplay; clicking a Profile Menu tab resets the `3500ms` interval cleanly.

## Indefinite Per-Website Image Cycling

Both **Page 1 (Cinema Lobby)** and **Page 6 (Cinematographic Room)** cycle through every unique image of each website until exhausted, then restart indefinitely:

| Index | Website | Image Pool (`SITE_IMAGES`) | Count |
| :--- | :--- | :--- | :--- |
| `0` | **Veronica Sells** | `vs_hero_living.jpg`, `vs_prod_1.jpg` – `vs_prod_6.jpg` | 7 |
| `1` | **FunnelMint** | `fm_hero_prism.jpg`, `fm_arch_diagram.jpg` | 2 |
| `2` | **Sizzle Hut** | `sh_hero_hearth.jpg`, `sh_dish_1.jpg` – `sh_dish_4.jpg` | 5 |
| `3` | **Atelier Estates** | `ae_hero_residence.jpg`, `ae_prop_1.jpg` – `ae_prop_4.jpg` | 5 |

Initial static `<img>` tags on Page 1 use unique hero images in the theatre (`vs_hero_living.jpg`, `fm_hero_prism.jpg`, `sh_hero_hearth.jpg`, `ae_hero_residence.jpg`) and unique preview images in the filmstrip (`vs_prod_1.jpg`, `fm_arch_diagram.jpg`, `sh_dish_1.jpg`, `ae_prop_1.jpg`), then advance per-website cursors (`siteImageCursor` / `roomImageCursor`) dynamically.

## 6-Page Architecture & Implemented Features

1. **Page 1 — Cinema Lobby (`screens/page-1-cinema-lobby/CinemaLobby.html`)**
   - **Static Portrait Profile Card:** Full-bleed static portrait of **NNADOZIE IKENNA** (`nnadozie_ikenna_portrait.jpg`, zero motion/hover bounce), availability badge, bio, proof metrics (`4 Live Sites`, `100% Responsive`, `Live Interactive`), and CTA to enter the Cinematographic Room.
   - **Featured Screening Theatre:** Widescreen stage with per-site Ambilight radial back-glow, `2.8s` progress bar, Play/Pause Reel button, `Theater Lights Dim` toggle, and 4-item interactive Filmstrip Selector.
   - **Profile Capabilities Menu (3.5s Auto-Cycle):**
     - *1. Skills (4):* Modern Website Design, High-Performance Frontend Engineering, Turning Visitors into Customers, Brand Positioning.
     - *2. Tools (3):* HTML, CSS & JavaScript, VS Code, Google AI & Stitch.
     - *3. Professional Characteristics (3):* Rapid Iteration, Systems Thinking, Dependable Delivery.
2. **Page 6 — Cinematographic Room (`screens/page-6-cinematographic-room/CinematographicRoom.html`)**
   - **2x2 Parallel Screening Wall:** Displays all 4 websites simultaneously, each running the same `2.8s` cadence and `700ms` dual-layer optical cross-dissolve + dolly glide, per-room `FRAME XX / YY` counters, bottom progress bars, hover isolation, and `Zoom In` navigation.
3. **Page 2 — Veronica Sells (`screens/page-2-veronica-sells/VeronicaSells.html`)**
   - Independent E-Commerce Storefront with category filters, search/reset, Quick-View product modal, slide-over shopping bag drawer with quantity controls and free-shipping progress bar, and express checkout modal.
4. **Page 3 — FunnelMint (`screens/page-3-funnelmint/FunnelMint.html`)**
   - Independent SaaS Architecture page with ultra-realistic data pipeline diagram, interactive use-case tabs, monthly/annual billing toggle, and trial signup modal.
5. **Page 4 — Sizzle Hut (`screens/page-4-sizzle-hut/SizzleHut.html`)**
   - Independent Local Restaurant site with wood-fired menu category filters, live order tray drawer with item quantities and order confirmation, diner reviews, and table reservation form.
6. **Page 5 — Atelier Estates (`screens/page-5-atelier-estates/AtelierEstates.html`)**
   - Independent Luxury Real Estate platform with architectural collection filters, search, live currency (`USD`/`EUR`/`GBP`) & unit (`sq ft`/`sq m`) toggles, saved shortlist & comparison drawer, interactive 3D room tour HUD, and private advisory modal.

## Persistent Portfolio Switcher, Zoom Overview & Live Tour

- **Floating Portfolio Switcher:** Docked bottom-center (`z-[70]`) across all 6 pages with direct links to `Profile`, `Cinema Room`, `1 · Veronica Sells`, `2 · FunnelMint`, `3 · Sizzle Hut`, `4 · Atelier Estates`, `Zoom Out`, and `Live Tour`.
- **Zoom-Out Overview Modal:** Accessible via the switcher's `Zoom Out` button or `Z` key (`Escape` to close), presenting the 5-destination overview grid.
- **Cross-Page Guided Live Tour:**
  - **Route Sequence (`TOUR_ROUTES`):** `CinemaLobby` → `CinematographicRoom` → `VeronicaSells` → `FunnelMint` → `SizzleHut` → `AtelierEstates` (loops).
  - **Persistence:** Propagated across page navigations via `?tour=1` query parameter and `try/catch`-guarded `sessionStorage` (`portfolio_tour_active = '1'`).
  - **Dwell Timings:** `4500ms` auto-advance on Page 1 (`3500ms` on resume), `5500ms` on Page 6 (`4500ms` on resume), pausing active reel loops while the tour HUD is active.
  - **HUD & Keyboard Controls:** Displays current stop (`1 / 6`), Previous (`ArrowLeft`), Play/Pause, Next (`ArrowRight`), and Exit (`Escape`) controls.

## Voice & Content Strategy

- **Tone of voice:** Confident, plain-spoken, and craft-focused—written as a senior front-end engineer and UI/UX designer. Zero design-choice meta-commentary or buzzword fluff in visible UI copy.
- **Capitalisation:** Title Case for template titles and section headings; Sentence case for capability descriptions, switcher pills, and action labels.
- **Button and action labels:** Clear, verb-first actions (`Enter Full Experience`, `Zoom In`, `Start Live Tour`, `Pause Reel`, `Play Reel`).
- **Numbers & Timings:** Formatted with `tabular-nums` (`01 / 04`, `01 / 03`, `FRAME 01 / 07`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
