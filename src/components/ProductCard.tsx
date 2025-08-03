import React from 'react';
import { ProductCardProps } from '../types';
import { useTheme } from '../contexts/ThemeContext';

// ProductCard component following Single Responsibility Principle
export const ProductCard: React.FC<ProductCardProps> = ({ product, className = '' }) => {
  const { currentTheme } = useTheme();

  const themeStyles = {
    theme1: {
      container: 'bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300',
      title: 'text-gray-900 font-medium',
      price: 'text-blue-600 font-semibold',
      description: 'text-gray-600 text-sm',
      category: 'text-gray-500 text-xs',
    },
    theme2: {
      container: 'bg-gray-800 border border-gray-700 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300',
      title: 'text-white font-bold',
      price: 'text-yellow-500 font-bold',
      description: 'text-gray-300 text-sm',
      category: 'text-gray-400 text-xs',
    },
    theme3: {
      container: 'bg-white border-2 border-purple-200 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105',
      title: 'text-gray-900 font-pacifico',
      price: 'text-purple-600 font-bold',
      description: 'text-gray-600 text-sm',
      category: 'text-pink-500 text-xs font-medium',
    },
  };

  const currentThemeStyle = themeStyles[currentTheme as keyof typeof themeStyles];

  return (
    <div className={`p-4 ${currentThemeStyle.container} ${className}`}>
      <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden rounded-lg mb-4">
        <img
          src={product.image}
          alt={product.title}
          className="h-48 w-full object-contain"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = 'https://via.placeholder.com/300x300?text=Product+Image';
          }}
        />
      </div>
      
      <div className="space-y-2">
        <h3 className={`text-lg ${currentThemeStyle.title} line-clamp-2`}>
          {product.title}
        </h3>
        
        <p className={`text-xl ${currentThemeStyle.price}`}>
          ${product.price.toFixed(2)}
        </p>
        
        <p className={`${currentThemeStyle.description} line-clamp-3`}>
          {product.description}
        </p>
        
        <div className="flex justify-between items-center">
          <span className={`${currentThemeStyle.category} uppercase tracking-wide`}>
            {product.category}
          </span>
          
          <div className="flex items-center space-x-1">
            <span className="text-yellow-500">★</span>
            <span className="text-sm text-gray-600">
              {product.rating.rate} ({product.rating.count})
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}; 