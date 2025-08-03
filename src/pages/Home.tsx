import React from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useProducts } from '../hooks/useProducts';
import { ProductList } from '../components/ProductList';

// Home page component following Single Responsibility Principle
export const Home: React.FC = () => {
  const { currentTheme } = useTheme();
  const { data: products, loading, error } = useProducts();

  const themeStyles = {
    theme1: {
      container: 'space-y-8',
      title: 'text-3xl font-bold text-gray-900 mb-2',
      subtitle: 'text-lg text-gray-600 mb-8',
      hero: 'bg-white rounded-lg shadow-sm p-8 mb-8',
    },
    theme2: {
      container: 'space-y-8',
      title: 'text-4xl font-bold text-white mb-2',
      subtitle: 'text-xl text-gray-300 mb-8',
      hero: 'bg-gray-800 rounded-lg shadow-lg p-8 mb-8 border border-gray-700',
    },
    theme3: {
      container: 'space-y-8',
      title: 'text-4xl font-pacifico text-white mb-2 text-center',
      subtitle: 'text-xl text-white mb-8 text-center',
      hero: 'bg-white rounded-2xl shadow-xl p-8 mb-8 border-2 border-purple-200',
    },
  };

  const currentStyle = themeStyles[currentTheme as keyof typeof themeStyles];

  return (
    <div className={currentStyle.container}>
      {/* Hero Section */}
      <div className={currentStyle.hero}>
        <h1 className={currentStyle.title}>
          Welcome to ThemeHub
        </h1>
        <p className={currentStyle.subtitle}>
          Discover amazing products with our multi-theme shopping experience
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="text-center p-4 rounded-lg bg-blue-50 border border-blue-200">
            <div className="text-blue-600 text-2xl font-bold mb-2">100+</div>
            <div className="text-blue-800">Products</div>
          </div>
          <div className="text-center p-4 rounded-lg bg-yellow-50 border border-yellow-200">
            <div className="text-yellow-600 text-2xl font-bold mb-2">3</div>
            <div className="text-yellow-800">Themes</div>
          </div>
          <div className="text-center p-4 rounded-lg bg-purple-50 border border-purple-200">
            <div className="text-purple-600 text-2xl font-bold mb-2">24/7</div>
            <div className="text-purple-800">Support</div>
          </div>
        </div>
      </div>

      {/* Products Section */}
      <section>
        <h2 className={`text-2xl font-bold mb-6 ${currentStyle.title}`}>
          Featured Products
        </h2>
        <ProductList 
          products={products || []} 
          loading={loading} 
          error={error} 
        />
      </section>

      {/* Theme Information */}
      <section className="mt-12">
        <div className={`p-6 rounded-lg ${currentStyle.hero}`}>
          <h3 className={`text-xl font-bold mb-4 ${currentStyle.title}`}>
            Current Theme: {currentTheme === 'theme1' ? 'Minimal' : currentTheme === 'theme2' ? 'Dark Pro' : 'Colorful'}
          </h3>
          <p className={currentStyle.subtitle}>
            {currentTheme === 'theme1' && 'Clean, minimal design with blue accents and simple layout.'}
            {currentTheme === 'theme2' && 'Premium dark theme with sidebar navigation and gold accents.'}
            {currentTheme === 'theme3' && 'Vibrant colorful theme with gradient backgrounds and playful design.'}
          </p>
        </div>
      </section>
    </div>
  );
}; 