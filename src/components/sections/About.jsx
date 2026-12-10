import { ABOUT_FI } from "@/data/content-fi";
import { useLanguage } from "@/localization";
import { ABOUT } from '@/data/about';
import { ICONS } from '@/data/icons';
import { PROFILE } from '@/data/profile';
import Section from '../layout/Section';
import BackgroundSummary from '../ui/BackgroundSummary';

const About = ({ motion }) => {
  const { language, t } = useLanguage();
  return (
    <Section
      id="about"
      index={0}
      title={(
        <>
          {t("Background")}
          <a
            className="section-title-link"
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("LinkedIn profile")}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={ICONS.linkedin} fill="currentColor" />
            </svg>
          </a>
        </>
      )}
    >
      <div className="about">
        <div className="prose">
          {(language === "fi" ? ABOUT_FI : ABOUT).map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
        <BackgroundSummary animate={motion} />
      </div>
    </Section>
  )
}

export default About
