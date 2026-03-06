import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import './Wishlist.css';

function Wishlist({ setPage }) {
  const { wishlist, removeFromWishlist, addToCart } = useContext(AppContext);

  const handleAddToCart = (product) => {
    addToCart(product);
    alert(`${product.name} added to cart!`);
  };

  return (
    <div className="wishlist-container">
      <div className="wishlist-header">
        <button onClick={() => setPage('home')} className="back-btn">← Back</button>
        <h1>❤️ My Wishlist</h1>
      </div>

      {wishlist.length === 0 ? (
        <div className="empty-wishlist">
          <p>Your wishlist is empty</p>
          <button onClick={() => setPage('home')} className="continue-btn">Continue Shopping</button>
        </div>
      ) : (
        <div className="wishlist-items">
          {wishlist.map(product => (
            <div key={product.id} className="wishlist-item">
              <div className="item-image">{product.image}</div>
              <div className="item-info">
                <h3>{product.name}</h3>
                <p className="description">{product.description}</p>
                <p className="price">${product.price}</p>
              </div>
              <div className="item-actions">
                <button 
                  className="add-cart-btn"
                  onClick={() => handleAddToCart(product)}
                >
                  Add to Cart
                </button>
                <button 
                  className="remove-btn"
                  onClick={() => removeFromWishlist(product.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Wishlist;
