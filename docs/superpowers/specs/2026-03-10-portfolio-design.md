# Portfolio Website — Design Spec
_2026-03-10_

## Overview

A minimal portfolio for a developer with design skills. Single page, Cloudflare Pages hosted. The aesthetic is editorial restraint (theo.gg-level simplicity) combined with a live animated halftone canvas and an earthy two-color palette inspired by FM frequency poster design.

---

## Stack

- **Framework**: Vite + React + TypeScript
- **Hosting**: Cloudflare Pages (static build, no server)
- **Deployment**: Wrangler CLI or Cloudflare Pages GitHub integration
- **No backend** required

---

## Visual System

### Background
Warm cream: `#ede8dd`

### Halftone Canvas
- Full-viewport `<canvas>` rendered as the background layer
- Dot grid spacing: 10px
- Each dot's radius is driven by smooth animated noise (sum of trig harmonics simulating Perlin-like field)
- Noise animates over time — dots pulse and breathe
- Base dot color: dark ink `#2a2318`

### Dual Orb Color System
Two color orbs drift independently across the canvas:
- **Rust orb**: `#c8432a` — follows a slow Lissajous-like path
- **Blue orb**: `#4a7cb5` — follows a different phase/frequency path
- Per-dot color interpolates from ink → rust or ink → blue based on proximity to each orb
- Where orbs overlap, colors blend
- Dots away from both orbs remain dark ink

### Animation
- Canvas runs on `requestAnimationFrame` from initial load
- Time step: ~0.006 per frame

---

## Layout

Single page. No navigation. No router.

### Structure
```
[viewport]
  [canvas — full viewport, position: fixed, z-index: 0]
  [page — z-index: 1, full viewport, flex center-left]
    [frosted panel — left ~55% width]
      [identity block]
      [project list]
```

### Frosted Panel
- Sits behind the text content
- `background: rgba(237, 232, 221, 0.82)`
- `backdrop-filter: blur(2px)` for subtle depth
- Right edge feathers into the dot field using a CSS mask gradient: `linear-gradient(to right, black 65%, transparent 100%)`
- No hard border on the right

### Identity Block
```
your name        ← monospace, ~16px, bold, #1e1a14
builds things    ← monospace, ~11px, #a09080
```

### Project List
Each item:
```
project-name  [PRODUCT]    ← name: monospace 12px bold + tag
A short one-line description  ← monospace 10px, #9a907e
────────────────────────────  ← hairline divider rgba(0,0,0,0.07)
```

Tags:
- `PRODUCT`: rust background tint + rust text
- `OSS`: blue background tint + blue text

---

## Animations

### Page Load
1. Canvas starts immediately (no delay)
2. Identity block fades in + slides up 8px over 400ms, ease-out, after 100ms delay
3. Project items stagger in: each fades + slides up, 60ms apart, starting at 300ms

### Hover — Project Row
- Faint cream wash over the row background
- Arrow `→` appears on the right, colored rust
- Transition: 150ms ease

---

## Typography

Monospace throughout. System monospace stack:
```css
font-family: 'Courier New', 'Menlo', 'Consolas', monospace;
```

No external font imports — keeps it fast and native.

---

## File Structure

```
src/
  main.tsx              — entry
  App.tsx               — root component, mounts canvas + layout
  components/
    HalftoneCanvas.tsx  — canvas logic, animation loop, orb system
    ProjectList.tsx     — project list with stagger animation
    Identity.tsx        — name + tagline block
  data/
    projects.ts         — project data (name, description, tag, url)
  styles/
    index.css           — global reset + base styles
public/
  favicon.ico
index.html
vite.config.ts
wrangler.toml           — Cloudflare Pages config
```

---

## Data Shape

```ts
type Project = {
  name: string;
  description: string;
  tag: 'PRODUCT' | 'OSS';
  url: string;
};
```

---

## Cloudflare Pages Config

`wrangler.toml`:
```toml
name = "portfolio"
pages_build_output_dir = "dist"
```

Build command: `vite build`
Output dir: `dist`

---

## Out of Scope

- Multiple pages / routing
- Blog
- Contact form
- Screenshots or images of projects
- Dark mode toggle
- Mobile-specific layout changes (single column already works on mobile)
