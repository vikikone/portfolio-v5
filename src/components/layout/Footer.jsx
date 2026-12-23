import Icon from "@/components/ui/Icon";
import { ICONS } from "@/data/icons";
import { scrollToTop, useScrollToTop } from '@/hooks/useScrollToTop';
import "@/index.css";
import { useLanguage } from "@/localization";
import { Link, useLocation } from 'react-router-dom';

const Footer = () => {
  const { t } = useLanguage();
  const { pathname } = useLocation();

  useScrollToTop();

  const isPortfoliosPage = pathname.replace(/\/+$/, "") === "/portfolios";

  return (
    <footer className="footer">
      <div className="container">
        <span>{t("© 2026 by Viktoriia Beloborodova")}</span>
        <div className="footer-links">
          {isPortfoliosPage ? (
            <Link
              className="footer-link footer-archive"
              to="/"
              aria-label={t("Back to current portfolio")}
            >
              <Icon d={ICONS.archive} />
              <span>{t("Current portfolio")}</span>
            </Link>
          ) : (
            <Link
              className="footer-link footer-archive"
              to="/portfolios"
              aria-label={t("View previous portfolios")}
            >
              <Icon d={ICONS.archive} />
              <span>{t("Previous portfolios")}</span>
            </Link>
          )}

          <button
            className="footer-link"
            type="button"
            onClick={() => scrollToTop()}
          >
            {t("Back to top ↑")}
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
