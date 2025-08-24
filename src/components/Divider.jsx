import React from 'react';

const Divider = ({
  text,
  className = '',
  textClassName = '',
  lineClassName = ''
}) => {
  const defaultTextClasses = "px-4 text-xs text-gray-500";
  const defaultLineClasses = "h-px bg-gray-200";
  
  return (
    <div className={`flex items-center ${className}`}>
      <div className={`flex-1 ${defaultLineClasses} ${lineClassName}`}></div>
      {text && (
        <span className={`${defaultTextClasses} ${textClassName}`}>
          {text}
        </span>
      )}
      <div className={`flex-1 ${defaultLineClasses} ${lineClassName}`}></div>
    </div>
  );
};

export default Divider;
