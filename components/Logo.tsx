import { useId } from "react";

interface LogoProps {
  size?: number;
  className?: string;
}

export default function Logo({ size = 34, className = "" }: LogoProps) {
  const uid = useId().replace(/:/g, "");
  const gradId = `ramzan-logo-grad-${uid}`;
  const borderGradId = `ramzan-logo-border-${uid}`;
  const glowId = `ramzan-logo-glow-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="iamramzan.com logo"
      role="img"
    >
      <defs>
        <linearGradient
          id={gradId}
          x1="8"
          y1="8"
          x2="33"
          y2="33"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="55%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#8b5cf6" />
        </linearGradient>

        <linearGradient
          id={borderGradId}
          x1="0"
          y1="0"
          x2="40"
          y2="40"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.35" />
        </linearGradient>

        <radialGradient
          id={glowId}
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(20 20) rotate(45) scale(22)"
        >
          <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#09090b" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Rounded-square dark glass badge */}
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="10"
        fill="#09090b"
        stroke={`url(#${borderGradId})`}
        strokeWidth="1.25"
      />
      <rect
        x="1.5"
        y="1.5"
        width="37"
        height="37"
        rx="9.5"
        fill={`url(#${glowId})`}
      />

      {/* Subtle code-bracket accent on left */}
      <path
        d="M9.5 14.5L7.25 20L9.5 25.5"
        stroke="#22d3ee"
        strokeOpacity="0.45"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Geometric 'R' monogram */}
      <path
        d="M14 29V11H21.5C24.5376 11 27 13.4624 27 16.5C27 19.5376 24.5376 22 21.5 22H14"
        stroke={`url(#${gradId})`}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20.5 22L27.5 29"
        stroke={`url(#${gradId})`}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* AI Neural Nodes */}
      <circle cx="14" cy="11" r="1.8" fill="#22d3ee" />
      <circle cx="27.5" cy="29" r="2" fill="#a78bfa" />
      <circle cx="31.5" cy="13" r="1.5" fill="#22d3ee" fillOpacity="0.85" />
      <path
        d="M25.5 13L30 13"
        stroke="#22d3ee"
        strokeOpacity="0.45"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
