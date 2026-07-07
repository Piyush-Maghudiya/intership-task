import React, { useState, useEffect } from 'react';
import { getProducts } from '../services/api';
import ProductCard from './ProductCard';
import { Search, AlertTriangle, RefreshCw, SlidersHorizontal, Inbox } from 'lucide-react';

/**
 * ProductList Component
 * Fetches products from Express API, handles filters, sorting, search, skeletons, and error retry state.
 */
const ProductList = ({ setLoadedCount }) => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filter and sort states
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('default');

  // Load products from API
  const fetchProductData = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getProducts();
      // Inspect api.js format: { status: 'success', results: X, data: { products } }
      const fetchedProducts = response?.data?.products || response || [];
      
      setProducts(fetchedProducts);
      setFilteredProducts(fetchedProducts);
      if (setLoadedCount) {
        setLoadedCount(fetchedProducts.length);
      }
    } catch (err) {
      setError(err || 'Failed to connect to backend server. Please check MongoDB and Express.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProductData();
  }, []);

  // Filter and sort products when states change
  useEffect(() => {
    let result = [...products];

    // 1) Category Filter
    if (selectedCategory !== 'All') {
      result = result.filter(
        (product) => product.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    // 2) Search Text Filter (Name or Description match)
    if (searchTerm.trim() !== '') {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        (product) =>
          product.name.toLowerCase().includes(term) ||
          product.description.toLowerCase().includes(term) ||
          product.category.toLowerCase().includes(term)
      );
    }

    // 3) Sorting
    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'name-asc') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    setFilteredProducts(result);
  }, [products, searchTerm, selectedCategory, sortBy]);

  // Extract unique categories for filter pills
  const categories = ['All', ...new Set(products.map((p) => p.category))];

  // Render Skeletons during Loading
  if (loading) {
    return (
      <div className="catalog-loading" id="catalog-loading-section">
        {/* Search & filters skeleton */}
        <div className="controls-container shimmer">
          <div className="skeleton-text" style={{ width: '40%', height: '38px', borderRadius: '8px' }}></div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <div className="skeleton-text" style={{ width: '80px', height: '30px', borderRadius: '20px' }}></div>
            <div className="skeleton-text" style={{ width: '80px', height: '30px', borderRadius: '20px' }}></div>
            <div className="skeleton-text" style={{ width: '80px', height: '30px', borderRadius: '20px' }}></div>
          </div>
        </div>
        
        {/* Products Grid Skeletons */}
        <div className="product-grid">
          {[...Array(6)].map((_, index) => (
            <div key={index} className="skeleton-card">
              <div className="skeleton-image shimmer"></div>
              <div className="skeleton-text skeleton-title shimmer"></div>
              <div className="skeleton-text skeleton-desc shimmer"></div>
              <div className="skeleton-text skeleton-desc-2 shimmer"></div>
              <div className="skeleton-footer">
                <div className="skeleton-text shimmer" style={{ width: '30%', height: '24px' }}></div>
                <div className="skeleton-text shimmer" style={{ width: '35%', height: '36px', borderRadius: '8px' }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Render Error state
  if (error) {
    return (
      <div className="error-container" id="catalog-error-section">
        <div className="error-icon-wrapper">
          <AlertTriangle size={32} />
        </div>
        <h2 className="error-title">Unable to Connect</h2>
        <p className="error-message">{error}</p>
        <button className="retry-btn" onClick={fetchProductData} id="error-retry-button">
          <RefreshCw size={16} />
          <span>Retry Connection</span>
        </button>
      </div>
    );
  }

  return (
    <div className="product-list-wrapper" id="product-list-section">
      {/* 1) Search and Filters Panel */}
      <div className="controls-container" id="catalog-filters">
        <div className="search-bar-wrapper">
          <Search className="search-icon" size={20} />
          <input
            type="text"
            placeholder="Search by product name, category, or description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
            id="product-search-input"
          />
        </div>

        <div className="filter-row">
          {/* Category Chip Selector */}
          <div className="categories-container" id="category-filter-chips">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`category-chip ${selectedCategory === cat ? 'active' : ''}`}
                id={`category-chip-${cat.replace(/\s+/g, '-').toLowerCase()}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sort Selector */}
          <div className="sort-select-wrapper">
            <SlidersHorizontal size={16} className="sort-label-icon" style={{ color: 'var(--text-secondary)' }} />
            <label htmlFor="product-sort" className="sort-label">Sort By:</label>
            <select
              id="product-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-select"
            >
              <option value="default">Default</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A-Z</option>
            </select>
          </div>
        </div>

        {/* Stats Row */}
        <div className="results-stats">
          Showing {filteredProducts.length} of {products.length} products
        </div>
      </div>

      {/* 2) Products Grid */}
      {filteredProducts.length > 0 ? (
        <div className="product-grid" id="product-items-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="empty-state-container" id="catalog-empty-state">
          <div className="empty-icon-wrapper">
            <Inbox size={48} />
          </div>
          <h3 className="empty-title">No Products Found</h3>
          <p className="empty-desc">
            We couldn't find any items matching your search or filters. Try altering your terms or selected category.
          </p>
        </div>
      )}
    </div>
  );
};

export default ProductList;
