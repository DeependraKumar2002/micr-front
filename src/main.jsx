// Enables additional checks and warnings for React components during development
import { StrictMode } from 'react';

// React 18+ root API for rendering the application
import { createRoot } from 'react-dom/client';

// Global styles for the application
import './index.css';

// Main App component (holds all routes and layout)
import App from './App.jsx';

// Slick Carousel CSS for sliders used in components like HeroCarousel
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Create root and render the App inside React.StrictMode for better dev practices
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
