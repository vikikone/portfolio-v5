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
          <li key={`${date_title}-${name}`}>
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
        {BG_PANELS.map((p) => (
          <div key={p.label} className="background-block">
            <p className="eyebrow">{p.label}</p>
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
        {BG_PANELS.map(({ label }, index) => (
          <button
            key={label}
            type="button"
            className={index === activePanel ? "is-active" : undefined}
            aria-pressed={index === activePanel}
            onClick={() => setActivePanel(index)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="background-stage" aria-live="polite">
        {BG_PANELS.map((p, i) => (
          <BackgroundRows key={p.label} items={p.items} className={i === activePanel ? "is-shown" : undefined} />
        ))}
      </div>
    </div>
  )
}

export default BackgroundSummary