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
