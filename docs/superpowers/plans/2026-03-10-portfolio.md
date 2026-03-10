# Portfolio Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a single-page portfolio with an animated halftone canvas background, cream/rust/blue palette, and a minimal project list with frosted readability panel, deployable to Cloudflare Pages.

**Architecture:** Vite + React + TypeScript SPA. A fixed full-viewport canvas runs the animation loop independently. React renders the content layer (identity + project list) on top. No routing, no backend.

**Tech Stack:** Vite, React 18, TypeScript, Vitest, React Testing Library, Cloudflare Pages (wrangler), Zodiak Light (via Fontshare CDN)

---

## Chunk 1: Project Scaffolding

### Task 1: Scaffold Vite + React + TypeScript project

**Files:**
- Create: `package.json`
- Create: `vite.config.ts`
- Create: `tsconfig.json`
- Create: `index.html`
- Create: `src/main.tsx`
- Create: `wrangler.toml`

- [ ] **Step 1: Scaffold the project**

```bash
cd /home/yxa/Work/personal/portfolios/mar-2026
npm create vite@latest . -- --template react-ts
npm install
```

Expected: `node_modules/` created, no errors.

- [ ] **Step 2: Install test dependencies**

```bash
npm install -D vitest @vitest/ui jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event
```

- [ ] **Step 3: Configure Vitest in vite.config.ts**

Replace the contents of `vite.config.ts`:

```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test-setup.ts'],
    globals: true,
  },
})
```

- [ ] **Step 4: Create test setup file**

Create `src/test-setup.ts`:

```ts
import '@testing-library/jest-dom'
```

- [ ] **Step 5: Add test script to package.json**

In `package.json`, add to `"scripts"`:
```json
"test": "vitest run",
"test:watch": "vitest"
```

- [ ] **Step 6: Create wrangler.toml**

Create `wrangler.toml`:

```toml
name = "portfolio"
pages_build_output_dir = "dist"
```

- [ ] **Step 7: Verify dev server starts**

```bash
npm run dev
```

Expected: Server starts on `http://localhost:5173`. Stop with Ctrl+C.

- [ ] **Step 8: Commit**

```bash
git add -A
git commit -m "chore: scaffold Vite + React + TS project with Vitest"
```

---

### Task 2: Global styles and reset

**Files:**
- Modify: `src/styles/index.css` (rename from `src/index.css`)
- Modify: `src/main.tsx`

- [ ] **Step 1: Add Zodiak font to index.html**

In `index.html`, add inside `<head>`:

```html
<link rel="preconnect" href="https://api.fontshare.com">
<link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=zodiak@300&display=swap">
```

Full `index.html` should look like:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.ico" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Portfolio</title>
    <link rel="preconnect" href="https://api.fontshare.com">
    <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=zodiak@300&display=swap">
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

- [ ] **Step 2: Create global CSS**

Create `src/styles/index.css`:

```css
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html, body, #root {
  width: 100%;
  height: 100%;
  overflow: hidden;
}

body {
  background: #ede8dd;
  /* Zodiak Light for editorial serif feel; monospace as fallback */
  font-family: 'Zodiak', 'Times New Roman', Georgia, serif;
  font-weight: 300;
  -webkit-font-smoothing: antialiased;
}

/* Monospace utility class — used for tags and descriptions */
.mono {
  font-family: 'Courier New', 'Menlo', 'Consolas', monospace;
}
```

- [ ] **Step 4: Update main.tsx to import new CSS path**

Replace `src/main.tsx`:

```tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

- [ ] **Step 5: Delete generated boilerplate**

```bash
rm -f src/App.css src/assets/react.svg public/vite.svg src/index.css
```

- [ ] **Step 6: Stub App.tsx**

Replace `src/App.tsx`:

```tsx
export default function App() {
  return <div>portfolio</div>
}
```

- [ ] **Step 5: Verify app still loads**

```bash
npm run dev
```

Open `http://localhost:5173` — should show plain cream background with "portfolio" text.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "chore: add global styles and clean up boilerplate"
```

---

## Chunk 2: Noise Utility + HalftoneCanvas

### Task 3: Noise utility

**Files:**
- Create: `src/utils/noise.ts`
- Create: `src/utils/noise.test.ts`

- [ ] **Step 1: Write failing tests**

Create `src/utils/noise.test.ts`:

```ts
import { describe, it, expect } from 'vitest'
import { smoothNoise, lerpColor } from './noise'

