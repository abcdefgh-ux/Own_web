interface FrostCardOverlayProps {
  className?: string;
}

/**
 * Delicate crystalline frost tendrils and hairline crack strokes that draw
 * smoothly on card hover/focus without disrupting photography contrast.
 */
export function FrostCardOverlay({ className = '' }: FrostCardOverlayProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-10 overflow-hidden ${className}`}
    >
      {/* Subtle frost corner border sheen */}
      <div className="absolute inset-0 border border-white/0 transition-colors duration-300 group-hover:border-white/30" />

      {/* Diagonal frost shimmer sweep on hover */}
      <div className="absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/14 to-transparent opacity-0 transition-[transform,opacity] duration-700 ease-out group-hover:translate-x-[320%] group-hover:opacity-100" />

      {/* Animated SVG hairline ice cracks */}
      <svg
        viewBox="0 0 400 300"
        preserveAspectRatio="none"
        className="h-full w-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      >
        {/* Top-right dendrite crack */}
        <path
          d="M400,0 L368,26 L354,22 L338,48 M368,26 L382,48 M400,32 L374,38"
          stroke="rgba(255,255,255,0.62)"
          strokeWidth="1.05"
          fill="none"
          className="frost-crack-path"
        />
        {/* Bottom-left hairline fracture */}
        <path
          d="M0,300 L28,274 L46,280 L64,256 M28,274 L16,252"
          stroke="rgba(255,255,255,0.52)"
          strokeWidth="1"
          fill="none"
          className="frost-crack-path"
        />
      </svg>
    </div>
  );
}
