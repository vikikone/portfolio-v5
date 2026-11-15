import { NAV_LINKS } from '../../data/navigation';
import { pad } from '../../hooks/pad';
import { useReveal } from '../../hooks/useReveal';

const Section = ({ id, index, title, className = "", children }) => {
  const ref = useReveal();
  const label = NAV_LINKS.find((l) => l.id === id).label;
  return (
    <section id={id} ref={ref} className={`lg-section lg-reveal ${className}`}>
      <div className="lg-container">
        <div className="lg-section-head">
          <span className="lg-section-num">{pad(index)}</span>
          <div>
            <p className="lg-eyebrow">{label}</p>
            <h2>{title}</h2>
          </div>
        </div>
        {children}
      </div>
    </section>
  )
}

export default Section