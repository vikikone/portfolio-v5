import { SKILLS } from "../../data/skills"
import Section from "../layout/Section"

const Skills = () => {
  return (
    <Section id="skills" index={3} title="Tools I work with">
      <dl className="lg-skills lg-indent">
        {SKILLS.map((g) => (
          <div key={g.category}>
            <dt>{g.category}</dt>
            <dd>{g.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

export default Skills