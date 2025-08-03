import React from 'react';
import { Link } from 'react-router-dom';
import { SidebarProps } from '../types';
import { useTheme } from '../contexts/ThemeContext';

// Sidebar component following Single Responsibility Principle
export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, className = '' }) => {
  const { currentTheme } = useTheme();

  // Only show sidebar for Theme 2
  if (currentTheme !== 'theme2') {
    return null;
  }

  const sidebarStyles = {
    container: 'fixed left-0 top-16 h-full w-64 bg-gray-800 border-r border-gray-700 transform transition-transform duration-300 ease-in-out z-40',
    overlay: 'fixed inset-0 bg-black bg-opacity-50 z-30',
    nav: 'p-6 space-y-4',
    link: 'block px-4 py-3 text-gray-300 hover:text-yellow-500 hover:bg-gray-700 rounded-lg transition-colors duration-200',
    activeLink: 'block px-4 py-3 text-yellow-500 bg-gray-700 rounded-lg',
    closeButton: 'absolute top-4 right-4 p-2 text-gray-400 hover:text-white',
  };

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className={sidebarStyles.overlay} 
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <div className={`
        ${sidebarStyles.container}
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        ${className}
      `}>
        {/* Close button for mobile */}
        <button
          onClick={onClose}
          className={`${sidebarStyles.closeButton} md:hidden`}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Navigation */}
        <nav className={sidebarStyles.nav}>
          <div className="mb-8">
            <h3 className="text-yellow-500 font-bold text-lg mb-4">Navigation</h3>
            <div className="space-y-2">
              <Link to="/" className={sidebarStyles.link}>
                Home
              </Link>
              <Link to="/about" className={sidebarStyles.link}>
                About
              </Link>
              <Link to="/contact" className={sidebarStyles.link}>
                Contact
              </Link>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-yellow-500 font-bold text-lg mb-4">Categories</h3>
            <div className="space-y-2">
              <Link to="/?category=electronics" className={sidebarStyles.link}>
                Electronics
              </Link>
              <Link to="/?category=clothing" className={sidebarStyles.link}>
                Clothing
              </Link>
              <Link to="/?category=jewelery" className={sidebarStyles.link}>
                Jewelery
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-yellow-500 font-bold text-lg mb-4">Theme Info</h3>
            <div className="text-gray-400 text-sm space-y-2">
              <p>Dark Pro Theme</p>
              <p>Premium layout with sidebar navigation</p>
              <p>Bold typography and gold accents</p>
            </div>
          </div>
        </nav>
      </div>
    </>
  );
}; 