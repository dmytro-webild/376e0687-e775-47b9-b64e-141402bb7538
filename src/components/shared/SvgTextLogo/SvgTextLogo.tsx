import React from 'react';

interface SvgTextLogoProps {
  text: string;
  className?: string;
  textClassName?: string;
}

const SvgTextLogo: React.FC<SvgTextLogoProps> = ({ text, className = '', textClassName = '' }) => {
  return (
    <svg
      viewBox="0 0 200 100"
      className={`w-auto h-12 ${className}`}
      xmlns="http://www.w3.org/2000/svg"
      aria-label={text}
    >
      <text
        x="100"
        y="60"
        textAnchor="middle"
        dominantBaseline="middle"
        className={`text-2xl font-bold fill-current ${textClassName}`}
      >
        {text}
      </text>
    </svg>
  );
};

export default SvgTextLogo;
