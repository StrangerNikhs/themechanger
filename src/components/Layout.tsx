import React, { useState } from 'react';
import { LayoutProps } from '../types';
import { useTheme } from '../contexts/ThemeContext';
import { Header } from './Header';
import { Sidebar } from './Sidebar';

// Layout component following Single Responsibility Principle
export const Layout: React.FC<LayoutProps> = ({ children, className = '' }) => {
  const { currentTheme } = useTheme();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const themeLayouts = {
    theme1: {
      container: 'min-h-screen bg-gray-50',
      main: 'pt-16',
      content: 'max-w-4xl mx-auto px-4 py-8',
    },
    theme2: {
      container: 'min-h-screen bg-gray-900',
      main: 'pt-16 md:pl-64',
      content: 'max-w-7xl mx-auto px-6 py-8',
    },
    theme3: {
      container: 'min-h-screen bg-gradient-to-br from-purple-400 via-pink-400 to-purple-600',
      main: 'pt-16',
      content: 'max-w-7xl mx-auto px-4 py-8',
    },
  };

  const currentLayout = themeLayouts[currentTheme as keyof typeof themeLayouts];

  return (
    <div className={`${currentLayout.container} ${className}`}>
      <Header />
      
      <Sidebar 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
      />
      
      <main className={currentLayout.main}>
        <div className={currentLayout.content}>
          {children}
        </div>
      </main>
    </div>
  );
}; 