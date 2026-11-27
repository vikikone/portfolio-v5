import { PORTFOLIO_VERSIONS } from "@/data/portfolios";
import { useEffect, useRef, useState } from "react";
import Section from "../layout/Section";
import LinkButton from "../ui/LinkButton";
import ProjectLinks from "../ui/ProjectLinks";

const Portfolios = () => {
  const dialogRef = useRef(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (lightboxIndex !== null && !dialog.open) dialog.showModal();
    if (lightboxIndex === null && dialog.open) dialog.close();
  }, [lightboxIndex]);

  return (
    <Section id="portfolios" index={0} label="Archive" title="Previous portfolios">
      <div className="lg-skills">
        {PORTFOLIO_VERSIONS.map((version, i) => (
          <article className="lg-version-card" key={version.id}>
            <div className={`lg-version-preview`}>
              <img src={version.image} alt={`Preview of ${version.title}`} onClick={() => setLightboxIndex(i)} />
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

            <dialog
              ref={dialogRef}
              className="car-lightbox"
              aria-label={`${version.title} screenshot`}
              onClose={() => setLightboxIndex(null)}
              onClick={(event) => {
                if (event.target === event.currentTarget) dialogRef.current.close();
              }}
            >
              {lightboxIndex !== null && (
                <>
                  <button
                    type="button"
                    className="car-lightbox-close"
                    aria-label="Close enlarged screenshot"
                    onClick={() => dialogRef.current.close()}
                  >
                    <span aria-hidden="true">&times;</span>
                  </button>
                  <img
                    src={PORTFOLIO_VERSIONS[lightboxIndex].image}
                    alt={`${PORTFOLIO_VERSIONS[lightboxIndex].title} screenshot ${lightboxIndex + 1} of ${PORTFOLIO_VERSIONS.length}`}
                  />
                </>
              )}
            </dialog>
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
