import React from 'react';
import { ShoppingCart } from 'lucide-react';

/**
 * ProductCard Component
 * Displays a single product with styling, image zoom, category tag, and price.
 */
const ProductCard = ({ product }) => {
  const { name, price, description, category, image } = product;

  // Format currency
  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price);

  return (
    <article className="product-card" id={`product-${product._id}`}>
      {/* Category Overlay Tag */}
      <span className="category-tag">{category}</span>

      {/* Image with zoom on card hover */}
      <div className="card-image-wrapper">
        <img
          src={image || 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600'}
          alt={name}
          className="product-image"
          loading="lazy"
        />
      </div>

      <div className="card-body">
        {/* Product Name */}
        <h3 className="product-name" title={name}>
          {name}
        </h3>

        {/* Product Description */}
        <p className="product-description" title={description}>
          {description}
        </p>

        {/* Card Footer (Price and CTA) */}
        <div className="card-footer">
          <div className="price-box">
            <span className="price-label">Price</span>
            <span className="product-price">{formattedPrice}</span>
          </div>

          <button
            className="buy-btn"
            onClick={() => alert(`Added "${name}" to cart (mock action)`)}
            aria-label={`Buy ${name}`}
          >
            <ShoppingCart size={16} />
            <span>Add to Cart</span>
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
