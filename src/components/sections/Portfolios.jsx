import { PORTFOLIO_VERSIONS } from "@/data/portfolios";
import Section from "../layout/Section";
import LinkButton from "../ui/LinkButton";
import ProjectLinks from "../ui/ProjectLinks";

const Portfolios = () => {
  return (
    <Section id="portfolios" index={0} label="Archive" title="Previous portfolios">
      <div className="lg-skills">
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
      <div className="lg-actions lg-portfolios-back">
        <LinkButton href="/" label="← Back to current portfolio" />
      </div>
    </Section>
  );
};

export default Portfolios;
