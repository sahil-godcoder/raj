import React from 'react';

export default function BrandLogo({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <img 
      src="input_file_0.png" 
      alt="Raj Enterprises Logo" 
      className={`${className} object-contain`}
    />
  );
}
