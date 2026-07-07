import React from 'react';
import ProductList from '../components/ProductList';

/**
 * Home Page Component
 * Wraps the catalog header and the product list catalog view.
 */
const Home = ({ setLoadedCount }) => {
  return (
    <div className="home-page-view" id="home-page-view">
      {/* Modern Hero Header Banner */}
      <header className="hero-section" id="hero-banner">
        <h1 className="hero-title">
          Discover Premium <span>Products</span>
        </h1>
        <p className="hero-subtitle">
          Explore curated collections of premium electronics, artisanal kitchenware, designer accessories, and footwear.
        </p>
      </header>

      {/* Dynamic products catalog list with filters and skeletons */}
      <ProductList setLoadedCount={setLoadedCount} />
    </div>
  );
};

export default Home;
