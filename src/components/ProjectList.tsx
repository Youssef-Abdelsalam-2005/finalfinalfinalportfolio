import type { CSSProperties } from 'react'
import type { Project } from '../data/projects'

const TAG_STYLES: Record<Project['tag'], CSSProperties> = {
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
  STARTUP: {
    background: 'rgba(42, 35, 24, 0.07)',
    color: '#5a5040',
    border: '1px solid rgba(42, 35, 24, 0.18)',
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
            animationDelay: `${300 + i * 60}ms`,
          }}
          className="project-row animate-in"
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{
              fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
              fontSize: '13px',
              fontWeight: 500,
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
