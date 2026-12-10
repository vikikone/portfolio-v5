import { useLanguage } from "@/localization";
import Icon from "@/components/ui/Icon"
import { ICONS } from "@/data/icons"
import "@/index.css"
import { scrollToTop } from "@/utils/scrollToTop"

const Footer = () => {
  const { t } = useLanguage();
  const isPortfoliosPage = window.location.pathname.replace(/\/+$/, "") === "/portfolios";

  return (
    <footer className="footer">
      <div className="container">
        <span>{t("© 2026 by Viktoriia Beloborodova")}</span>
        <div className="footer-links">
          {isPortfoliosPage ? (
            <a className="footer-link footer-archive" href="/" aria-label={t("Back to current portfolio")}>
              <Icon d={ICONS.archive} />
              <span>{t("Current portfolio")}</span>
            </a>
          ) : (
            <a className="footer-link footer-archive" href="/portfolios" aria-label={t("View previous portfolios")}>
              <Icon d={ICONS.archive} />
              <span>{t("Previous portfolios")}</span>
            </a>
          )}
          <button className="footer-link" type="button" onClick={() => scrollToTop()}>
            {t("Back to top ↑")}
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
