import { HIGHLIGHTS } from "@/data/highlights"
import { PROFILE } from "@/data/profile"
import LinkButton from "../ui/LinkButton"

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