
import React from 'react';

interface ButtonProps {
  label: string;
  onClick: () => void;
  className?: string;
}

const Button: React.FC<ButtonProps> = ({ label, onClick, className = '' }) => {
  const baseClasses = "text-3xl rounded-full h-20 w-full flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black focus:ring-white transition-all duration-150 ease-in-out";
  const colorClasses = className.includes('bg-') ? '' : 'bg-gray-700 hover:bg-gray-800 text-white';

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${colorClasses} ${className}`}
    >
      {label}
    </button>
  );
};

export default Button;
