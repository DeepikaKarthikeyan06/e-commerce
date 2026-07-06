import React from 'react';

const Loader = ({ size = 'medium' }) => {
  const sizeClasses = {
    small: 'h-6 w-6 border-2',
    medium: 'h-12 w-12 border-4',
    large: 'h-16 w-16 border-4',
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-3">
      <div
        className={`${sizeClasses[size]} animate-spin rounded-full border-glow-rose border-t-glow-gold`}
      ></div>
      <p className="font-serif italic text-glow-gold-dark text-sm animate-pulse">
        Nourishing your skin...
      </p>
    </div>
  );
};

export default Loader;
