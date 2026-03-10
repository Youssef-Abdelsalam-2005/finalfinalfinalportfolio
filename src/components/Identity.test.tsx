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
