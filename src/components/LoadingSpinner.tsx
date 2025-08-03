import React from 'react';
import { LoadingSpinnerProps } from '../types';
import { useTheme } from '../contexts/ThemeContext';

// LoadingSpinner component following Single Responsibility Principle
export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ 
  size = 'md', 
  className = '' 
}) => {
  const { currentTheme } = useTheme();
  
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  const themeColors = {
    theme1: 'border-blue-500',
    theme2: 'border-yellow-500',
    theme3: 'border-purple-500',
  };

  return (
    <div className={`flex justify-center items-center ${className}`}>
      <div
        className={`
          ${sizeClasses[size]}
          ${themeColors[currentTheme as keyof typeof themeColors]}
          border-2 border-t-transparent rounded-full animate-spin
        `}
      />
    </div>
  );
}; 