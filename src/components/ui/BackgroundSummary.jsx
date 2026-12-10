import { EDUCATION_FI, EXPERIENCE_FI } from "@/data/content-fi";
import { useLanguage } from "@/localization";
import { EDUCATION } from "@/data/education";
import { EXPERIENCE } from "@/data/experience";
import { useEffect, useState } from "react";
import Tooltip from "./Tooltip";

const BG_PANELS = [
  { label: "Education", items: EDUCATION },
  { label: "Experience", items: EXPERIENCE },
];

function BackgroundRows({ items, className = "" }) {
  return (
    <ul className={`rows ${className}`}>
      {items.map((item) => {
        const { date_title, name, place_name, place_description, location, link } = item;

        return (
          <li key={place_name}>
            <span className="background-date">{date_title}</span>
            <div>
              {name}
              <p className="eyebrow">
                <Tooltip content={place_description} link={link}>
                  {place_name}
                </Tooltip>
                {" · "}{location}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

const BackgroundSummary = ({ animate }) => {
  const { language, t } = useLanguage();
  const panels = language === "fi"
    ? [
        { label: "Education", items: EDUCATION.map((item) => ({ ...item, ...EDUCATION_FI[item.place_name] })) },
        { label: "Experience", items: EXPERIENCE.map((item) => ({ ...item, ...EXPERIENCE_FI[item.place_name] })) },
      ]
    : BG_PANELS;
  const [activePanel, setActivePanel] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!animate || isPaused) return;

    const timer = setTimeout(() => {
      setActivePanel((prev) => (prev + 1) % BG_PANELS.length);
    }, 6000);

    return () => clearTimeout(timer);
  }, [animate, isPaused, activePanel]);

  if (!animate) {
    return (
      <div className="courses">
        {panels.map((p) => (
          <div key={p.label} className="background-block">
            <p className="eyebrow">{t(p.label)}</p>
            <BackgroundRows items={p.items} />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      className="courses"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setIsPaused(false);
      }}
    >
      <div className="background-tabs">
        {panels.map(({ label }, index) => (
          <button
            key={t(label)}
            type="button"
            className={index === activePanel ? "is-active" : undefined}
            aria-pressed={index === activePanel}
            onClick={() => setActivePanel(index)}
          >
            {t(label)}
          </button>
        ))}
      </div>
      <div className="background-stage" aria-live="polite">
        {panels.map((p, i) => (
          <BackgroundRows key={p.label} items={p.items} className={i === activePanel ? "is-shown" : undefined} />
        ))}
      </div>
    </div>
  )
}

export default BackgroundSummary
