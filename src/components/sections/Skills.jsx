import { SKILLS, SKILL_DEFINITIONS } from "@/data/skills"
import Section from "../layout/Section"
import Tooltip from "../ui/Tooltip"

const Skills = () => {
  return (
    <Section id="skills" index={3} title="Tools I work with">
      <dl className="skills">
        {SKILLS.map((g) => (
          <div key={g.category}>
            <dt>{g.category}</dt>
            <dd>
              {g.items.map((skill, index) => (
                <span key={`${skill}-${index}`}>
                  {index > 0 && ", "}
                  <Tooltip content={SKILL_DEFINITIONS[skill]}>{skill}</Tooltip>
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

export default Skills