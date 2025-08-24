import React from 'react';

const Avatar = ({
  src,
  alt,
  size = 'md',
  className = '',
  fallback = null,
  ...props
}) => {
  const sizeClasses = {
    xs: 'w-6 h-6',
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
    '2xl': 'w-20 h-20'
  };

  const baseClasses = `${sizeClasses[size]} rounded-full object-cover`;

  if (!src && fallback) {
    return (
      <div 
        className={`${baseClasses} bg-gray-200 flex items-center justify-center text-gray-600 font-medium ${className}`}
        {...props}
      >
        {fallback}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={`${baseClasses} ${className}`}
      {...props}
    />
  );
};

export default Avatar;
