import { useState } from 'react';
import { NAV_LINKS } from '../../data/navigation';
import { ICONS } from '../../data/icons';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useScrolled } from '../../hooks/useScrolled';

const SECTION_IDS = NAV_LINKS.map(({ id }) => id);

function Icon({ d }) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const Header = ({ theme, setTheme, motion, setMotion }) => {
  const activeSection = useActiveSection(SECTION_IDS);
  const isScrolled = useScrolled();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className={`lg-nav${isScrolled ? " is-scrolled" : ""}`}>
      <div className="lg-container lg-nav-inner">
        <a href="#top" className="lg-wordmark">
          Viktoriia Beloborodova
        </a>
        <button
          className="lg-menu"
          aria-expanded={isMenuOpen}
          aria-controls="lg-links"
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          {isMenuOpen ? "Close" : "Menu"}
        </button>
        <nav id="lg-links" className={`lg-links${isMenuOpen ? " is-open" : ""}`} aria-label="Primary">
          {NAV_LINKS.map(({ id, label }, index) => (
            <a
              key={id}
              href={`#${id}`}
              className={activeSection === id ? "is-active" : undefined}
              aria-current={
                activeSection === id ? "location" : undefined
              }
              onClick={() => setIsMenuOpen(false)}
            >
              <span className="lg-links-num">
                {String(index).padStart(2, "0")}
              </span>
              {label}
            </a>
          ))}
        </nav>

        <div className="lg-tools">
          <button
            className="lg-tool"
            onClick={() => setMotion((prev) => !prev)}
            aria-label={motion ? "Turn off animations" : "Turn on animations"}
            aria-pressed={motion}
            title={motion ? "Turn off animations" : "Turn on animations"}
          >
            <Icon d={motion ? ICONS.pause : ICONS.play} />
          </button>

          <button
            className="lg-tool"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            title={theme === "dark" ? "Light theme" : "Dark theme"}
          >
            <Icon d={theme === "dark" ? ICONS.sun : ICONS.moon} />
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header