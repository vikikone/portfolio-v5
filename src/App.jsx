import '@/App.css';
import { LanguageContext, translate } from '@/localization';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import Home from '@/components/pages/Home';
import NotFound from '@/components/pages/NotFound';
import Portfolios from '@/components/pages/Portfolios';
import WaveField from '@/components/ui/WaveField';
import { DARK_PALETTES, LIGHT_PALETTES } from '@/data/palettes';
import { useBodyBackground } from '@/hooks/useBodyBackground';
import { useHashScroll } from '@/hooks/useHashScroll';
import { usePersistentState } from '@/hooks/usePersistentState';
import { getSystemTheme, prefersReducedMotion } from '@/utils/preferences';
import { Analytics } from '@vercel/analytics/react';
import { useEffect } from 'react';

const setGround = (hex) => document.documentElement.style.setProperty("--ground", hex);

function App() {
  const [savedLanguage, setLanguage] = usePersistentState("language", "en");
  const language = savedLanguage === "fi" ? "fi" : "en";
  const [theme, setTheme] = usePersistentState("theme", getSystemTheme);
  const [motion, setMotion] = usePersistentState("motion", () => !prefersReducedMotion());
  const palettes = theme === "dark" ? DARK_PALETTES : LIGHT_PALETTES;
  const pathname = window.location.pathname.replace(/\/+$/, "") || "/";
  const isPortfoliosPage = pathname === "/portfolios";
  const isNotFound = pathname !== "/" && !isPortfoliosPage;
  useEffect(() => {
    document.documentElement.lang = language;
    document.title = `Viktoriia Beloborodova · ${translate(language, "Software Engineer")}`;
  }, [language]);
  useBodyBackground(palettes[0].bg);
  useEffect(() => {
    setGround(palettes[0].bg);
  }, [palettes, motion]);
  useHashScroll(!isPortfoliosPage && !isNotFound);

  return (
    <LanguageContext value={{ language, setLanguage }}>
      <div className="lg" data-theme={theme}>
        <a className="skip-link" href="#main-content">{translate(language, "Skip to main content")}</a>
        {motion && <WaveField palettes={palettes} additive={theme === "dark"} onGround={setGround} />}
        {!isNotFound && <Header theme={theme} setTheme={setTheme} motion={motion} setMotion={setMotion} />}
        {isNotFound ? (
          <NotFound theme={theme} setTheme={setTheme} motion={motion} setMotion={setMotion} />
        ) : isPortfoliosPage ? (
          <Portfolios />
        ) : (
          <Home motion={motion} />
        )}
        {!isNotFound && <Footer />}
        <Analytics />
      </div>
    </LanguageContext>
  )
}

export default App
