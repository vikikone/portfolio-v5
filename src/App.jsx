import { useEffect } from 'react';
import WaveField from '@/components/ui/WaveField';
import Header from '@/components/layout/Header';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import Projects from '@/components/sections/Projects';
import Contact from '@/components/sections/Contact';
import Portfolios from '@/components/sections/Portfolios';
import Footer from '@/components/layout/Footer';
import { DARK_PALETTES, LIGHT_PALETTES } from '@/data/palettes';
import { usePersistentState } from '@/hooks/usePersistentState';
import { useBodyBackground } from '@/hooks/useBodyBackground';
import { useHashScroll } from '@/hooks/useHashScroll';
import { getSystemTheme, prefersReducedMotion } from '@/utils/preferences';
import '@/App.css';

const setGround = (hex) => document.documentElement.style.setProperty("--lg-ground", hex);

function App() {
  const [theme, setTheme] = usePersistentState("lg-theme", getSystemTheme);
  const [motion, setMotion] = usePersistentState("lg-motion", () => !prefersReducedMotion());
  const palettes = theme === "dark" ? DARK_PALETTES : LIGHT_PALETTES;
  const isPortfoliosPage = window.location.pathname.replace(/\/+$/, "") === "/portfolios";
  useBodyBackground(palettes[0].bg);
  useEffect(() => {
    setGround(palettes[0].bg);
  }, [palettes, motion]);
  useHashScroll(!isPortfoliosPage);

  return (
    <div className="lg" data-theme={theme}>
      {motion && <WaveField palettes={palettes} additive={theme === "dark"} onGround={setGround} />}
      <Header theme={theme} setTheme={setTheme} motion={motion} setMotion={setMotion} />
      {isPortfoliosPage ? (
        <main>
          <Portfolios />
        </main>
      ) : (
        <main>
          <Hero />
          <About motion={motion} />
          <Projects />
          <Skills />
          <Contact />
        </main>
      )}
      <Footer />
    </div>
  )
}

export default App
