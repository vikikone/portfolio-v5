import { ABOUT } from '@/data/about';
import { PROFILE } from '@/data/profile';
import Section from '../layout/Section';
import BackgroundSummary from '../ui/BackgroundSummary';

const About = ({ motion }) => {
  return (
    <Section id="about" index={0} title="Background">
      <div className="about">
        <div className="prose">
          {ABOUT.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <a
            className="about-link"
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            More about me on LinkedIn ↗
          </a>
        </div>
        <BackgroundSummary animate={motion} />
      </div>
    </Section>
  )
}

export default About