// Reusable link button.
const LinkButton = ({
  href,
  icon,
  label,
  primary = false,
  external = false,
}) => {
  return (
    <a
      className={`lg-btn${primary ? " lg-btn-primary" : ""}`}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
    >
      {icon && (
        <svg
          viewBox="0 0 24 24"
          width="16"
          height="16"
          fill={primary ? "none" : "currentColor"}
          stroke={primary ? "currentColor" : undefined}
          strokeWidth={primary ? 1.8 : undefined}
          strokeLinecap={primary ? "round" : undefined}
          strokeLinejoin={primary ? "round" : undefined}
          aria-hidden="true"
        >
          <path d={icon} />
        </svg>
      )}
      {label}{external ? " ↗" : ""}
    </a>
  )
}

export default LinkButton
