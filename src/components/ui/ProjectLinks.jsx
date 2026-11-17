const ProjectLinks = ({ project }) => {
  return (
    <div className="lg-case-links">
      {project.live && (
        <a href={project.live} target="_blank" rel="noopener noreferrer">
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