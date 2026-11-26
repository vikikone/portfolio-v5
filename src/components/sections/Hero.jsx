import { HIGHLIGHTS } from "@/data/highlights"
import { PROFILE } from "@/data/profile"
import LinkButton from "../ui/LinkButton"

const Hero = () => {
  return (
    <section className="lg-hero" id="top">
      <div className="lg-container lg-hero-grid">
        <div>
          <p className="lg-eyebrow">{PROFILE.role} · {PROFILE.location}</p>
          <h1 className="lg-hero-title">Viktoriia Beloborodova</h1>
          <p className="lg-hero-lede">I build full-stack software and integrate enterprise systems supporting business operations.</p>
          <div className="lg-actions">
            <LinkButton href="#projects" label="Selected work" primary />
            <LinkButton href="#contact" label="Contact me" />
          </div>
        </div>
        <dl className="lg-ledger">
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