import { useLanguage } from "@/localization";
import { DisplayTab } from '@/components/layout/Header';

const NotFound = ({ theme, setTheme, motion, setMotion }) => {
  const { t } = useLanguage();
  return (
    <>
      <DisplayTab theme={theme} setTheme={setTheme} motion={motion} setMotion={setMotion} />
      <main id="main-content" className="not-found" tabIndex="-1">
        <div className="not-found-content">
          <p className="eyebrow">{t("Page not found")}</p>
          <p className="not-found-code" aria-hidden="true">404</p>
          <h1>{t("This page is off the map.")}</h1>
          <p className="not-found-copy">
            {t("The link may be outdated, or the page may have moved. Let’s get you back on track.")}
          </p>
          <div className="actions">
            <a className="btn btn-primary" href="/">{t("Back to home")}</a>
            <a className="btn" href="/portfolios">{t("Browse portfolio archive")}</a>
          </div>
        </div>
      </main>
    </>
  );
};

export default NotFound;
