import { scrollToTop } from "@/utils/scrollToTop"
import Icon from "@/components/ui/Icon"
import { ICONS } from "@/data/icons"
import "@/index.css"

const Footer = () => {
  const isVersionsPage = window.location.pathname.replace(/\/+$/, "") === "/versions";

  return (
    <footer className="lg-footer">
      <div className="lg-container">
        <span>© {new Date().getFullYear()} by Viktoriia Beloborodova</span>
        <div className="lg-footer-links">
          {isVersionsPage ? (
            <a className="lg-footer-link lg-footer-archive" href="/" aria-label="Back to current portfolio">
              <Icon d={ICONS.archive} />
              <span>Current portfolio</span>
            </a>
          ) : (
            <a className="lg-footer-link lg-footer-archive" href="/versions" aria-label="View previous portfolio versions">
              <Icon d={ICONS.archive} />
              <span>Previous portfolios</span>
            </a>
          )}
          <button className="lg-footer-link" type="button" onClick={() => scrollToTop()}>
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer