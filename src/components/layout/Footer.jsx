import { scrollToTop } from "../../utils/scrollToTop"
import "../../index.css"

const Footer = () => {
  return (
    <footer className="lg-footer">
      <div className="lg-container">
        <span>© {new Date().getFullYear()} by Viktoriia Beloborodova</span>
        <div className="lg-footer-links">
          <span className="lg-footer-link" onClick={() => scrollToTop()}>Back to top ↑</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer