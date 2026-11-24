import "@/app.css";
import "@/styles/logo.css";
import { useEffect, useState } from "react";

export default function Logo({ motion = true }) {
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
      aria-label="Back to home"
      className={`logo ${!motion ? "logo--static" : scrolled ? "logo--active" : ""}`}
    >
      <span className="logo-slash" />

      <span className="logo-reveal">
        <span className="lg-header logo-name">
          Viktoriia Beloborodova
        </span>
      </span>
    </a>
  );
}
