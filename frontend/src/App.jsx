import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';

function App() {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) return savedTheme;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  const [productsCount, setProductsCount] = useState(0);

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
      <Navbar theme={theme} toggleTheme={toggleTheme} productsCount={productsCount} />

      <main className="main-content">
        <Home setLoadedCount={setProductsCount} />
      </main>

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

