import { HIGHLIGHTS } from "@/data/highlights"
import { ICONS } from "@/data/icons"
import { PROFILE } from "@/data/profile"
import LinkButton from "../ui/LinkButton"

const profiles = [
  { label: "LinkedIn", href: PROFILE.linkedin, icon: ICONS.linkedin },
  { label: "GitHub", href: PROFILE.github, icon: ICONS.github },
];

const Hero = () => {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div>
          <p className="eyebrow">{PROFILE.role} · {PROFILE.location}</p>
          <h1 className="hero-title">Viktoriia Beloborodova</h1>
          <p className="hero-lede">I build full-stack software and integrate enterprise systems supporting business operations.</p>
          <div className="actions">
            <LinkButton href="#projects" label="Selected work" primary />
            <LinkButton href="#contact" label="Contact me" />
          </div>
          <nav className="hero-socials" aria-labelledby="hero-socials-label">
            <span id="hero-socials-label">Find me online</span>
            {profiles.map(({ label, href, icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                  <path d={icon} fill="currentColor" />
                </svg>
              </a>
            ))}
          </nav>
        </div>
        <dl className="ledger">
          {HIGHLIGHTS.map((h) => (
            <div key={h.label}>
              <dt>{h.label}</dt>
              <dd>{h.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export default Hero
