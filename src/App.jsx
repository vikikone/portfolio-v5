import '@/App.css';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import { DisplayTab } from '@/components/layout/Header';
import About from '@/components/sections/About';
import Contact from '@/components/sections/Contact';
import Hero from '@/components/sections/Hero';
import Portfolios from '@/components/sections/Portfolios';
import Projects from '@/components/sections/Projects';
import Skills from '@/components/sections/Skills';
import WaveField from '@/components/ui/WaveField';
import { DARK_PALETTES, LIGHT_PALETTES } from '@/data/palettes';
import { useBodyBackground } from '@/hooks/useBodyBackground';
import { useHashScroll } from '@/hooks/useHashScroll';
import { usePersistentState } from '@/hooks/usePersistentState';
import { getSystemTheme, prefersReducedMotion } from '@/utils/preferences';
import { useEffect } from 'react';

const setGround = (hex) => document.documentElement.style.setProperty("--ground", hex);

function App() {
  const [theme, setTheme] = usePersistentState("theme", getSystemTheme);
  const [motion, setMotion] = usePersistentState("motion", () => !prefersReducedMotion());
  const palettes = theme === "dark" ? DARK_PALETTES : LIGHT_PALETTES;
  const pathname = window.location.pathname.replace(/\/+$/, "") || "/";
  const isPortfoliosPage = pathname === "/portfolios";
  const isNotFound = pathname !== "/" && !isPortfoliosPage;
  useBodyBackground(palettes[0].bg);
  useEffect(() => {
    setGround(palettes[0].bg);
  }, [palettes, motion]);
  useHashScroll(!isPortfoliosPage && !isNotFound);

  return (
    <div className="lg" data-theme={theme}>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      {motion && <WaveField palettes={palettes} additive={theme === "dark"} onGround={setGround} />}
      {!isNotFound && <Header theme={theme} setTheme={setTheme} motion={motion} setMotion={setMotion} />}
      {isNotFound && <DisplayTab theme={theme} setTheme={setTheme} motion={motion} setMotion={setMotion} />}
      {isNotFound ? (
        <main id="main-content" className="not-found" tabIndex="-1">
          <div className="not-found-content">
            <p className="eyebrow">Page not found</p>
            <p className="not-found-code" aria-hidden="true">404</p>
            <h1>This page is off the map.</h1>
            <p className="not-found-copy">
              The link may be outdated, or the page may have moved. Let’s get you back on track.
            </p>
            <div className="actions">
              <a className="btn btn-primary" href="/">Back to home</a>
              <a className="btn" href="/portfolios">Browse portfolio archive</a>
            </div>
          </div>
        </main>
      ) : isPortfoliosPage ? (
        <main id="main-content" tabIndex="-1">
          <Portfolios />
        </main>
      ) : (
        <main id="main-content" tabIndex="-1">
          <Hero />
          <About motion={motion} />
          <Projects />
          <Skills />
          <Contact />
        </main>
      )}
      {!isNotFound && <Footer />}
    </div>
  )
}

export default App
