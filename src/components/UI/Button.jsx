import React from 'react';

const Button = ({ children, onClick, variant = 'primary', type = 'button', className = '' }) => {
  const baseStyle = 'px-4 py-2 rounded-lg font-semibold transition duration-200 focus:outline-none';
  
  let variantStyle = '';
  switch (variant) {
    case 'primary':
      variantStyle = 'bg-blue-600 text-white hover:bg-blue-700 shadow-md';
      break;
    case 'secondary':
      variantStyle = 'bg-gray-200 text-gray-800 hover:bg-gray-300';
      break;
    case 'danger':
      variantStyle = 'bg-red-600 text-white hover:bg-red-700';
      break;
    default:
      variantStyle = 'bg-blue-600 text-white hover:bg-blue-700';
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseStyle} ${variantStyle} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;