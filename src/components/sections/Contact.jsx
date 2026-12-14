import { PROFILE_FI } from "@/data/content-fi";
import { ICONS } from '@/data/icons';
import { PROFILE } from '@/data/profile';
import "@/index.css";
import { useLanguage } from "@/localization";
import { copyText } from '@/utils/copyText';
import { useEffect, useState } from 'react';
import Section from '../layout/Section';
import LinkButton from '../ui/LinkButton';

const Contact = () => {
  const { language, t } = useLanguage();
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  return (
    <Section id="contact" index={4} title={t("Let's talk")}>
      <p className="contact-blurb">{language === "fi" ? PROFILE_FI.contactBlurb : PROFILE.contact_blurb}</p>
      <div className="contact-email">
        <span className="contact-email-text">{PROFILE.email}</span>
        <button
          className={`copy-button${status === "copied" ? " is-copied" : ""}`}
          aria-label={t(PROFILE.copy_hint[status])}
          onClick={async () => setStatus((await copyText(PROFILE.email)) ? "copied" : "failed")}
        >
          <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor">
            <path d={ICONS.copy} />
          </svg>
          <span className="copy-tooltip" role="status">
            {t(PROFILE.copy_hint[status])}
          </span>
        </button>
      </div>
      <div className="actions">
        <LinkButton
          href={`mailto:${PROFILE.email}`}
          icon={ICONS.email}
          label={t("Open in email app")}
          primary
        />
        <LinkButton href={PROFILE.linkedin} icon={ICONS.linkedin} label="LinkedIn" external />
        <LinkButton href={PROFILE.github} icon={ICONS.github} label="GitHub" external />
      </div>
    </Section>
  )
}

export default Contact
