import { useEffect, useState } from 'react';
import Section from '../layout/Section';
import { copyText } from '../../utils/copyText';
import { PROFILE } from '../../data/profile';
import { ICONS } from '../../data/icons';
import "../../index.css";

const Contact = () => {
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  return (
    <Section id="contact" index={4} title="Let's talk">
      <div className="lg-indent">
        <p className="lg-contact-blurb">{PROFILE.contact_blurb}</p>
        <div className="lg-contact-email">
          <span className="lg-contact-email-text">{PROFILE.email}</span>
          <button
            className={`lg-copy-button${status === "copied" ? " is-copied" : ""}`}
            aria-label={PROFILE.copy_hint[status]}
            onClick={async () => setStatus((await copyText(PROFILE.email)) ? "copied" : "failed")}
          >
            <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor">
              <path d={ICONS.copy} />
            </svg>
            <span className="lg-copy-tooltip" role="status">
              {PROFILE.copy_hint[status]}
            </span>
          </button>
        </div>
        <div className="lg-actions">
          <a className="lg-btn lg-btn-primary" href={`mailto:${PROFILE.email}`}>
            Open in email app ↗
          </a>
          <a className="lg-btn" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn ↗
          </a>
          <a className="lg-btn" href={PROFILE.github} target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
        </div>
      </div>
    </Section>
  )
}

export default Contact