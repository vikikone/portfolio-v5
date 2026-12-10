import { SKILL_DEFINITIONS_FI } from "@/data/content-fi";
import { useLanguage } from "@/localization";
import { SKILLS, SKILL_DEFINITIONS } from "@/data/skills"
import Section from "../layout/Section"
import Tooltip from "../ui/Tooltip"

const Skills = () => {
  const { language, t } = useLanguage();
  const definitions = language === "fi" ? SKILL_DEFINITIONS_FI : SKILL_DEFINITIONS;

  return (
    <Section id="skills" index={2} title={t("Tools I work with")}>
      <dl className="skills">
        {SKILLS.map((g) => (
          <div key={t(g.category === "Languages" ? "Programming languages" : g.category)}>
            <dt>{t(g.category === "Languages" ? "Programming languages" : g.category)}</dt>
            <dd>
              {g.items.map((skill, index) => (
                <span key={`${skill}-${index}`}>
                  {index > 0 && ", "}
                  <Tooltip content={definitions[skill]}>{t(skill)}</Tooltip>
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
