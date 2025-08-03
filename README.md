# Multi-Theme Switcher React App

A complete TypeScript React application demonstrating dynamic theme switching with three distinct themes, built following SOLID principles.

## 🎨 Features

### Theme System
- **Theme 1 (Minimal)**: Clean, minimal design with blue accents and simple layout
- **Theme 2 (Dark Pro)**: Premium dark theme with sidebar navigation and gold accents
- **Theme 3 (Colorful)**: Vibrant colorful theme with gradient backgrounds and playful design

### Core Features
- ✅ React Context API for theme management
- ✅ TypeScript interfaces for type safety
- ✅ localStorage persistence for theme preferences
- ✅ Smooth 300ms transition animations
- ✅ Responsive design for all device sizes
- ✅ API integration with FakeStore API
- ✅ Error boundaries and proper error handling
- ✅ SOLID principles implementation

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd multi-theme-switcher
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.tsx      # Navigation header with theme selector
│   ├── Layout.tsx      # Main layout wrapper
│   ├── Sidebar.tsx     # Sidebar for Theme 2
│   ├── ProductCard.tsx # Product display component
│   ├── ProductList.tsx # Product grid/list component
│   ├── Button.tsx      # Reusable button component
│   ├── LoadingSpinner.tsx # Loading indicator
│   └── ErrorBoundary.tsx # Error handling component
├── pages/              # Page components
│   ├── Home.tsx        # Product showcase page
│   ├── About.tsx       # Company information page
│   └── Contact.tsx     # Contact form page
├── contexts/           # React contexts
│   └── ThemeContext.tsx # Theme management context
├── hooks/              # Custom React hooks
│   └── useProducts.ts  # Product data fetching hook
├── types/              # TypeScript interfaces
│   └── index.ts        # All type definitions
├── App.tsx             # Main application component
└── main.tsx           # Application entry point
```

## 🎯 SOLID Principles Implementation

### Single Responsibility Principle (SRP)
- Each component has a single, well-defined responsibility
- ThemeContext handles only theme management
- useProducts hook handles only data fetching
- Components are focused on their specific UI concerns

### Open/Closed Principle (OCP)
- Theme system is extensible without modifying existing code
- New themes can be added by extending the THEMES configuration
- Component props interfaces allow for extension

### Liskov Substitution Principle (LSP)
- All components follow consistent interfaces
- Props interfaces ensure type compatibility
- Theme configurations follow the same structure

### Interface Segregation Principle (ISP)
- Small, focused interfaces for different concerns
- ButtonProps, ProductCardProps, etc. are specific to their use cases
- No forced dependencies on unused interface members

### Dependency Inversion Principle (DIP)
- Components depend on abstractions (interfaces) not concrete implementations
- useTheme hook provides theme abstraction
- Error boundaries depend on error interfaces

## 🎨 Theme Specifications

### Theme 1: Minimal
- **Colors**: Light background (#ffffff), gray text (#374151), blue accents (#3b82f6)
- **Typography**: Sans-serif fonts (system fonts)
- **Layout**: Clean single-column layout, minimal spacing
- **Structure**: Simple linear content flow

### Theme 2: Dark Pro
- **Colors**: Dark background (#111827), white text (#ffffff), gold accents (#f59e0b)
- **Typography**: Bold serif fonts (Georgia, Times New Roman)
- **Layout**: Sidebar navigation layout with main content area
- **Structure**: Two-column layout with left sidebar

### Theme 3: Colorful
- **Colors**: Vibrant gradients (purple to pink), bright accents
- **Typography**: Pacifico Google Font
- **Layout**: Card-based grid system (CSS Grid)
- **Structure**: Grid layout with colorful cards

## 🔧 Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (not recommended)

## 🌐 API Integration

The app integrates with the [FakeStore API](https://fakestoreapi.com/) to display real product data. The API provides:

- Product information (title, price, description, image)
- Category filtering
- Rating and review data
- Error handling for network issues

## 📱 Responsive Design

The application is fully responsive and works on:
- Mobile phones (320px+)
- Tablets (768px+)
- Desktops (1024px+)

All themes adapt their layouts appropriately for different screen sizes.

## 🔒 Security & Performance

- Input sanitization for form data
- Proper error boundaries for graceful error handling
- React.memo for expensive components
- HTTPS for all external requests
- Optimized theme transitions

## 🎭 Animation Requirements

- Theme transition animations (300ms duration)
- Hover effects on interactive elements
- Loading animations
- Smooth sidebar slide animations for Theme 2
- Card hover effects for Theme 3

## 🧪 Testing Considerations

- Theme persistence across page reloads
- All responsive breakpoints
- API error handling
- Keyboard navigation
- Theme switching animations

## 📦 Dependencies

- **React**: 18.x
- **TypeScript**: 5.x
- **React Router**: 6.x
- **Tailwind CSS**: 3.x
- **PostCSS**: 8.x
- **Autoprefixer**: 10.x

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes following SOLID principles
4. Add tests for new functionality
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- [FakeStore API](https://fakestoreapi.com/) for product data
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [React Router](https://reactrouter.com/) for navigation
- [Google Fonts](https://fonts.google.com/) for typography
