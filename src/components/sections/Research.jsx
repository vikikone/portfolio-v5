import { RESEARCH, RESEARCH_FI } from "@/data/research"
import { useLanguage } from "@/localization"
import { pad } from "@/hooks/pad"
import Section from "../layout/Section"

const Research = () => {
  const { language } = useLanguage()
  const research = language === "fi" ? RESEARCH_FI : RESEARCH

  return (
    <Section id="research" index={1} title={research.title}>
      <div className="indent">
        <div className="research-grid">
          <div>
            <p className="eyebrow status">
              <span className="dot" aria-hidden="true" />
              {research.status}
            </p>
            <p className="research-lead">{research.lead}</p>
          </div>
          <ol className="threads">
            {research.threads.map((t, i) => (
              <li key={t.title}>
                <span className="thread-num">R.{pad(i)}</span>
                <h3>{t.title}</h3>
                <p>{t.body}</p>
              </li>
            ))}
          </ol>
        </div>
        <blockquote className="principle">{research.principle}</blockquote>
        <p className="principle-note">{research.closing}</p>
      </div>
    </Section>
  )
}

export default Research
