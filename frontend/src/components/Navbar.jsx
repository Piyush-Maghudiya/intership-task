import React from 'react';
import { ShoppingBag, Sun, Moon, Server } from 'lucide-react';

/**
 * Navbar Component
 * Offers a premium glassmorphism navbar with a theme toggle and brand presentation.
 */
const Navbar = ({ theme, toggleTheme, productsCount }) => {
  return (
    <nav className="navbar" id="app-navbar">
      <div className="navbar-container">
        <a href="/" className="navbar-brand" id="brand-logo">
          <ShoppingBag size={26} />
          <span>SwiftCart</span>
        </a>

        <div className="navbar-actions">
          {productsCount !== undefined && (
            <div className="navbar-badge" title="MERN Backend connection established">
              <Server size={14} />
              <span>{productsCount} Items Loaded</span>
            </div>
          )}

          <button
            onClick={toggleTheme}
            className="theme-toggle-btn"
            id="theme-toggle-button"
            aria-label="Toggle Dark/Light Mode"
            title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
