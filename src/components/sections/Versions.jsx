import Section from "../layout/Section";
import { PORTFOLIO_VERSIONS } from "@/data/versions";
import ProjectLinks from "../ui/ProjectLinks";

const Versions = () => {
  return (
    <Section id="versions" index={0} label="Archive" title="Previous versions">
      <div className="lg-versions">
        <p className="lg-versions-intro">
          Every portfolio is a snapshot in time. Here is how mine has changed
          as I have grown as a developer.
        </p>
        <div className="lg-version-grid">
          {PORTFOLIO_VERSIONS.map((version) => (
            <article className="lg-version-card" key={version.id}>
              <div className={`lg-version-preview is-${version.accent}`}>
                {version.image ? (
                  <img src={version.image} alt={`Preview of ${version.title}`} />
                ) : null}
                <span>{version.id}</span>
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
    </Section>
  );
};

export default Versions;
