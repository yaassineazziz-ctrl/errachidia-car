import React from 'react';

interface LogoProps {
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ className = 'w-12 h-12' }) => {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Background circle with gradient */}
      <defs>
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#EAB308" />
          <stop offset="100%" stopColor="#C2410C" />
        </linearGradient>
        <linearGradient id="carGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1a1a1a" />
          <stop offset="100%" stopColor="#0D0D0D" />
        </linearGradient>
      </defs>

      {/* Outer decorative ring - Moroccan inspired pattern */}
      <circle cx="24" cy="24" r="23" stroke="url(#logoGradient)" strokeWidth="2" fill="none" opacity="0.3" />
      <circle cx="24" cy="24" r="20" fill="url(#logoGradient)" />

      {/* Car silhouette */}
      <g transform="translate(10, 16)">
        {/* Car body */}
        <path
          d="M2 12 L4 6 L10 4 L18 4 L22 6 L26 12 L26 16 L2 16 Z"
          fill="#0D0D0D"
          opacity="0.9"
        />
        {/* Roof line */}
        <path
          d="M10 4 Q14 2 18 4"
          stroke="#EAB308"
          strokeWidth="0.8"
          fill="none"
          opacity="0.6"
        />
        {/* Windows */}
        <path
          d="M6 8 L9 5 L15 5 L16 8 Z"
          fill="#EAB308"
          opacity="0.2"
        />
        {/* Headlight */}
        <ellipse cx="4" cy="10" rx="1.5" ry="2" fill="#EAB308" opacity="0.8" />
        {/* Taillight */}
        <ellipse cx="24" cy="10" rx="1" ry="1.5" fill="#C2410C" opacity="0.9" />
      </g>

      {/* Wheels */}
      <circle cx="14" cy="30" r="4" fill="#0D0D0D" stroke="#EAB308" strokeWidth="1" />
      <circle cx="14" cy="30" r="1.5" fill="#EAB308" opacity="0.6" />
      <circle cx="34" cy="30" r="4" fill="#0D0D0D" stroke="#EAB308" strokeWidth="1" />
      <circle cx="34" cy="30" r="1.5" fill="#EAB308" opacity="0.6" />

      {/* Desert dune accent */}
      <path
        d="M8 38 Q16 34 24 38 Q32 42 40 38"
        stroke="url(#logoGradient)"
        strokeWidth="1.5"
        fill="none"
        opacity="0.4"
        strokeLinecap="round"
      />

      {/* Palm tree silhouette on the side */}
      <g transform="translate(36, 12) scale(0.4)" opacity="0.5">
        <path
          d="M5 30 L5 20 M5 20 Q0 18 2 15 M5 20 Q10 18 8 15 M5 20 Q5 15 3 12 M5 20 Q5 15 7 12"
          stroke="#EAB308"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
      </g>
    </svg>
  );
};

export default Logo;
