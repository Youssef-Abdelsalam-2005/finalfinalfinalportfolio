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