describe('smoothNoise', () => {
  it('returns a value between -1 and 1', () => {
    const n = smoothNoise(0.5, 0.5, 0)
    expect(n).toBeGreaterThanOrEqual(-1)
    expect(n).toBeLessThanOrEqual(1)
  })

  it('produces different values for different inputs', () => {
    const a = smoothNoise(0.1, 0.2, 0)
    const b = smoothNoise(0.8, 0.7, 1)
    expect(a).not.toBeCloseTo(b, 3)
  })

  it('is deterministic — same inputs produce same output', () => {
    expect(smoothNoise(0.3, 0.4, 0.5)).toBeCloseTo(smoothNoise(0.3, 0.4, 0.5), 10)
  })
})

describe('lerpColor', () => {
  it('returns the first color at t=0', () => {
    expect(lerpColor([100, 50, 20], [200, 100, 40], 0)).toEqual([100, 50, 20])
  })

  it('returns the second color at t=1', () => {
    expect(lerpColor([100, 50, 20], [200, 100, 40], 1)).toEqual([200, 100, 40])
  })

  it('interpolates midpoint correctly', () => {
    expect(lerpColor([0, 0, 0], [200, 100, 50], 0.5)).toEqual([100, 50, 25])
  })

  it('clamps t above 1', () => {
    expect(lerpColor([0, 0, 0], [100, 100, 100], 2)).toEqual([100, 100, 100])
  })

  it('clamps t below 0', () => {
    expect(lerpColor([50, 50, 50], [100, 100, 100], -1)).toEqual([50, 50, 50])
  })
})
```

- [ ] **Step 2: Run tests to confirm they fail**

```bash
npm test
```

Expected: FAIL — `smoothNoise` and `lerpColor` not found.

- [ ] **Step 3: Implement noise.ts**

Create `src/utils/noise.ts`:

```ts
export type RGB = [number, number, number]

/**
 * Smooth animated noise in range [-1, 1].
 * Uses trig harmonics to simulate Perlin-like field.
 */
export function smoothNoise(x: number, y: number, t: number): number {
  return (
    Math.sin(x * 1.3 + t * 0.7) * Math.cos(y * 0.9 + t * 0.5) +
    Math.sin(x * 0.7 - y * 1.1 + t * 0.4) * 0.5 +
    Math.cos(x * 2.1 + y * 1.7 + t * 0.3) * 0.3
  ) / 1.8
}

/**
 * Linearly interpolate between two RGB colors.
 * t is clamped to [0, 1].
 */
export function lerpColor(a: RGB, b: RGB, t: number): RGB {
  const tc = Math.max(0, Math.min(1, t))
  return [
    Math.round(a[0] + (b[0] - a[0]) * tc),
    Math.round(a[1] + (b[1] - a[1]) * tc),
    Math.round(a[2] + (b[2] - a[2]) * tc),
  ]
}
```

- [ ] **Step 4: Run tests to confirm they pass**

```bash
npm test
```

Expected: all 8 tests PASS.

- [ ] **Step 5: Commit**

```bash
git add src/utils/
git commit -m "feat: add noise and lerpColor utilities"
```

---

### Task 4: HalftoneCanvas component

**Files:**
- Create: `src/components/HalftoneCanvas.tsx`
- Create: `src/components/HalftoneCanvas.test.tsx`

- [ ] **Step 1: Write failing test**

Create `src/components/HalftoneCanvas.test.tsx`:

```tsx
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render } from '@testing-library/react'
import HalftoneCanvas from './HalftoneCanvas'

