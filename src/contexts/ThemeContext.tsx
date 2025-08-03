import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { ThemeContextType, ThemeConfig } from '../types';

// Theme configurations following Open/Closed Principle
const THEMES: Record<string, ThemeConfig> = {
  theme1: {
    id: 'theme1',
    name: 'minimal',
    displayName: 'Theme 1 - Minimal',
    colors: {
      primary: '#3b82f6',
      secondary: '#6b7280',
      background: '#ffffff',
      surface: '#f9fafb',
      text: {
        primary: '#374151',
        secondary: '#6b7280',
      },
      accent: '#3b82f6',
    },
    typography: {
      fontFamily: 'sans-serif',
      fontWeight: 'normal',
    },
    layout: {
      type: 'single-column',
      spacing: '16px-24px',
    },
  },
  theme2: {
    id: 'theme2',
    name: 'dark-pro',
    displayName: 'Theme 2 - Dark Pro',
    colors: {
      primary: '#f59e0b',
      secondary: '#9ca3af',
      background: '#111827',
      surface: '#1f2937',
      text: {
        primary: '#ffffff',
        secondary: '#d1d5db',
      },
      accent: '#f59e0b',
    },
    typography: {
      fontFamily: 'Georgia, Times New Roman, serif',
      fontWeight: 'bold',
    },
    layout: {
      type: 'sidebar',
      spacing: '24px-32px',
    },
  },
  theme3: {
    id: 'theme3',
    name: 'colorful',
    displayName: 'Theme 3 - Colorful',
    colors: {
      primary: '#8b5cf6',
      secondary: '#ec4899',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      surface: '#ffffff',
      text: {
        primary: '#1f2937',
        secondary: '#6b7280',
      },
      accent: '#ec4899',
    },
    typography: {
      fontFamily: 'Pacifico, cursive',
      fontWeight: 'normal',
    },
    layout: {
      type: 'grid',
      spacing: 'varied',
    },
  },
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Theme Provider following Single Responsibility Principle
export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState<string>('theme1');

  // Load theme from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('selectedTheme');
    if (savedTheme && THEMES[savedTheme]) {
      setCurrentTheme(savedTheme);
    }
  }, []);

  // Save theme to localStorage when it changes
  useEffect(() => {
    localStorage.setItem('selectedTheme', currentTheme);
  }, [currentTheme]);

  // Apply theme to document body
  useEffect(() => {
    const theme = THEMES[currentTheme];
    if (theme) {
      document.body.className = `theme-${currentTheme.replace('theme', '')}`;
      document.body.style.setProperty('--theme-primary', theme.colors.primary);
      document.body.style.setProperty('--theme-secondary', theme.colors.secondary);
      document.body.style.setProperty('--theme-background', theme.colors.background);
      document.body.style.setProperty('--theme-surface', theme.colors.surface);
      document.body.style.setProperty('--theme-text-primary', theme.colors.text.primary);
      document.body.style.setProperty('--theme-text-secondary', theme.colors.text.secondary);
      document.body.style.setProperty('--theme-accent', theme.colors.accent);
    }
  }, [currentTheme]);

  const setTheme = (themeId: string) => {
    if (THEMES[themeId]) {
      setCurrentTheme(themeId);
    }
  };

  const value: ThemeContextType = {
    currentTheme,
    themes: THEMES,
    setTheme,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

// Custom hook following Dependency Inversion Principle
export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}; 