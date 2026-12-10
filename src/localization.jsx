import { createContext, useContext } from "react";
import { interfaceFi } from "@/data/interface-fi";

export const LanguageContext = createContext({
  language: "en",
  setLanguage: () => {},
});

const englishLabels = {
  "Programming languages": "Languages",
  screenshots: (title) => `${title} screenshots`,
  screenshot: (title) => `${title} screenshot`,
  screenshotCount: (title, i, count) => `${title} screenshot ${i} of ${count}`,
  enlargeScreenshot: (title, i, count) => `Enlarge ${title} screenshot ${i} of ${count}`,
  showScreenshot: (i) => `Show screenshot ${i}`,
  preview: (title) => `Preview of ${title}`,
  enlargePreview: (title) => `Enlarge preview of ${title}`,
};

export function translate(language, label, ...args) {
  const translated = (language === "fi" ? interfaceFi[label] : undefined)
    ?? englishLabels[label] ?? label;
  return typeof translated === "function" ? translated(...args) : translated;
}

export function useLanguage() {
  const { language, setLanguage } = useContext(LanguageContext);
  return { language, setLanguage, t: (label, ...args) => translate(language, label, ...args) };
}