// jsdom doesn't implement canvas — mock it
beforeEach(() => {
  HTMLCanvasElement.prototype.getContext = vi.fn().mockReturnValue({
    fillStyle: '',
    fillRect: vi.fn(),
    beginPath: vi.fn(),
    arc: vi.fn(),
    fill: vi.fn(),
  })
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('HalftoneCanvas', () => {
  it('renders a canvas element', () => {
    const { container } = render(<HalftoneCanvas />)
    expect(container.querySelector('canvas')).toBeTruthy()
  })

  it('canvas is positioned fixed and fills viewport', () => {
    const { container } = render(<HalftoneCanvas />)
    const canvas = container.querySelector('canvas')!
    expect(canvas.style.position).toBe('fixed')
  })
})
```

- [ ] **Step 2: Run tests to confirm they fail**

```bash
npm test
```

Expected: FAIL — `HalftoneCanvas` not found.

- [ ] **Step 3: Implement HalftoneCanvas**

Create `src/components/HalftoneCanvas.tsx`:

```tsx
import { useEffect, useRef } from 'react'
import { smoothNoise, lerpColor, type RGB } from '../utils/noise'

const SPACING = 10
const TIME_STEP = 0.006

const INK: RGB  = [42, 35, 24]
const RUST: RGB = [200, 67, 42]
const BLUE: RGB = [74, 124, 181]

export default function HalftoneCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId: number
    let t = 0

    function resize() {
      canvas!.width = window.innerWidth
      canvas!.height = window.innerHeight
    }

    function draw() {
      const w = canvas!.width
      const h = canvas!.height

      ctx!.fillStyle = '#ede8dd'
      ctx!.fillRect(0, 0, w, h)

      // Orb positions — independent Lissajous-like paths
      const orbR = {
        x: 0.65 + Math.sin(t * 0.38) * 0.22,
        y: 0.35 + Math.cos(t * 0.31) * 0.25,
      }
      const orbB = {
        x: 0.35 + Math.sin(t * 0.27 + 2) * 0.20,
        y: 0.55 + Math.cos(t * 0.35 + 1) * 0.20,
      }

      const cols = Math.ceil(w / SPACING) + 1
      const rows = Math.ceil(h / SPACING) + 1

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = c * SPACING
          const y = r * SPACING
          const nx = c / cols
          const ny = r / rows

          const n = smoothNoise(nx * 3.5, ny * 3, t)
          const val = (n + 1) / 2  // normalise to 0..1
          const radius = val * SPACING * 0.44

          if (radius < 0.35) continue

          // Fade mask: dissolve dots on the left side where text lives
          const fade = Math.max(0, Math.min(1, (nx - 0.3) / 0.35))
          if (fade < 0.01) continue

          // Color: interpolate from ink toward rust or blue by orb proximity
          const dr = Math.sqrt((nx - orbR.x) ** 2 + (ny - orbR.y) ** 2)
          const db = Math.sqrt((nx - orbB.x) ** 2 + (ny - orbB.y) ** 2)
          const mr = Math.max(0, 1 - dr * 2.8)
          const mb = Math.max(0, 1 - db * 2.8)

          let col: RGB = [...INK]
          col = lerpColor(col, RUST, mr)
          col = lerpColor(col, BLUE, mb)

          const alpha = (0.07 + val * 0.68) * fade
          ctx!.beginPath()
          ctx!.arc(x, y, radius, 0, Math.PI * 2)
          ctx!.fillStyle = `rgba(${col[0]},${col[1]},${col[2]},${alpha})`
          ctx!.fill()
        }
      }

      t += TIME_STEP
      animId = requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener('resize', resize)
    animId = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        display: 'block',
      }}
    />
  )
}
```

- [ ] **Step 4: Run tests to confirm they pass**

```bash
npm test
```

Expected: all tests PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/HalftoneCanvas.tsx src/components/HalftoneCanvas.test.tsx
git commit -m "feat: add HalftoneCanvas with dual-orb color system"
```

---

## Chunk 3: Data + Content Components

### Task 5: Project data

**Files:**
- Create: `src/data/projects.ts`
- Create: `src/data/projects.test.ts`

- [ ] **Step 1: Write failing test**

Create `src/data/projects.test.ts`:

```ts
import { describe, it, expect } from 'vitest'
import { projects, type Project } from './projects'

describe('projects data', () => {
  it('exports a non-empty array', () => {
    expect(Array.isArray(projects)).toBe(true)
    expect(projects.length).toBeGreaterThan(0)
  })

  it('every project has required fields', () => {
    for (const p of projects) {
      expect(typeof p.name).toBe('string')
      expect(p.name.length).toBeGreaterThan(0)
      expect(typeof p.description).toBe('string')
      expect(p.description.length).toBeGreaterThan(0)
      expect(['PRODUCT', 'OSS']).toContain(p.tag)
      expect(typeof p.url).toBe('string')
      expect(p.url.length).toBeGreaterThan(0)
    }
  })
})
```

