import HalftoneCanvas from './components/HalftoneCanvas'
import Identity from './components/Identity'
import ProjectList from './components/ProjectList'
import { projects } from './data/projects'

export default function App() {
  return (
    <>
      <HalftoneCanvas />

      <div className="content-layer">
        <div className="frosted-panel" />

        <div className="content-text">
          <div className="animate-in" style={{ animationDelay: '100ms' }}>
            <Identity
              name="Youssef Bannona"
              tagline="does things idk"
            />
          </div>
          <div>
            <ProjectList projects={projects} />
          </div>
          <div className="social-links animate-in" style={{ animationDelay: '520ms' }}>
            <a
              href="https://github.com/Youssef-Abdelsalam-2005"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
            >
              github
            </a>
            <a
              href="https://www.linkedin.com/in/yxa/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
            >
              linkedin
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
