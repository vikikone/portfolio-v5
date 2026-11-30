import { pad } from '@/hooks/pad'
import Carousel from './Carousel'
import ProjectLinks from './ProjectLinks'
import StackDiagram from './StackDiagram'

const CaseStudy = ({ project, index }) => {
  return (
    <article className="case" id={`project-${project.id}`}>
      <header className="case-head">
        <div>
          <p className="eyebrow">
            <span className="case-num">P.{pad(index)}</span> · {project.category}
          </p>
          <h3>{project.title}</h3>
          <p className="case-summary">{project.summary}</p>
        </div>
        <ProjectLinks project={project} />
      </header>

      {/* Two columns so a whole project fits one screen: visuals left, text right.
          Below 1180px the columns collapse and CSS reorders the stack to the end. */}
      <div className="case-grid">
        <div className="case-media">
          <Carousel images={project.images} title={project.title} thumbs className="car" />
          <div className="case-stack">
            <p className="eyebrow">Stack</p>
            <StackDiagram stack={project.stack} tested={project.tested} className="stk" />
          </div>
        </div>
        <div className="case-text">
          <dl className="figures">
            {project.stats.map((s) => (
              <div key={s.label}>
                <dd>{s.value}</dd>
                <dt>{s.label}</dt>
              </div>
            ))}
          </dl>
          <p className="eyebrow">What I built</p>
          <ul className="bullets">
            {project.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  )
}

export default CaseStudy