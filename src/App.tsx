import HalftoneCanvas from './components/HalftoneCanvas'
import Identity from './components/Identity'
import ProjectList from './components/ProjectList'
import { projects } from './data/projects'

export default function App() {
  return (
    <>
      <HalftoneCanvas />

      {/* Full-viewport content layer */}
      <div style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1,
        display: 'flex',
        alignItems: 'center',
      }}>
        {/* Frosted panel — left side, feathers right */}
        <div style={{
          position: 'absolute',
          inset: 0,
          right: '40%',
          background: 'rgba(237, 232, 221, 0.82)',
          backdropFilter: 'blur(2px)',
          WebkitBackdropFilter: 'blur(2px)',
          WebkitMaskImage: 'linear-gradient(to right, black 65%, transparent 100%)',
          maskImage: 'linear-gradient(to right, black 65%, transparent 100%)',
        }} />

        {/* Text content */}
        <div style={{
          position: 'relative',
          zIndex: 2,
          padding: '0 48px',
          width: '100%',
          maxWidth: '520px',
        }}>
          <div className="animate-in" style={{ animationDelay: '100ms' }}>
            <Identity
              name="your name"
              tagline="builds things"
            />
          </div>
          <div className="animate-in" style={{ animationDelay: '220ms' }}>
            <ProjectList projects={projects} />
          </div>
        </div>
      </div>
    </>
  )
}
