import React from 'react';

const IconButton = ({
  children,
  onClick,
  variant = 'default',
  size = 'md',
  disabled = false,
  className = '',
  ...props
}) => {
  const baseClasses = "inline-flex items-center justify-center rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

  const variantClasses = {
    default: "text-gray-500 hover:text-gray-700 hover:bg-gray-100 focus:ring-gray-500",
    primary: "text-blue-600 hover:text-blue-700 hover:bg-blue-50 focus:ring-blue-500",
    secondary: "text-gray-600 hover:text-gray-800 hover:bg-gray-100 focus:ring-gray-500",
    danger: "text-red-600 hover:text-red-700 hover:bg-red-50 focus:ring-red-500"
  };

  const sizeClasses = {
    sm: "p-1.5",
    md: "p-2",
    lg: "p-2.5"
  };

  const buttonClasses = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  return (
    <button
      type="button"
      className={buttonClasses}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

export default IconButton;
