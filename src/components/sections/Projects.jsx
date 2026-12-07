import { ICONS } from "@/data/icons";
import { PROJECTS } from "@/data/projects";
import { PROFILE } from "@/data/profile";
import { pad } from "@/hooks/pad";
import { useActiveSection } from "@/hooks/useActiveSection";
import Section from "../layout/Section";
import CaseStudy from "../ui/CaseStudy";

const PROJECT_ANCHORS = PROJECTS.map((p) => `project-${p.id}`);

const Projects = () => {
  const active = useActiveSection(PROJECT_ANCHORS, 0.4) ?? PROJECT_ANCHORS[0];

  return (
    <Section
      id="projects"
      index={1}
      title={(
        <>
          Selected work
          <a
            className="section-title-link"
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={ICONS.github} fill="currentColor" />
            </svg>
          </a>
        </>
      )}
    >
      <div className="projects">
        <nav className="proj-index" aria-label="Projects">
          <p className="eyebrow">Index</p>
          <ol>
            {PROJECTS.map((p, i) => {
              const anchor = PROJECT_ANCHORS[i];
              return (
                <li key={p.id}>
                  <a
                    href={`#${anchor}`}
                    className={active === anchor ? "is-active" : undefined}
                    aria-current={active === anchor ? "location" : undefined}
                  >
                    <span className="proj-num">P.{pad(i)}</span>
                    <span className="proj-title">{p.title}</span>
                    <span className="proj-cat">{p.category}</span>
                  </a>
                </li>
              );
            })}
          </ol>
        </nav>
        <div>
          {PROJECTS.map((p, i) => (
            <CaseStudy key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </Section>
  )
}

export default Projects