- [ ] **Step 2: Run to confirm failure**

```bash
npm test
```

Expected: FAIL — `projects` not found.

- [ ] **Step 3: Implement projects.ts**

Create `src/data/projects.ts` — fill in your real projects:

```ts
export type Project = {
  name: string
  description: string
  tag: 'PRODUCT' | 'OSS'
  url: string
}

export const projects: Project[] = [
  {
    name: 'project-one',
    description: 'Short description of what this is and who it is for',
    tag: 'PRODUCT',
    url: 'https://example.com',
  },
  {
    name: 'oss-library',
    description: 'What problem it solves in one sentence',
    tag: 'OSS',
    url: 'https://github.com/you/oss-library',
  },
  {
    name: 'another-thing',
    description: 'A sentence about this project',
    tag: 'PRODUCT',
    url: 'https://example.com/another',
  },
]
```

> **Note:** Replace placeholder entries with your real projects before deploying.

- [ ] **Step 4: Run tests to confirm they pass**

```bash
npm test
```

Expected: all tests PASS.

- [ ] **Step 5: Commit**

```bash
git add src/data/
git commit -m "feat: add project data schema and placeholder entries"
```

---

### Task 6: Identity component

**Files:**
- Create: `src/components/Identity.tsx`
- Create: `src/components/Identity.test.tsx`

- [ ] **Step 1: Write failing test**

Create `src/components/Identity.test.tsx`:

```tsx
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Identity from './Identity'

describe('Identity', () => {
  it('renders the name', () => {
    render(<Identity name="ada lovelace" tagline="builds things" />)
    expect(screen.getByText('ada lovelace')).toBeTruthy()
  })

  it('renders the tagline', () => {
    render(<Identity name="ada lovelace" tagline="builds things" />)
    expect(screen.getByText('builds things')).toBeTruthy()
  })
})
```

- [ ] **Step 2: Run to confirm failure**

```bash
npm test
```

Expected: FAIL.

- [ ] **Step 3: Implement Identity**

Create `src/components/Identity.tsx`:

```tsx
type Props = {
  name: string
  tagline: string
}

export default function Identity({ name, tagline }: Props) {
  return (
    <div style={{ marginBottom: '2rem' }}>
      <div style={{
        fontFamily: "'Zodiak', 'Times New Roman', Georgia, serif",
        fontSize: '22px',
        fontWeight: 300,
        color: '#1e1a14',
        letterSpacing: '-0.01em',
      }}>
        {name}
      </div>
      <div style={{
        fontFamily: "'Courier New', 'Menlo', 'Consolas', monospace",
        fontSize: '11px',
        color: '#a09080',
        marginTop: '6px',
        letterSpacing: '0.02em',
      }}>
        {tagline}
      </div>
    </div>
  )
}
```

- [ ] **Step 4: Run tests to confirm they pass**

```bash
npm test
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/Identity.tsx src/components/Identity.test.tsx
git commit -m "feat: add Identity component"
```

---

### Task 7: ProjectList component

**Files:**
- Create: `src/components/ProjectList.tsx`
- Create: `src/components/ProjectList.test.tsx`

- [ ] **Step 1: Write failing tests**

Create `src/components/ProjectList.test.tsx`:

```tsx
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import ProjectList from './ProjectList'
import type { Project } from '../data/projects'

const mockProjects: Project[] = [
  { name: 'thing-one', description: 'Does something', tag: 'PRODUCT', url: 'https://a.com' },
  { name: 'thing-two', description: 'Open source util', tag: 'OSS', url: 'https://b.com' },
]

describe('ProjectList', () => {
  it('renders all projects', () => {
    render(<ProjectList projects={mockProjects} />)
    expect(screen.getByText('thing-one')).toBeTruthy()
    expect(screen.getByText('thing-two')).toBeTruthy()
  })

  it('renders descriptions', () => {
    render(<ProjectList projects={mockProjects} />)
    expect(screen.getByText('Does something')).toBeTruthy()
  })

  it('renders PRODUCT tag', () => {
    render(<ProjectList projects={mockProjects} />)
    expect(screen.getByText('PRODUCT')).toBeTruthy()
  })

  it('renders OSS tag', () => {
    render(<ProjectList projects={mockProjects} />)
    expect(screen.getByText('OSS')).toBeTruthy()
  })

  it('renders links with correct href', () => {
    render(<ProjectList projects={mockProjects} />)
    const links = screen.getAllByRole('link')
    expect(links[0]).toHaveAttribute('href', 'https://a.com')
    expect(links[1]).toHaveAttribute('href', 'https://b.com')
  })
})
```

