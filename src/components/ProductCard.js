/**
 * ProductCard Component
 * 
 * Displays a single product with:
 * - Product image, name, description
 * - Star ratings and review count
 * - Price with discount badge
 * - Quantity selector
 * - Add to cart button with animation
 * - Wishlist toggle button
 */

import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import './ProductCard.css';

function ProductCard({ product }) {
  // Get cart and wishlist functions from global state
  const { addToCart, addToWishlist, wishlist, removeFromWishlist } = useContext(AppContext);
  
  // Track if item was just added (for animation)
  const [isAdded, setIsAdded] = useState(false);
  
  // Quantity to add to cart
  const [quantity, setQuantity] = useState(1);
  
  // Check if product is in wishlist
  const isInWishlist = wishlist.find(p => p.id === product.id);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1000);
    setQuantity(1);
  };

  const handleWishlist = () => {
    if (isInWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const renderStars = (rating) => {
    return '⭐'.repeat(Math.floor(rating));
  };

  return (
    <div className="product-card-wrapper">
      <div className="product-card">
        <div className="product-image-container">
          <div className="product-image">{product.image}</div>
          <div className="product-badge">Hot Deal</div>
          <button
            className={`wishlist-btn-card ${isInWishlist ? 'active' : ''}`}
            onClick={handleWishlist}
          >
            {isInWishlist ? '❤️' : '🤍'}
          </button>
        </div>

        <div className="product-content">
          <h3 className="product-title">{product.name}</h3>
          <p className="product-description">{product.description}</p>
          
          <div className="product-rating">
            <div className="stars">{renderStars(product.rating)}</div>
            <span className="rating-number">{product.rating}</span>
            <span className="reviews">({product.reviews} reviews)</span>
          </div>

          <div className="product-price">
            <span className="price">${product.price}</span>
            <span className="discount">-15%</span>
          </div>

          <div className="quantity-selector">
            <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
            <input type="number" value={quantity} onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))} />
            <button onClick={() => setQuantity(quantity + 1)}>+</button>
          </div>

          <button 
            className={`add-to-cart-btn ${isAdded ? 'added' : ''}`}
            onClick={handleAddToCart}
          >
            {isAdded ? (
              <>
                <span className="check">✓</span> Added!
              </>
            ) : (
              <>
                <span className="cart-icon">🛒</span> Add to Cart
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
