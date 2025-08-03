import React from 'react';
import { ButtonProps } from '../types';
import { useTheme } from '../contexts/ThemeContext';

// Button component following Single Responsibility Principle
export const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  disabled = false,
  className = '',
  type = 'button',
}) => {
  const { currentTheme } = useTheme();

  const baseClasses = 'font-medium rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  const themeVariants = {
    theme1: {
      primary: 'bg-blue-500 hover:bg-blue-600 text-white focus:ring-blue-500',
      secondary: 'bg-gray-500 hover:bg-gray-600 text-white focus:ring-gray-500',
      outline: 'border-2 border-blue-500 text-blue-500 hover:bg-blue-50 focus:ring-blue-500',
    },
    theme2: {
      primary: 'bg-yellow-500 hover:bg-yellow-600 text-white focus:ring-yellow-500',
      secondary: 'bg-gray-700 hover:bg-gray-600 text-white focus:ring-gray-500',
      outline: 'border-2 border-yellow-500 text-yellow-500 hover:bg-yellow-900 focus:ring-yellow-500',
    },
    theme3: {
      primary: 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white focus:ring-purple-500',
      secondary: 'bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white focus:ring-pink-500',
      outline: 'border-2 border-purple-500 text-purple-500 hover:bg-purple-50 focus:ring-purple-500',
    },
  };

  const themeVariant = themeVariants[currentTheme as keyof typeof themeVariants];
  const variantClasses = themeVariant[variant];

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        ${baseClasses}
        ${sizeClasses[size]}
        ${variantClasses}
        ${className}
      `}
    >
      {children}
    </button>
  );
}; 