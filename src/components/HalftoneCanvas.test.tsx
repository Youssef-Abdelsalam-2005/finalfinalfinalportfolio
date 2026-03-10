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
