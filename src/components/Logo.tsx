import React from 'react';

interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export default function Logo({ className = '', showText = true, size = 'md' }: LogoProps) {
  // Dimensions based on size
  const iconSizes = {
    sm: 'h-10 w-10',
    md: 'h-16 w-16',
    lg: 'h-24 w-24',
    xl: 'h-36 w-36',
  };

  const textSizes = {
    sm: { title: 'text-lg', subtitle: 'text-[7px]' },
    md: { title: 'text-2xl', subtitle: 'text-[9px]' },
    lg: { title: 'text-4xl', subtitle: 'text-[13px]' },
    xl: { title: 'text-5xl', subtitle: 'text-[16px]' },
  };

  const brandColor = '#352F2C'; // Original deep charcoal-brown
  const gearColor = '#859855';  // Original elegant cohesive olive green

  return (
    <div className={`flex flex-col items-center ${className}`} id="brand-logo-container">
      {/* SVG Tree + Gears Icon */}
      <svg
        className={`${iconSizes[size]} transition-transform duration-300 hover:scale-105`}
        viewBox="0 0 250 250"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        id="logo-svg-element"
      >
        {/* Gears (Leaves) */}
        
        {/* Gear 1 (Left Big with 4 Spokes) */}
        <g fill={gearColor} transform="translate(72, 85)">
          <circle cx="0" cy="0" r="28" stroke={gearColor} strokeWidth="3.5" fill="none" />
          <circle cx="0" cy="0" r="10" fill="none" stroke={gearColor} strokeWidth="2.5" />
          {/* Inner spokes */}
          <line x1="-28" y1="0" x2="28" y2="0" stroke={gearColor} strokeWidth="2.5" />
          <line x1="0" y1="-28" x2="0" y2="28" stroke={gearColor} strokeWidth="2.5" />
          {/* Teeth */}
          {[...Array(16)].map((_, i) => {
            const angle = (i * 360) / 16;
            return (
              <path
                key={i}
                d="M -3 -30 L 3 -30 L 2 -27 L -2 -27 Z"
                transform={`rotate(${angle})`}
                fill={gearColor}
              />
            );
          })}
        </g>

        {/* Gear 2 (Top Left Medium-Small) */}
        <g fill={gearColor} transform="translate(90, 42)">
          <circle cx="0" cy="0" r="20" stroke={gearColor} strokeWidth="2.5" fill="none" />
          <circle cx="0" cy="0" r="8" fill="none" stroke={gearColor} strokeWidth="2" />
          {/* Inner spokes */}
          <line x1="-20" y1="0" x2="20" y2="0" stroke={gearColor} strokeWidth="2" />
          <line x1="0" y1="-20" x2="0" y2="20" stroke={gearColor} strokeWidth="2" />
          {/* Teeth */}
          {[...Array(12)].map((_, i) => {
            const angle = (i * 360) / 12;
            return (
              <path
                key={i}
                d="M -2 -22 L 2 -22 L 1.5 -19 L -1.5 -19 Z"
                transform={`rotate(${angle})`}
                fill={gearColor}
              />
            );
          })}
        </g>

        {/* Gear 3 (Top Center Medium with Holes) */}
        <g fill={gearColor} transform="translate(125, 48)">
          <circle cx="0" cy="0" r="18" fill={gearColor} />
          {/* Center Hole */}
          <circle cx="0" cy="0" r="5" fill="#FCFBF7" />
          {/* 8 small holes inside to match the real logo */}
          {[...Array(8)].map((_, i) => {
            const angle = (i * 360) / 8;
            const rad = (angle * Math.PI) / 180;
            const x = Math.cos(rad) * 11;
            const y = Math.sin(rad) * 11;
            return <circle key={i} cx={x} cy={y} r="1.8" fill="#FCFBF7" />;
          })}
          {/* Teeth */}
          {[...Array(12)].map((_, i) => {
            const angle = (i * 360) / 12;
            return (
              <path
                key={i}
                d="M -2.5 -20 L 2.5 -20 L 2 -17 L -2 -17 Z"
                transform={`rotate(${angle})`}
                fill={gearColor}
              />
            );
          })}
        </g>

        {/* Gear 4 (Top Right Medium-Small with Dots) */}
        <g fill={gearColor} transform="translate(160, 46)">
          <circle cx="0" cy="0" r="18" fill="none" stroke={gearColor} strokeWidth="2.5" />
          <circle cx="0" cy="0" r="6" fill="none" stroke={gearColor} strokeWidth="2" />
          {/* Small circle dots around */}
          {[...Array(10)].map((_, i) => {
            const angle = (i * 360) / 10;
            const rad = (angle * Math.PI) / 180;
            const x = Math.cos(rad) * 12;
            const y = Math.sin(rad) * 12;
            return <circle key={i} cx={x} cy={y} r="1.5" fill={gearColor} />;
          })}
          {/* Teeth */}
          {[...Array(12)].map((_, i) => {
            const angle = (i * 360) / 12;
            return (
              <path
                key={i}
                d="M -2 -20 L 2 -20 L 1.5 -17 L -1.5 -17 Z"
                transform={`rotate(${angle})`}
                fill={gearColor}
              />
            );
          })}
        </g>

        {/* Gear 5 (Right Medium-Big Ring) */}
        <g fill={gearColor} transform="translate(175, 85)">
          <circle cx="0" cy="0" r="24" fill={gearColor} />
          {/* Solid Center Cutout Ring */}
          <circle cx="0" cy="0" r="11" fill="#FCFBF7" />
          {/* Teeth */}
          {[...Array(14)].map((_, i) => {
            const angle = (i * 360) / 14;
            return (
              <path
                key={i}
                d="M -3 -26 L 3 -26 L 2.5 -23 L -2.5 -23 Z"
                transform={`rotate(${angle})`}
                fill={gearColor}
              />
            );
          })}
        </g>

        {/* Tree Trunk (Deep charcoal-brown #352F2C) */}
        <path
          d="M 125 180 
             C 125 160, 115 130, 110 115
             C 105 100, 100 95, 95 90
             C 105 92, 115 100, 118 108
             C 118 100, 112 85, 105 60
             C 115 70, 122 85, 123 95
             C 125 80, 130 65, 138 52
             C 138 68, 135 80, 132 90
             C 138 82, 148 70, 160 55
             C 152 70, 144 88, 142 98
             C 150 96, 160 98, 172 102
             C 155 110, 145 112, 138 116
             C 132 124, 130 150, 130 180
             Z"
          fill={brandColor}
        />
        {/* Roots base flare */}
        <path
          d="M 120 178 C 115 178, 100 183, 85 183 C 105 181, 121 180, 125 180 C 129 180, 145 181, 165 183 C 150 183, 135 178, 130 178 Z"
          fill={brandColor}
        />
      </svg>

      {/* Brand Text */}
      {showText && (
        <div className="text-center mt-3 select-none" id="brand-text-block">
          <h1 className={`font-sans tracking-tight font-extrabold text-[#352F2C] uppercase leading-none ${textSizes[size].title}`}>
            Silvestre
          </h1>
          <p className={`font-sans font-semibold text-[#352F2C]/85 uppercase tracking-[0.38em] mt-1.5 ${textSizes[size].subtitle}`}>
            Marcenaria
          </p>
        </div>
      )}
    </div>
  );
}
