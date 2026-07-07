import React from 'react';
import ProductList from '../components/ProductList';

const Home = ({ setLoadedCount }) => {
  return (
    <div className="home-page-view" id="home-page-view">
      <header className="hero-section" id="hero-banner">
        <h1 className="hero-title">
          Discover Premium <span>Products</span>
        </h1>
        <p className="hero-subtitle">
          Explore curated collections of premium electronics, artisanal kitchenware, designer accessories, and footwear.
        </p>
      </header>

      <ProductList setLoadedCount={setLoadedCount} />
    </div>
  );
};

export default Home;

