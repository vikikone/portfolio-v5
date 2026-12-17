import { HIGHLIGHTS_FI, PROFILE_FI } from "@/data/content-fi";
import { useLanguage } from "@/localization";
import { HIGHLIGHTS } from "@/data/highlights"
import { ICONS } from "@/data/icons"
import { PROFILE } from "@/data/profile"
import LinkButton from "../ui/LinkButton"

const profiles = [
  { label: "LinkedIn", href: PROFILE.linkedin, icon: ICONS.linkedin },
  { label: "GitHub", href: PROFILE.github, icon: ICONS.github },
];

const Hero = () => {
  const { language, t } = useLanguage();
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div>
          <p className="eyebrow">{t(PROFILE.role)} · {t(PROFILE.location)}</p>
          <h1 className="hero-title">Viktoriia Beloborodova</h1>
          <p className="hero-lede">{language === "fi" ? PROFILE_FI.tagline : PROFILE.tagline}</p>
          <div className="hero-actions-row">
            <div className="actions">
              <LinkButton href="#projects" label={t("Selected work")} primary />
              <LinkButton href="#contact" label={t("Contact me")} />
            </div>
            <nav className="hero-socials" aria-label={t("Find me online")}>
              {profiles.map(({ label, href, icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
                  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                    <path d={icon} fill="currentColor" />
                  </svg>
                </a>
              ))}
            </nav>
          </div>
        </div>
        <dl className="ledger">
          {(language === "fi" ? HIGHLIGHTS_FI : HIGHLIGHTS).map((h) => (
            <div key={t(h.label)}>
              <dt>{t(h.label)}</dt>
              <dd>{h.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export default Hero
