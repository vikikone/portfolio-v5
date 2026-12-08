import { ICONS } from '@/data/icons';
import { NAV_LINKS } from '@/data/navigation';
import { pad } from '@/hooks/pad';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useScrolled } from '@/hooks/useScrolled';
import { useEffect, useRef, useState } from 'react';
import Icon from '../ui/Icon';
import Logo from '../ui/Logo';

const SECTION_IDS = NAV_LINKS.map(({ id }) => id);
const EMPTY_SECTION_IDS = [];

export const DisplayControls = ({ theme, setTheme, motion, setMotion }) => (
  <div className="display-controls">
    <button
      className="tool"
      onClick={() => setMotion((prev) => !prev)}
      aria-label={motion ? "Turn off animations" : "Turn on animations"}
      aria-pressed={motion}
      title={motion ? "Turn off animations" : "Turn on animations"}
    >
      <Icon d={motion ? ICONS.pause : ICONS.play} />
    </button>

    <button
      className="tool"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      title={theme === "dark" ? "Light theme" : "Dark theme"}
    >
      <Icon d={theme === "dark" ? ICONS.sun : ICONS.moon} />
    </button>
  </div>
);

export const DisplayTab = ({ theme, setTheme, motion, setMotion }) => (
  <div className="display-tab" role="group" aria-label="Display controls">
    <span className="display-tab-hint" aria-hidden="true">
      <Icon d={ICONS.chevronLeft} className="display-tab-hint" aria-hidden="true" />
    </span>
    <DisplayControls theme={theme} setTheme={setTheme} motion={motion} setMotion={setMotion} />
  </div>
);

const Header = ({ theme, setTheme, motion, setMotion }) => {
  const isScrolled = useScrolled();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const isPortfoliosPage = window.location.pathname.replace(/\/+$/, "") === "/portfolios";
  const activeSection = useActiveSection(isPortfoliosPage ? EMPTY_SECTION_IDS : SECTION_IDS);
  const logoMotion = isPortfoliosPage ? false : motion;

  useEffect(() => {
    if (!isMenuOpen) return;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [isMenuOpen]);

  return (
    <>
      <header className={`nav${isScrolled ? " is-scrolled" : ""}`}>
        <div className="container nav-inner">
          <Logo motion={logoMotion} theme={theme} />
          <button
            ref={menuButtonRef}
            type="button"
            className="menu"
            aria-expanded={isMenuOpen}
            aria-controls="links"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            {isMenuOpen ? "Close" : "Menu"}
          </button>
          <div className="display-tools" role="group" aria-label="Display controls">
            <DisplayControls theme={theme} setTheme={setTheme} motion={motion} setMotion={setMotion} />
          </div>
          <nav id="links" className={`links${isMenuOpen ? " is-open" : ""}`} aria-label="Primary">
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
                <span className="links-num">{pad(index)}</span>
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <DisplayTab theme={theme} setTheme={setTheme} motion={motion} setMotion={setMotion} />
    </>
  )
}

export default Header