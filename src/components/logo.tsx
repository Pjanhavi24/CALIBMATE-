import React from 'react';

interface LogoProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}

export function Logo({ size = 111, style, ...props }: LogoProps) {
  // Brand Colors based on the image
  const colors = {
    darkBlue: "#182F63",
    teal: "#2FB5BA",
    gearStart: "#D1D3D4", // Light silver top
    gearEnd: "#939598",   // Darker silver bottom
    white: "#FFFFFF",
    strokeGrey: "#E6E7E8"
  };

  // Helper to generate clock ticks
  const renderTicks = () => {
    const ticks = [];
    for (let i = 0; i < 12; i++) {
      const angle = (i * 30) * (Math.PI / 180);
      // Radius for ticks positioning
      const r = 48; 
      const cx = 250 + r * Math.sin(angle);
      const cy = 200 - r * Math.cos(angle);
      
      ticks.push(
        <circle 
          key={i} 
          cx={cx} 
          cy={cy} 
          r={1.5} 
          fill={colors.teal} 
        />
      );
    }
    return ticks;
  };

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 500 500"
      width={size}
      height={size}
      style={{ fontFamily: 'Arial, Helvetica, sans-serif', ...style }}
      aria-labelledby="title"
      role="img"
      {...props}
    >
      <title id="title">Calibmate Logo: Precision and Schedule</title>

      <defs>
        {/* Gradient for the Gear to give it a 3D metallic look */}
        <linearGradient id="gearGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={colors.gearStart} />
          <stop offset="100%" stopColor={colors.gearEnd} />
        </linearGradient>
      </defs>

      {/* --- The Gear Icon --- */}
      <g transform="translate(250, 200)">
        {/* Gear Shape: A circle with simplified teeth */}
        <path
          d="M-80,-25 L-65,-25 L-60,-55 L-30,-65 L-20,-90 L20,-90 L30,-65 L60,-55 L65,-25 L95,-25 
             L95,25 L65,25 L60,55 L30,65 L20,90 L-20,90 L-30,65 L-60,55 L-65,25 L-80,25 Z"
          fill="url(#gearGradient)"
          stroke="none"
          transform="rotate(22.5)"
        />
        
        {/* Inner Dark Blue Circle */}
        <circle cx="0" cy="0" r="62" fill={colors.darkBlue} />
        
        {/* Inner White Ring (Clock face border) */}
        <circle cx="0" cy="0" r="54" fill={colors.white} />
        <circle cx="0" cy="0" r="50" fill={colors.darkBlue} />

      </g>

      {/* --- Clock Details (Ticks) --- */}
      {renderTicks()}

      {/* --- Bell Icon --- */}
      <g transform="translate(250, 165)">
        <path
          d="M0,0 Q-8,0 -10,10 L-12,16 Q-14,18 -6,18 L6,18 Q14,18 12,16 L10,10 Q8,0 0,0 Z M-2,20 A2,2 0 0,0 2,20"
          fill={colors.teal}
        />
      </g>

      {/* --- Checkmark --- */}
      <path
        d="M225 210 L250 235 L315 170 L325 180 L250 255 L215 220 Z"
        fill={colors.teal}
        stroke={colors.white}
        strokeWidth="2"
      />

      {/* --- Typography --- */}
      <g textAnchor="middle">
        {/* Main Title */}
        <text
          x="250"
          y="335"
          fill={colors.darkBlue}
          fontSize="52"
          fontWeight="800"
          letterSpacing="1"
        >
          CALIBMATE
        </text>

        {/* Subtitle / Tagline */}
        <text
          x="250"
          y="365"
          fill={colors.darkBlue}
          fontSize="20"
          fontWeight="400"
          letterSpacing="0.5"
        >
          Precision &amp; Schedule
        </text>
      </g>
    </svg>
  );
}

// If you prefer a default export instead of a named export:
// export default Logo;