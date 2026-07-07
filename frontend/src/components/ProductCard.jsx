import React from 'react';
import { ShoppingCart } from 'lucide-react';

const ProductCard = ({ product }) => {
  const { name, price, description, category, image } = product;

  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price);

  return (
    <article className="product-card" id={`product-${product._id}`}>
      <span className="category-tag">{category}</span>

      <div className="card-image-wrapper">
        <img
          src={image || 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600'}
          alt={name}
          className="product-image"
          loading="lazy"
        />
      </div>

      <div className="card-body">
        <h3 className="product-name" title={name}>
          {name}
        </h3>

        <p className="product-description" title={description}>
          {description}
        </p>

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

