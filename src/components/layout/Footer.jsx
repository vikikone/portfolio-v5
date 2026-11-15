import "../../index.css"

const Footer = () => {
  return (
    <footer className="lg-footer">
      <div className="lg-container">
        <span>© {new Date().getFullYear()} by Viktoriia Beloborodova</span>
        <span className="lg-footer-links">
          <a href="#top">Back to top ↑</a>
        </span>
      </div>
    </footer>
  )
}

export default Footer