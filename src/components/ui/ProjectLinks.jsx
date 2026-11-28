const ProjectLinks = ({ project }) => {
  return (
    <div className="portfolio-links">
      {project.live && (
        <a href={project.live} target="_blank" rel="noopener noreferrer" className="portfolio-link-primary">
          Live ↗
        </a>
      )}
      {project.github && (
        <a href={project.github} target="_blank" rel="noopener noreferrer">
          Source ↗
        </a>
      )}
    </div>
  )
}

export default ProjectLinks