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
