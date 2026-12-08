import { PORTFOLIO_VERSIONS } from "@/data/portfolios";
import { useScrollLock } from "@/hooks/useScrollLock";
import { useEffect, useRef, useState } from "react";
import Section from "../layout/Section";
import LinkButton from "../ui/LinkButton";
import ProjectLinks from "../ui/ProjectLinks";

const Portfolios = () => {
  const dialogRef = useRef(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useScrollLock(lightboxIndex !== null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (lightboxIndex !== null && !dialog.open) dialog.showModal();
    if (lightboxIndex === null && dialog.open) dialog.close();
  }, [lightboxIndex]);

  return (
    <Section id="portfolios" index={0} label="Archive" title="Previous portfolios">
      <div className="skills">
        {PORTFOLIO_VERSIONS.map((version, i) => (
          <article className="portfolio-card" key={version.id}>
            <button
              type="button"
              className="portfolio-preview"
              aria-label={`Enlarge preview of ${version.title}`}
              onClick={() => setLightboxIndex(i)}
            >
              <img src={version.image} alt={`Preview of ${version.title}`} />
            </button>
            <div className="portfolio-content">
              <div className="portfolio-meta">
                <span>{version.label}</span>
                <span>{version.year}</span>
              </div>
              <h3>{version.title}</h3>
              <p>{version.description}</p>
              <p className="portfolio-stack">{version.stack.join(" / ")}</p>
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
      <div className="actions portfolios-back">
        <LinkButton href="/" label="← Back to current portfolio" />
      </div>
    </Section>
  );
};

export default Portfolios;
