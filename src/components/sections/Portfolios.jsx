import Section from "../layout/Section";
import { PORTFOLIO_VERSIONS } from "@/data/portfolios";
import ProjectLinks from "../ui/ProjectLinks";


const Portfolios = () => {
  return (
    <Section id="portfolios" index={0} label="Archive" title="Previous portfolios">
      <div className="lg-portfolios">
        <div className="lg-prose">
          <p>
            I rebuild my portfolio whenever I've learned enough to do it better. These are the earlier ones, still online if you're curious.
          </p>
        </div>
        <div className="lg-version-grid">
          {PORTFOLIO_VERSIONS.map((version) => (
            <article className="lg-version-card lg-stk" key={version.id}>
              <div className={`lg-version-preview is-${version.accent}`}>
                <img src={version.image} alt={`Preview of ${version.title}`} />
                <ul className="lg-version-tags stk-items" aria-label="Technology stack">
                  {version.stack.map((tag) => (
                    <li key={tag} className="stk-item">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg-version-content">
                <div className="lg-version-meta">
                  <span>{version.label}</span>
                  <span>{version.year}</span>
                </div>
                <h3>{version.title}</h3>
                <p>{version.description}</p>
                <ProjectLinks project={version} />
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="lg-actions lg-portfolios-back">
        <a className="lg-btn" href="/">
          ← Back to current portfolio
        </a>
      </div>

    </Section>
  );
};

export default Portfolios;
