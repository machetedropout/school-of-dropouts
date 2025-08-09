// Reusable button component

import { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
  isLoading?: boolean;
}

export default function Button({
  variant = 'primary',
  size = 'md',
  children,
  isLoading = false,
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  const baseClasses = 'font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 mobile-tap-highlight';
  
  const variantClasses = {
    primary: 'bg-sod-red text-white hover:bg-red-700 focus:ring-sod-red',
    secondary: 'bg-sod-yellow text-sod-black hover:bg-yellow-400 focus:ring-sod-yellow',
    outline: 'border-2 border-sod-red text-sod-red hover:bg-sod-red hover:text-white focus:ring-sod-red'
  };

  const sizeClasses = {
    sm: 'px-3 py-2 text-sm touch-target',
    md: 'px-4 py-3 text-base touch-target',
    lg: 'px-6 py-4 text-lg touch-target'
  };

  const classes = `
    ${baseClasses}
    ${variantClasses[variant]}
    ${sizeClasses[size]}
    ${disabled || isLoading ? 'opacity-50 cursor-not-allowed' : ''}
    ${className}
  `.trim();

  return (
    <button
      className={classes}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
          <span>Loading...</span>
        </div>
      ) : (
        children
      )}
    </button>
  );
}