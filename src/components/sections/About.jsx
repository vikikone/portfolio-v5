import { ABOUT } from '@/data/about';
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
        </div>
        <BackgroundSummary animate={motion} />
      </div>
    </Section>
  )
}

export default About