export default function MJRLogo({ className = "", size = 48 }) {
  return (
    <svg
      width={size * 2}
      height={size}
      viewBox="0 0 120 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Sun semicircle */}
      <path
        d="M18 48 A42 42 0 0 1 102 48"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
      />

      {/* Outer mountain silhouette */}
      <polyline
        points="4,52 30,22 60,40 90,22 116,52"
        stroke="currentColor"
        strokeWidth="2.5"
        fill="none"
        strokeLinejoin="miter"
      />

      {/* Inner mountain double-line */}
      <polyline
        points="12,52 30,28 60,46 90,28 108,52"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        strokeLinejoin="miter"
      />

      {/* Center peak inner chevron */}
      <polyline
        points="44,52 60,36 76,52"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        strokeLinejoin="miter"
      />

      {/* Ground line */}
      <line x1="2" y1="52" x2="118" y2="52" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
