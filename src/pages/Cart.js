/**
 * Shopping Cart Component
 * 
 * Displays cart items with:
 * - Product list with quantity controls
 * - Price calculation (subtotal, tax, shipping)
 * - Promo code input
 * - Order summary sidebar
 * - Proceed to payment button
 * - Empty cart state
 */

import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import './Cart.css';

function Cart({ setPage }) {
  // Get cart data and functions from global state
  const { cart, removeFromCart, getTotalPrice, setCart } = useContext(AppContext);
  
  // Track animation state for checkout
  const [showAnimation, setShowAnimation] = useState(false);

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert('Cart is empty!');
      return;
    }
    setShowAnimation(true);
    setTimeout(() => setPage('payment'), 500);
  };

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
    }
  };

  const subtotal = getTotalPrice();
  const shipping = subtotal > 100 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return (
    <div className="cart-wrapper">
      <div className="cart-header-section">
        <button onClick={() => setPage('home')} className="back-btn">
          <span>←</span> Back to Shopping
        </button>
        <h1>🛒 Shopping Cart</h1>
        <div className="cart-info">{cart.length} items</div>
      </div>

      {cart.length === 0 ? (
        <div className="empty-cart-section">
          <div className="empty-cart">
            <div className="empty-icon">🛍️</div>
            <h2>Your Cart is Empty</h2>
            <p>Start shopping to add items to your cart</p>
            <button onClick={() => setPage('home')} className="continue-shopping-btn">
              Continue Shopping
            </button>
          </div>
        </div>
      ) : (
        <div className="cart-content">
          <div className="cart-items-section">
            <div className="items-header">
              <h2>Order Items</h2>
              <span className="item-count">{cart.length} items</span>
            </div>

            <div className="cart-items">
              {cart.map((item, index) => (
                <div key={item.id} className="cart-item" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="item-image">{item.image}</div>
                  
                  <div className="item-details">
                    <h3>{item.name}</h3>
                    <p className="item-desc">{item.description}</p>
                    <p className="item-price">${item.price}</p>
                  </div>

                  <div className="item-quantity">
                    <div className="quantity-control">
                      <button onClick={() => handleQuantityChange(item.id, item.quantity - 1)}>−</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => handleQuantityChange(item.id, item.quantity + 1)}>+</button>
                    </div>
                  </div>

                  <div className="item-total">
                    <p className="total-price">${(item.price * item.quantity).toFixed(2)}</p>
                    <span className="unit-label">Total</span>
                  </div>

                  <button 
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    🗑️
                  </button>
                </div>
              ))}
            </div>

            <div className="discount-section">
              <input type="text" placeholder="Enter promo code" className="promo-input" />
              <button className="apply-btn">Apply Code</button>
            </div>
          </div>

          <div className="cart-summary-section">
            <div className="summary-card">
              <h2>Order Summary</h2>

              <div className="summary-row">
                <span>Subtotal</span>
                <span className="amount">${subtotal.toFixed(2)}</span>
              </div>

              <div className="summary-row">
                <span>Shipping</span>
                <span className="amount">
                  {shipping === 0 ? (
                    <span className="free-shipping">FREE</span>
                  ) : (
                    `$${shipping.toFixed(2)}`
                  )}
                </span>
              </div>

              <div className="summary-row">
                <span>Tax (8%)</span>
                <span className="amount">${tax.toFixed(2)}</span>
              </div>

              <div className="summary-divider"></div>

              <div className="summary-row total-row">
                <span>Total Amount</span>
                <span className="total-amount">${total.toFixed(2)}</span>
              </div>

              <div className="savings-info">
                {shipping === 0 ? (
                  <p>✓ You saved $9.99 on shipping</p>
                ) : (
                  <p>💡 Add ${(100 - subtotal).toFixed(2)} to get free shipping</p>
                )}
              </div>

              <button 
                className={`checkout-btn ${showAnimation ? 'processing' : ''}`}
                onClick={handleCheckout}
              >
                <span className="btn-icon">💳</span>
                Proceed to Payment
              </button>

              <button 
                className="continue-btn"
                onClick={() => setPage('home')}
              >
                Continue Shopping
              </button>

              <div className="trust-badges">
                <p>✓ Secure Checkout</p>
                <p>✓ 30-Day Returns</p>
                <p>✓ Money-Back Guarantee</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
