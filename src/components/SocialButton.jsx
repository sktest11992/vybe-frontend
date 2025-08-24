import React from 'react';

const SocialButton = ({
  children,
  icon,
  provider,
  onClick,
  className = '',
  variant = 'default',
  ...props
}) => {
  const baseClasses = "w-full flex items-center justify-center gap-3 py-3 px-4 border rounded-lg transition-colors duration-200";
  
  const variantClasses = {
    default: "border-gray-200 hover:bg-gray-50",
    facebook: "border-gray-200 hover:bg-gray-50",
    google: "border-gray-200 hover:bg-gray-50"
  };
  
  const buttonClasses = `${baseClasses} ${variantClasses[variant]} ${className}`;

  return (
    <button
      type="button"
      className={buttonClasses}
      onClick={onClick}
      {...props}
    >
      {icon && (
        <div className="w-5 h-5 rounded">
          {icon}
        </div>
      )}
      <span className="text-sm font-medium text-gray-900">
        {children}
      </span>
    </button>
  );
};

export default SocialButton;
