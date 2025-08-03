import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

// About page component following Single Responsibility Principle
export const About: React.FC = () => {
  const { currentTheme } = useTheme();

  const themeStyles = {
    theme1: {
      container: 'max-w-4xl mx-auto space-y-8',
      title: 'text-3xl font-bold text-gray-900 mb-6',
      subtitle: 'text-xl text-gray-600 mb-8',
      card: 'bg-white rounded-lg shadow-sm p-8 border border-gray-200',
      text: 'text-gray-700 leading-relaxed',
      highlight: 'text-blue-600 font-semibold',
    },
    theme2: {
      container: 'max-w-4xl mx-auto space-y-8',
      title: 'text-4xl font-bold text-white mb-6',
      subtitle: 'text-xl text-gray-300 mb-8',
      card: 'bg-gray-800 rounded-lg shadow-lg p-8 border border-gray-700',
      text: 'text-gray-300 leading-relaxed',
      highlight: 'text-yellow-500 font-bold',
    },
    theme3: {
      container: 'max-w-4xl mx-auto space-y-8',
      title: 'text-4xl font-pacifico text-white mb-6 text-center',
      subtitle: 'text-xl text-white mb-8 text-center',
      card: 'bg-white rounded-2xl shadow-xl p-8 border-2 border-purple-200',
      text: 'text-gray-700 leading-relaxed',
      highlight: 'text-purple-600 font-bold',
    },
  };

  const currentStyle = themeStyles[currentTheme as keyof typeof themeStyles];

  return (
    <div className={currentStyle.container}>
      {/* Hero Section */}
      <div className={currentStyle.card}>
        <h1 className={currentStyle.title}>
          About ThemeHub
        </h1>
        <p className={currentStyle.subtitle}>
          Revolutionizing the shopping experience with dynamic themes
        </p>
        
        <div className="space-y-6">
          <p className={currentStyle.text}>
            Welcome to <span className={currentStyle.highlight}>ThemeHub</span>, where we believe that 
            shopping should be as unique as you are. Our innovative multi-theme platform allows you 
            to experience the same products in completely different visual environments.
          </p>
          
          <p className={currentStyle.text}>
            Whether you prefer the clean minimalism of our default theme, the premium feel of our 
            dark professional layout, or the vibrant energy of our colorful playful design, 
            we've got you covered.
          </p>
        </div>
      </div>

      {/* Features Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className={currentStyle.card}>
          <h3 className={`text-xl font-bold mb-4 ${currentStyle.title}`}>
            Dynamic Themes
          </h3>
          <p className={currentStyle.text}>
            Switch between three distinct themes that completely transform your shopping experience. 
            Each theme offers unique layouts, color schemes, and typography.
          </p>
        </div>

        <div className={currentStyle.card}>
          <h3 className={`text-xl font-bold mb-4 ${currentStyle.title}`}>
            Responsive Design
          </h3>
          <p className={currentStyle.text}>
            Our themes are fully responsive and work seamlessly across all devices - from mobile 
            phones to desktop computers.
          </p>
        </div>

        <div className={currentStyle.card}>
          <h3 className={`text-xl font-bold mb-4 ${currentStyle.title}`}>
            Real Products
          </h3>
          <p className={currentStyle.text}>
            Browse through real products from the FakeStore API, showcasing how our themes 
            adapt to different content types and layouts.
          </p>
        </div>

        <div className={currentStyle.card}>
          <h3 className={`text-xl font-bold mb-4 ${currentStyle.title}`}>
            Theme Persistence
          </h3>
          <p className={currentStyle.text}>
            Your theme preference is automatically saved and restored across browser sessions, 
            ensuring a consistent experience.
          </p>
        </div>
      </div>

      {/* Team Section */}
      <div className={currentStyle.card}>
        <h2 className={`text-2xl font-bold mb-6 ${currentStyle.title}`}>
          Our Mission
        </h2>
        <p className={currentStyle.text}>
          At ThemeHub, we're passionate about creating user experiences that are not only 
          functional but also visually appealing and personalized. Our multi-theme approach 
          demonstrates how the same content can be presented in dramatically different ways, 
          catering to diverse user preferences and accessibility needs.
        </p>
        
        <div className="mt-6 p-4 rounded-lg bg-gray-50 border-l-4 border-blue-500">
          <p className="text-gray-700 italic">
            "The best design is not just about aesthetics, but about creating meaningful 
            experiences that adapt to user needs and preferences."
          </p>
        </div>
      </div>

      {/* Technology Stack */}
      <div className={currentStyle.card}>
        <h2 className={`text-2xl font-bold mb-6 ${currentStyle.title}`}>
          Built with Modern Technology
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 rounded-lg bg-blue-50 border border-blue-200">
            <div className="text-blue-600 font-bold">React</div>
          </div>
          <div className="text-center p-4 rounded-lg bg-yellow-50 border border-yellow-200">
            <div className="text-yellow-600 font-bold">TypeScript</div>
          </div>
          <div className="text-center p-4 rounded-lg bg-purple-50 border border-purple-200">
            <div className="text-purple-600 font-bold">Tailwind CSS</div>
          </div>
          <div className="text-center p-4 rounded-lg bg-green-50 border border-green-200">
            <div className="text-green-600 font-bold">SOLID Principles</div>
          </div>
        </div>
      </div>
    </div>
  );
}; 