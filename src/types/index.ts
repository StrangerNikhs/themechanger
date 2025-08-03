// Product interface for API data
export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

// Theme configuration interface
export interface ThemeConfig {
  id: string;
  name: string;
  displayName: string;
  colors: {
    primary: string;
    secondary: string;
    background: string;
    surface: string;
    text: {
      primary: string;
      secondary: string;
    };
    accent: string;
  };
  typography: {
    fontFamily: string;
    fontWeight: string;
  };
  layout: {
    type: 'single-column' | 'sidebar' | 'grid';
    spacing: string;
  };
}

// Theme context interface
export interface ThemeContextType {
  currentTheme: string;
  themes: Record<string, ThemeConfig>;
  setTheme: (themeId: string) => void;
}

// Component props interfaces
export interface ProductCardProps {
  product: Product;
  className?: string;
}

export interface ProductListProps {
  products: Product[];
  loading: boolean;
  error: string | null;
  className?: string;
}

export interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

export interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export interface HeaderProps {
  className?: string;
}

export interface NavigationProps {
  className?: string;
}

export interface LayoutProps {
  children: React.ReactNode;
  className?: string;
}

export interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  className?: string;
}

// API response interface
export interface ApiResponse<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

// Form interfaces
export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

// Error boundary interface
export interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
} 