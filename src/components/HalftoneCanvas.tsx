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
