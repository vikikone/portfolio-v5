import Section from "../layout/Section";
import { PORTFOLIO_VERSIONS } from "@/data/portfolios";
import ProjectLinks from "../ui/ProjectLinks";


const Portfolios = () => {
  return (
    <Section id="portfolios" index={0} label="Archive" title="Previous portfolios">
      <div className="lg-portfolios">
        <div className="lg-skills lg-indent">
          {PORTFOLIO_VERSIONS.map((version) => (
            <article className="lg-version-card" key={version.id}>
              <div className={`lg-version-preview`}>
                <img src={version.image} alt={`Preview of ${version.title}`} />
              </div>
              <div className="lg-version-content">
                <div className="lg-version-meta">
                  <span>{version.label}</span>
                  <span>{version.year}</span>
                </div>
                <h3>{version.title}</h3>
                <p>{version.description}</p>
                <p className="lg-version-stack">{version.stack.join(" / ")}</p>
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
