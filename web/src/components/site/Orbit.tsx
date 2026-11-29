import React from "react";

interface OrbitProps {
  className?: string;
  /** Centre label (the human). */
  center?: string;
}

/**
 * Signature motif (Option B): "YOU" stays anchored at the center while your
 * active capability ring steps outward across orbits (inner -> middle -> outer)
 * as AI agent nodes orbit around you. Motion stops under prefers-reduced-motion.
 */
export const Orbit: React.FC<OrbitProps> = ({ className = "", center = "YOU" }) => {
  const rings = [
    { r: 78, speed: "28s", dot: 0, size: 7, rev: false },
    { r: 124, speed: "46s", dot: 140, size: 9, rev: true },
    { r: 170, speed: "70s", dot: 250, size: 7, rev: false },
  ];
  return (
    <svg
      viewBox="0 0 400 400"
      className={className}
      role="img"
      aria-label="Orbit-shift diagram: you at the centre as your capability ring steps outward across orbits while AI agents orbit around you"
    >
      {/* Static reference tracks */}
      <g fill="none" stroke="currentColor" strokeWidth="2">
        {rings.map((ring) => (
          <circle key={ring.r} cx="200" cy="200" r={ring.r} strokeDasharray="3 7" opacity="0.4" />
        ))}
      </g>

      {/* Subtle radial jump guide (inner -> outer orbit) */}
      <line
        x1="255"
        y1="145"
        x2="320"
        y2="80"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeDasharray="3 4"
        opacity="0.35"
      />
      <path
        d="M311 81 L321 79 L319 89"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.45"
      />

      {/* Outward pulse wave when jumping to the next orbit */}
      <circle
        cx="200"
        cy="200"
        r="170"
        fill="none"
        stroke="hsl(var(--accent))"
        strokeWidth="5"
        vectorEffect="non-scaling-stroke"
        className="orbit-shift-pulse"
      />

      {/* Active reach/capability ring stepping outward across the three tracks */}
      <circle
        cx="200"
        cy="200"
        r="170"
        fill="none"
        stroke="hsl(var(--accent))"
        strokeWidth="4"
        vectorEffect="non-scaling-stroke"
        className="orbit-shift-ring"
      />

      {/* Orbiting AI agent nodes */}
      {rings.map((ring, i) => {
        const a = (ring.dot * Math.PI) / 180;
        return (
          <g
            key={i}
            className={ring.rev ? "orbit-spin-rev" : "orbit-spin"}
            style={{ ["--orbit-speed" as string]: ring.speed }}
          >
            <circle
              cx={200 + ring.r * Math.cos(a)}
              cy={200 + ring.r * Math.sin(a)}
              r={ring.size}
              fill={i === 1 ? "hsl(var(--accent))" : "currentColor"}
              stroke="currentColor"
              strokeWidth="2"
            />
          </g>
        );
      })}

      {/* Anchored human core */}
      <circle cx="200" cy="200" r="44" fill="hsl(var(--accent))" stroke="currentColor" strokeWidth="3" />
      <text
        x="200"
        y="207"
        textAnchor="middle"
        className="font-heading"
        fontSize="22"
        fontWeight="800"
        fill="hsl(var(--accent-foreground))"
      >
        {center}
      </text>
    </svg>
  );
};
