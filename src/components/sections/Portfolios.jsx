import { PORTFOLIOS_FI } from "@/data/content-fi";
import { useLanguage } from "@/localization";
import { PORTFOLIO_VERSIONS } from "@/data/portfolios";
import { useScrollLock } from "@/hooks/useScrollLock";
import { useEffect, useRef, useState } from "react";
import Section from "../layout/Section";
import LinkButton from "../ui/LinkButton";
import ProjectLinks from "../ui/ProjectLinks";

const Portfolios = () => {
  const { language, t } = useLanguage();
  const versions = language === "fi"
    ? PORTFOLIO_VERSIONS.map((version) => ({ ...version, ...PORTFOLIOS_FI[version.id] }))
    : PORTFOLIO_VERSIONS;
  const dialogRef = useRef(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useScrollLock(lightboxIndex !== null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (lightboxIndex !== null && !dialog.open) dialog.showModal();
    if (lightboxIndex === null && dialog.open) dialog.close();
  }, [lightboxIndex]);

  return (
    <Section id="portfolios" index={0} label={t("Archive")} title={t("Previous portfolios")}>
      <div className="skills">
        {versions.map((version, i) => (
          <article className="portfolio-card" key={version.id}>
            <button
              type="button"
              className="portfolio-preview"
              aria-label={t("enlargePreview", version.title)}
              onClick={() => setLightboxIndex(i)}
            >
              <img src={version.image} alt={t("preview", version.title)} />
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
          </article>
        ))}
      </div>
      <dialog
        ref={dialogRef}
        className="car-lightbox"
        aria-label={lightboxIndex !== null ? t("screenshot", versions[lightboxIndex].title) : undefined}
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
              aria-label={t("Close enlarged screenshot")}
              onClick={() => dialogRef.current.close()}
            >
              <span aria-hidden="true">&times;</span>
            </button>
            <img
              src={versions[lightboxIndex].image}
              alt={t("screenshotCount", versions[lightboxIndex].title, lightboxIndex + 1, versions.length)}
            />
          </>
        )}
      </dialog>
      <div className="actions portfolios-back">
        <LinkButton href="/" label={t("← Back to current portfolio")} />
      </div>
    </Section>
  );
};

export default Portfolios;
