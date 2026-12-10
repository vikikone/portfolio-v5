import { useLanguage } from "@/localization";
import { NAV_LINKS } from '@/data/navigation';
import { pad } from '@/hooks/pad';
import { useReveal } from '@/hooks/useReveal';

const Section = ({ id, index, title, className = "", label, children }) => {
  const { t } = useLanguage();
  const ref = useReveal();
  const eyebrow = label ?? NAV_LINKS.find((l) => l.id === id)?.label ?? "";
  return (
    <section id={id} ref={ref} className={`section reveal ${className}`}>
      <div className="container">
        <div className="section-head">
          <span className="section-num">{pad(index)}</span>
          <div>
            <p className="eyebrow">{t(eyebrow)}</p>
            <h2>{title}</h2>
          </div>
        </div>
        {children}
      </div>
    </section>
  )
}

export default Section
