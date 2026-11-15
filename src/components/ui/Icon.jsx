// This component is used to render SVG icons. It takes a single prop `d`, which is the path data for the SVG. 
// The component returns an SVG element with the specified path, and it uses the current color for the stroke.

const Icon = ({ d }) => {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default Icon