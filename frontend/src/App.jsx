import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';

/**
 * App Root Component
 * Handles global theme state (Dark/Light mode) and connects Navbar and page views.
 */
function App() {
  const [theme, setTheme] = useState(() => {
    // Initial theme preference check (localStorage or system)
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) return savedTheme;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  const [productsCount, setProductsCount] = useState(0);

  // Sync theme with HTML root class
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className="app-container" id="app-root-layout">
      {/* Navigation bar with theme toggler */}
      <Navbar theme={theme} toggleTheme={toggleTheme} productsCount={productsCount} />

      {/* Main content wrapper */}
      <main className="main-content">
        {/* Render Home page view with catalog list */}
        <Home setLoadedCount={setProductsCount} />
      </main>


      {/* Premium Footer */}
      <footer className="footer" id="app-footer">
        <div className="footer-container">
          <p className="footer-text">
            &copy; {new Date().getFullYear()} SwiftCart Catalog Inc. All rights reserved. MERN Stack Internship Project.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
