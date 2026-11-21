import { useState } from 'react';
import Icon from '../ui/Icon';
import { NAV_LINKS } from '@/data/navigation';
import { ICONS } from '@/data/icons';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useScrolled } from '@/hooks/useScrolled';
import { pad } from '@/hooks/pad';
import Logo from '../ui/Logo';

const SECTION_IDS = NAV_LINKS.map(({ id }) => id);
const EMPTY_SECTION_IDS = [];

const Header = ({ theme, setTheme, motion, setMotion }) => {
  const isScrolled = useScrolled();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isPortfoliosPage = window.location.pathname.replace(/\/+$/, "") === "/portfolios";
  const activeSection = useActiveSection(isPortfoliosPage ? EMPTY_SECTION_IDS : SECTION_IDS);
  const logoMotion = isPortfoliosPage ? false : motion;

  return (
    <header className={`lg-nav${isScrolled ? " is-scrolled" : ""}`}>
      <div className="lg-container lg-nav-inner">
        <Logo motion={logoMotion} />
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
              href={isPortfoliosPage ? `/#${id}` : `#${id}`}
              className={activeSection === id ? "is-active" : undefined}
              aria-current={
                activeSection === id ? "location" : undefined
              }
              onClick={() => setIsMenuOpen(false)}
            >
              <span className="lg-links-num">{pad(index)}</span>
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