import { useId } from "react"

const Tooltip = ({ children, content }) => {
  const tooltipId = useId()

  return (
    <span className="tooltip-trigger" tabIndex={0} aria-describedby={tooltipId}>
      {children}
      <span className="copy-tooltip" id={tooltipId} role="tooltip">
        {content}
      </span>
    </span>
  )
}

export default Tooltip