- [ ] **Step 2: Run to confirm failure**

```bash
npm test
```

Expected: FAIL.

- [ ] **Step 3: Implement ProjectList**

Create `src/components/ProjectList.tsx`:

```tsx
import type { Project } from '../data/projects'

const TAG_STYLES: Record<Project['tag'], React.CSSProperties> = {
  PRODUCT: {
    background: 'rgba(200, 67, 42, 0.10)',
    color: '#c8432a',
    border: '1px solid rgba(200, 67, 42, 0.25)',
  },
  OSS: {
    background: 'rgba(74, 124, 181, 0.10)',
    color: '#4a7cb5',
    border: '1px solid rgba(74, 124, 181, 0.25)',
  },
}

type Props = {
  projects: Project[]
}

export default function ProjectList({ projects }: Props) {
  return (
    <div>
      {projects.map((project, i) => (
        <a
          key={project.name}
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'block',
            padding: '9px 0',
            borderBottom: i < projects.length - 1 ? '1px solid rgba(0,0,0,0.07)' : 'none',
            textDecoration: 'none',
            color: 'inherit',
            // stagger animation vars — consumed by CSS animation
            animationDelay: `${300 + i * 60}ms`,
          }}
          className="project-row"
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{
              fontFamily: "'Zodiak', 'Times New Roman', Georgia, serif",
              fontSize: '14px',
              fontWeight: 300,
              color: '#2a2318',
              letterSpacing: '-0.01em',
            }}>
              {project.name}
            </span>
            <span style={{
              fontFamily: 'inherit',
              fontSize: '8px',
              letterSpacing: '0.07em',
              padding: '2px 6px',
              borderRadius: '2px',
              ...TAG_STYLES[project.tag],
            }}>
              {project.tag}
            </span>
            <span className="project-arrow" style={{
              marginLeft: 'auto',
              fontSize: '12px',
              color: '#c8432a',
              opacity: 0,
              transition: 'opacity 150ms ease',
            }}>
              →
            </span>
          </div>
          <div style={{
            fontFamily: 'inherit',
            fontSize: '10px',
            color: '#9a907e',
            marginTop: '3px',
            lineHeight: 1.4,
          }}>
            {project.description}
          </div>
        </a>
      ))}
    </div>
  )
}
```

- [ ] **Step 4: Run tests to confirm they pass**

```bash
npm test
```

Expected: all PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/ProjectList.tsx src/components/ProjectList.test.tsx
git commit -m "feat: add ProjectList component with tag styles"
```

---

## Chunk 4: Assembly, Animations, and Polish

### Task 8: Page animations in CSS

**Files:**
- Modify: `src/styles/index.css`

- [ ] **Step 1: Add animation keyframes and classes**

Append to `src/styles/index.css`:

```css
/* Fade-in + slide-up entrance */
@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-in {
  opacity: 0;
  animation: fadeUp 400ms ease-out forwards;
}

/* Project row hover */
.project-row:hover {
  background: rgba(237, 232, 221, 0.4);
  border-radius: 2px;
  padding-left: 4px;
  padding-right: 4px;
  margin-left: -4px;
  margin-right: -4px;
}

.project-row:hover .project-arrow {
  opacity: 1 !important;
}
```

- [ ] **Step 2: Commit**

```bash
git add src/styles/index.css
git commit -m "feat: add entrance animation and hover styles"
```

---

### Task 9: Wire everything together in App.tsx

**Files:**
- Modify: `src/App.tsx`
- Create: `src/App.test.tsx`

- [ ] **Step 1: Write failing test**

Create `src/App.test.tsx`:

```tsx
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from './App'

