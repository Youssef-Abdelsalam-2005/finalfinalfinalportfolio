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
