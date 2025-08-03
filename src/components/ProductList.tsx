import React from 'react';
import { ProductListProps } from '../types';
import { useTheme } from '../contexts/ThemeContext';
import { ProductCard } from './ProductCard';
import { LoadingSpinner } from './LoadingSpinner';

// ProductList component following Single Responsibility Principle
export const ProductList: React.FC<ProductListProps> = ({ 
  products, 
  loading, 
  error, 
  className = '' 
}) => {
  const { currentTheme } = useTheme();

  const themeLayouts = {
    theme1: {
      container: 'max-w-4xl mx-auto px-4 py-8',
      grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6',
    },
    theme2: {
      container: 'max-w-7xl mx-auto px-6 py-8',
      grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8',
    },
    theme3: {
      container: 'max-w-7xl mx-auto px-4 py-8',
      grid: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6',
    },
  };

  const currentLayout = themeLayouts[currentTheme as keyof typeof themeLayouts];

  if (loading) {
    return (
      <div className={`${currentLayout.container} ${className}`}>
        <LoadingSpinner size="lg" className="py-12" />
      </div>
    );
  }

  if (error) {
    return (
      <div className={`${currentLayout.container} ${className}`}>
        <div className="text-center py-12">
          <div className="text-red-500 text-xl font-semibold mb-4">
            Error loading products
          </div>
          <p className="text-gray-600">{error}</p>
        </div>
      </div>
    );
  }

  if (!products || products.length === 0) {
    return (
      <div className={`${currentLayout.container} ${className}`}>
        <div className="text-center py-12">
          <div className="text-gray-500 text-xl font-semibold mb-4">
            No products found
          </div>
          <p className="text-gray-400">Try refreshing the page</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`${currentLayout.container} ${className}`}>
      <div className={currentLayout.grid}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}; 