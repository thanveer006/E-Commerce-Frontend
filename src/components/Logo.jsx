import React from 'react';
import logoImage from '../assets/merchmind-logo.png';

const Logo = ({ className = "", light = false }) => {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`}>
      <img 
        src={logoImage} 
        alt="MERCHMIND" 
        className={`h-10 md:h-14 w-auto object-contain transition-transform duration-500 hover:scale-105 contrast-125 brightness-110 ${light ? 'invert mix-blend-screen' : 'mix-blend-multiply'}`}
      />
      <span className={`text-xl md:text-2xl font-bold tracking-wider ${light ? 'text-white' : 'text-gray-900'}`}>
        MERCHMIND
      </span>
    </div>
  );
};

export default Logo;
