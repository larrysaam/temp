import React from 'react';

interface ResearchWhoaLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

const sizeMap = {
  sm: 24,
  md: 32,
  lg: 48,
};

const ResearchWhoaLogo: React.FC<ResearchWhoaLogoProps> = ({ size = 'md', showText = false }) => (
  <div className="flex items-center space-x-2">
    <svg
      width={sizeMap[size]}
      height={sizeMap[size]}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="24" cy="24" r="22" stroke="#1E40AF" strokeWidth="4" />
      <path d="M16 32L24 16L32 32H16Z" fill="#1E40AF" />
    </svg>
    {showText && <span className="text-xl font-bold text-blue-800">ResearchWhoa</span>}
  </div>
);

export default ResearchWhoaLogo;
