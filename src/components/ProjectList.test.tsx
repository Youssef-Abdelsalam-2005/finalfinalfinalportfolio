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
