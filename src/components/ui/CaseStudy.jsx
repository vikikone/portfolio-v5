import React from 'react'
import { pad } from '@/hooks/pad'
import ProjectLinks from './ProjectLinks'
import Carousel from './Carousel'
import StackDiagram from './StackDiagram'

const CaseStudy = ({ project, index }) => {
  return (
    <article className="lg-case" id={`project-${project.id}`}>
      <header className="lg-case-head">
        <div>
          <p className="lg-eyebrow">
            <span className="lg-case-num">P.{pad(index)}</span> · {project.category}
          </p>
          <h3>{project.title}</h3>
          <p className="lg-case-summary">{project.summary}</p>
        </div>
        <ProjectLinks project={project} />
      </header>

      {/* Two columns so a whole project fits one screen: visuals left, text right.
          Below 1180px the columns collapse and CSS reorders the stack to the end. */}
      <div className="lg-case-grid">
        <div className="lg-case-media">
          <Carousel images={project.images} title={project.title} thumbs className="lg-car" />
          <div className="lg-case-stack">
            <p className="lg-eyebrow">Stack</p>
            <StackDiagram stack={project.stack} tested={project.tested} className="lg-stk" />
          </div>
        </div>
        <div className="lg-case-text">
          <dl className="lg-figures">
            {project.stats.map((s) => (
              <div key={s.label}>
                <dd>{s.value}</dd>
                <dt>{s.label}</dt>
              </div>
            ))}
          </dl>
          <p className="lg-eyebrow">What I built</p>
          <ul className="lg-bullets">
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