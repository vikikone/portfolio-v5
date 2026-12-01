import { useId } from "react"

const Tooltip = ({ children, content, link }) => {
  const tooltipId = useId()

  return (
    <span className="tooltip-trigger" tabIndex={0} aria-describedby={tooltipId}>
      {children}
      <span className="copy-tooltip" id={tooltipId} role={link ? "group" : "tooltip"}>
        {content}
        {link && (
          <a className="tooltip-link" href={link} target="_blank" rel="noopener noreferrer">
            {link}
          </a>
        )}
      </span>
    </span>
  )
}

export default Tooltip
