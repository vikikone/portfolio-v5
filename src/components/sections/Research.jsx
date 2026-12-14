import { RESEARCH } from "@/data/research"
import { pad } from "@/hooks/pad"
import Section from "../layout/Section"

const Research = () => {
  return (
    <Section id="research" index={1} title={RESEARCH.title}>
      <div className="indent">
        <div className="research-grid">
          <div>
            <p className="eyebrow status">
              <span className="dot" aria-hidden="true" />
              {RESEARCH.status}
            </p>
            <p className="research-lead">{RESEARCH.lead}</p>
          </div>
          <ol className="threads">
            {RESEARCH.threads.map((t, i) => (
              <li key={t.title}>
                <span className="thread-num">R.{pad(i)}</span>
                <h3>{t.title}</h3>
                <p>{t.body}</p>
              </li>
            ))}
          </ol>
        </div>
        <blockquote className="principle">{RESEARCH.principle}</blockquote>
        <p className="principle-note">{RESEARCH.closing}</p>
      </div>
    </Section>
  )
}

export default Research