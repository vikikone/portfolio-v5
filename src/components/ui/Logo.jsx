import { useLanguage } from "@/localization";
import "@/styles/logo.css";
import { useEffect, useState } from "react";

export default function Logo({ motion = true, theme = "dark" }) {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!motion) return;

    const handleScroll = () => {
      setScrolled(window.scrollY > 200);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [motion]);

  return (
    <a 
      href="/" 
      aria-label={t("Back to home")}
      className={`logo ${!motion ? "logo--static" : scrolled ? "logo--active" : ""}`}
    >
      <img
        className="logo-mark"
        src={`${import.meta.env.BASE_URL}${theme === "light" ? "logo-light.svg" : "logo-on-dark.svg"}`}
        alt=""
        aria-hidden="true"
      />

      <span className="logo-reveal">
        <span className="header logo-name">
          Viktoriia Beloborodova
        </span>
      </span>
    </a>
  );
}
