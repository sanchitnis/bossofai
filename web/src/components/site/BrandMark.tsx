import React from "react";

interface OrbitCrownMarkProps {
  className?: string;
  animateNodes?: boolean;
}

/**
 * Canonical Boss of AI mark: human crown/keystone anchored inside an AI orbit.
 * Uses currentColor and hsl(var(--accent)) so it adapts cleanly to light and dark themes.
 */
export const OrbitCrownMark: React.FC<OrbitCrownMarkProps> = ({
  className = "h-9 w-9 shrink-0",
  animateNodes = false,
}) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" aria-hidden>
    <ellipse
      cx="50"
      cy="50"
      rx="42"
      ry="17"
      transform="rotate(-28 50 50)"
      stroke="currentColor"
      strokeWidth="5"
    />
    <path
      d="M39 28 H61 L58 48 L76 37 L68 62 H32 L24 37 L42 48 Z"
      fill="hsl(var(--accent))"
      stroke="currentColor"
      strokeWidth="5"
      strokeLinejoin="round"
    />
    <rect
      x="32"
      y="62"
      width="36"
      height="9"
      fill="hsl(var(--accent))"
      stroke="currentColor"
      strokeWidth="5"
      strokeLinejoin="round"
    />
    <circle
      cx="87.9"
      cy="34.8"
      r="6.5"
      fill="hsl(var(--accent))"
      stroke="currentColor"
      strokeWidth="4.5"
      className={animateNodes ? "transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" : undefined}
    />
    <circle
      cx="12.1"
      cy="65.2"
      r="6.5"
      fill="hsl(var(--accent))"
      stroke="currentColor"
      strokeWidth="4.5"
      className={animateNodes ? "transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:translate-y-0.5" : undefined}
    />
  </svg>
);
