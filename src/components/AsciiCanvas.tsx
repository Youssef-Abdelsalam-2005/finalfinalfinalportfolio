import { useEffect, useRef } from 'react'
import { smoothNoise, lerpColor, type RGB } from '../utils/noise'

const SPACING = 10
const FONT_SIZE = 10
const TIME_STEP = 0.006

const INK: RGB = [42, 35, 24]
const RUST: RGB = [200, 67, 42]
const BLUE: RGB = [74, 124, 181]

const ORB_RADIUS = 140
const MAX_DISPLACE = 28

const CHARS = ['.', ':', '-', '~', '+', '*', '#', '@']

function pickChar(val: number): string {
  const i = Math.min(CHARS.length - 1, Math.floor(val * CHARS.length))
  return CHARS[i]
}

export default function AsciiCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId = 0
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

      ctx!.font = `${FONT_SIZE}px monospace`
      ctx!.textAlign = 'center'
      ctx!.textBaseline = 'middle'

      const orbR = {
        x: (0.65 + Math.sin(t * 0.38) * 0.22) * w,
        y: (0.35 + Math.cos(t * 0.31) * 0.25) * h,
      }
      const orbB = {
        x: (0.35 + Math.sin(t * 0.27 + 2) * 0.20) * w,
        y: (0.55 + Math.cos(t * 0.35 + 1) * 0.20) * h,
      }

      const cols = Math.ceil(w / SPACING) + 1
      const rows = Math.ceil(h / SPACING) + 1

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const gx = c * SPACING
          const gy = r * SPACING
          const nx = c / cols
          const ny = r / rows

          const fade = Math.max(0, Math.min(1, (nx - 0.3) / 0.35))
          if (fade < 0.01) continue

          const n = smoothNoise(nx * 3.5, ny * 3, t)
          const val = (n + 1) / 2

          let dx = 0
          let dy = 0

          const drR = Math.sqrt((gx - orbR.x) ** 2 + (gy - orbR.y) ** 2)
          if (drR < ORB_RADIUS && drR > 0.1) {
            const strength = MAX_DISPLACE * ((1 - drR / ORB_RADIUS) ** 2)
            dx += ((gx - orbR.x) / drR) * strength
            dy += ((gy - orbR.y) / drR) * strength
          }

          const drB = Math.sqrt((gx - orbB.x) ** 2 + (gy - orbB.y) ** 2)
          if (drB < ORB_RADIUS && drB > 0.1) {
            const strength = MAX_DISPLACE * ((1 - drB / ORB_RADIUS) ** 2)
            dx += ((gx - orbB.x) / drB) * strength
            dy += ((gy - orbB.y) / drB) * strength
          }

          const rx = gx + dx
          const ry = gy + dy

          const mrN = Math.sqrt((nx - (orbR.x / w)) ** 2 + (ny - (orbR.y / h)) ** 2)
          const mbN = Math.sqrt((nx - (orbB.x / w)) ** 2 + (ny - (orbB.y / h)) ** 2)
          const mr = Math.max(0, 1 - mrN * 2.8)
          const mb = Math.max(0, 1 - mbN * 2.8)

          let col: RGB = [...INK]
          col = lerpColor(col, RUST, mr)
          col = lerpColor(col, BLUE, mb)

          const alpha = (0.08 + val * 0.62) * fade
          const ch = pickChar(val)

          ctx!.fillStyle = `rgba(${col[0]},${col[1]},${col[2]},${alpha})`
          ctx!.fillText(ch, rx, ry)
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