beforeEach(() => {
  HTMLCanvasElement.prototype.getContext = vi.fn().mockReturnValue({
    fillStyle: '',
    fillRect: vi.fn(),
    beginPath: vi.fn(),
    arc: vi.fn(),
    fill: vi.fn(),
  })
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('App', () => {
  it('renders a canvas', () => {
    const { container } = render(<App />)
    expect(container.querySelector('canvas')).toBeTruthy()
  })

  it('renders the content panel', () => {
    render(<App />)
    // Identity name — update this to your real name
    expect(screen.getByText(/your name/i)).toBeTruthy()
  })
})
```

- [ ] **Step 2: Run to confirm failure**

```bash
npm test
```

Expected: FAIL — App renders a stub.

- [ ] **Step 3: Implement App.tsx**

Replace `src/App.tsx`:

```tsx
import HalftoneCanvas from './components/HalftoneCanvas'
import Identity from './components/Identity'
import ProjectList from './components/ProjectList'
import { projects } from './data/projects'

export default function App() {
  return (
    <>
      <HalftoneCanvas />

      {/* Full-viewport content layer */}
      <div style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1,
        display: 'flex',
        alignItems: 'center',
      }}>
        {/* Frosted panel — left side, feathers right */}
        <div style={{
          position: 'absolute',
          inset: 0,
          right: '40%',
          background: 'rgba(237, 232, 221, 0.82)',
          backdropFilter: 'blur(2px)',
          WebkitBackdropFilter: 'blur(2px)',
          WebkitMaskImage: 'linear-gradient(to right, black 65%, transparent 100%)',
          maskImage: 'linear-gradient(to right, black 65%, transparent 100%)',
        }} />

        {/* Text content */}
        <div style={{
          position: 'relative',
          zIndex: 2,
          padding: '0 48px',
          width: '100%',
          maxWidth: '520px',
        }}>
          <div className="animate-in" style={{ animationDelay: '100ms' }}>
            <Identity
              name="your name"
              tagline="builds things"
            />
          </div>
          <div className="animate-in" style={{ animationDelay: '220ms' }}>
            <ProjectList projects={projects} />
          </div>
        </div>
      </div>
    </>
  )
}
```

> **Note:** Replace `"your name"` and `"builds things"` with your real name and tagline.

- [ ] **Step 4: Run tests to confirm they pass**

```bash
npm test
```

Expected: all tests PASS.

- [ ] **Step 5: Check it visually**

```bash
npm run dev
```

Open `http://localhost:5173`. You should see:
- Animated halftone dots on cream background, rust + blue orbs drifting
- Left side: frosted panel with your name and project list fading in
- Hover over project rows to confirm arrow appears

- [ ] **Step 6: Commit**

```bash
git add src/App.tsx src/App.test.tsx
git commit -m "feat: assemble App with canvas, frosted panel, and content"
```

---

### Task 10: Production build and Cloudflare Pages deploy

**Files:**
- None (uses existing config)

- [ ] **Step 1: Run production build**

```bash
npm run build
```

Expected: `dist/` created with `index.html` and assets. No TypeScript errors.

- [ ] **Step 2: Preview production build locally**

```bash
npm run preview
```

Open `http://localhost:4173` — confirm it looks identical to dev.

- [ ] **Step 3: Deploy to Cloudflare Pages**

Option A — via Wrangler CLI:
```bash
npx wrangler pages deploy dist --project-name portfolio
```

Option B — via GitHub: push to your repo, connect it in the Cloudflare Pages dashboard, set build command to `npm run build` and output dir to `dist`.

- [ ] **Step 4: Final commit**

```bash
git add -A
git commit -m "chore: verify production build"
```

---

## Checklist Summary

| Task | Description |
|------|-------------|
| 1 | Scaffold Vite + React + TS + Vitest |
| 2 | Global styles + cleanup |
| 3 | Noise utility + tests |
| 4 | HalftoneCanvas component + tests |
| 5 | Project data + schema tests |
| 6 | Identity component + tests |
| 7 | ProjectList component + tests |
| 8 | CSS animations + hover styles |
| 9 | App assembly + integration test |
| 10 | Build + deploy to Cloudflare Pages |

## Before Deploying — Personalise

- `src/data/projects.ts` — replace placeholder projects with real ones
- `src/App.tsx` — replace `"your name"` and `"builds things"`
