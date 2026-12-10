import { useLanguage } from "@/localization";

const ProjectLinks = ({ project }) => {
  const { t } = useLanguage();
  return (
    <div className="portfolio-links">
      {project.live && (
        <a href={project.live} target="_blank" rel="noopener noreferrer" className="portfolio-link-primary">
          {t("Live ↗")}
        </a>
      )}
      {project.github && (
        <a href={project.github} target="_blank" rel="noopener noreferrer">
          {t("Source ↗")}
        </a>
      )}
    </div>
  )
}

export default ProjectLinks
