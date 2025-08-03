import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { HeaderProps } from '../types';
import { useTheme } from '../contexts/ThemeContext';
import { Button } from './Button';

// Header component following Single Responsibility Principle
export const Header: React.FC<HeaderProps> = ({ className = '' }) => {
  const { currentTheme, themes, setTheme } = useTheme();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const themeStyles = {
    theme1: {
      container: 'bg-white border-b border-gray-200 shadow-sm',
      logo: 'text-blue-600 font-bold text-xl',
      nav: 'text-gray-600 hover:text-blue-600',
      dropdown: 'bg-white border border-gray-200 shadow-lg',
    },
    theme2: {
      container: 'bg-gray-900 border-b border-gray-700 shadow-lg',
      logo: 'text-yellow-500 font-bold text-xl',
      nav: 'text-gray-300 hover:text-yellow-500',
      dropdown: 'bg-gray-800 border border-gray-700 shadow-xl',
    },
    theme3: {
      container: 'bg-gradient-to-r from-purple-600 to-pink-600 shadow-lg',
      logo: 'text-white font-pacifico text-xl',
      nav: 'text-white hover:text-pink-200',
      dropdown: 'bg-white border-2 border-purple-200 shadow-xl',
    },
  };

  const currentStyle = themeStyles[currentTheme as keyof typeof themeStyles];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 ${currentStyle.container} ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className={currentStyle.logo}>
            ThemeHub
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link to="/" className={`${currentStyle.nav} transition-colors duration-200`}>
              Home
            </Link>
            <Link to="/about" className={`${currentStyle.nav} transition-colors duration-200`}>
              About
            </Link>
            <Link to="/contact" className={`${currentStyle.nav} transition-colors duration-200`}>
              Contact
            </Link>
          </nav>

          {/* Theme Selector */}
          <div className="relative">
            <Button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              variant="outline"
              size="sm"
              className="flex items-center space-x-2"
            >
              <span>Theme</span>
              <svg
                className={`w-4 h-4 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </Button>

            {/* Dropdown Menu */}
            {isDropdownOpen && (
              <div className={`absolute right-0 mt-2 w-64 rounded-lg shadow-lg ${currentStyle.dropdown} animate-fade-in`}>
                <div className="py-2">
                  {Object.values(themes).map((theme) => (
                    <button
                      key={theme.id}
                      onClick={() => {
                        setTheme(theme.id);
                        setIsDropdownOpen(false);
                      }}
                      className={`w-full text-left px-4 py-3 hover:bg-gray-100 transition-colors duration-200 ${
                        currentTheme === theme.id ? 'bg-blue-50 text-blue-600' : 'text-gray-700'
                      }`}
                    >
                      <div className="font-medium">{theme.displayName}</div>
                      <div className="text-sm text-gray-500">{theme.name}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2 rounded-md text-gray-600 hover:text-gray-900">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden">
        <div className="px-2 pt-2 pb-3 space-y-1">
          <Link to="/" className={`block px-3 py-2 rounded-md text-base font-medium ${currentStyle.nav}`}>
            Home
          </Link>
          <Link to="/about" className={`block px-3 py-2 rounded-md text-base font-medium ${currentStyle.nav}`}>
            About
          </Link>
          <Link to="/contact" className={`block px-3 py-2 rounded-md text-base font-medium ${currentStyle.nav}`}>
            Contact
          </Link>
        </div>
      </div>
    </header>
  );
}; 