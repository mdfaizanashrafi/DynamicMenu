import React from 'react';

interface LogoProps {
  className?: string;
  color?: string;
  size?: number | string;
}

export default function Logo({ className = '', color = '#0f172a', size = 40 }: LogoProps) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 100 100" 
      width={size} 
      height={size} 
      className={className}
      id="app-logo-svg"
    >
      <path 
        d="M 41,16 L 16,16 L 16,41" 
        fill="none" 
        stroke={color} 
        strokeWidth="9.5" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
      <path 
        d="M 59,16 L 84,16 L 84,41" 
        fill="none" 
        stroke={color} 
        strokeWidth="9.5" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
      <path 
        d="M 16,59 L 16,84 L 41,84" 
        fill="none" 
        stroke={color} 
        strokeWidth="9.5" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
      <circle 
        cx="71.5" 
        cy="71.5" 
        r="14" 
        fill={color} 
      />
    </svg>
  );
}
