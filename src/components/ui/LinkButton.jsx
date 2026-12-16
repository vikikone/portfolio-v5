// Reusable link button.
const LinkButton = ({
  href,
  icon,
  label,
  primary = false,
  external = false,
  filled = !primary,
}) => {
  return (
    <a
      className={`btn${primary ? " btn-primary" : ""}`}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
    >
      {icon && (
        <svg
          viewBox="0 0 24 24"
          width="16"
          height="16"
          fill={filled ? "currentColor" : "none"}
          stroke={filled ? "none" : "currentColor"}
          strokeWidth={filled ? undefined : 1.8}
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
