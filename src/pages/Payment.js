/**
 * Payment & Checkout Component
 * 
 * Two-step checkout process:
 * Step 1: Delivery address input
 * Step 2: Credit card details
 * 
 * Features:
 * - Step indicator with progress
 * - Form validation
 * - Payment processing animation
 * - Order confirmation page
 * - Order ID generation
 */

import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import './Payment.css';

function Payment({ setPage }) {
  // Get cart data from global state
  const { getTotalPrice, setCart, cart } = useContext(AppContext);
  
  // Track current step in checkout (1=address, 2=payment)
  const [step, setStep] = useState(1);
  
  // Payment form data
  const [formData, setFormData] = useState({
    cardName: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
    address: '',
  });
  
  // UI states
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  
  // Generate random order ID
  const [orderId] = useState(`#ORD${Math.floor(Math.random() * 100000)}`);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePayment = (e) => {
    e.preventDefault();
    
    if (!formData.cardName || !formData.cardNumber || !formData.expiry || !formData.cvv || !formData.address) {
      alert('Please fill all fields');
      return;
    }

    setIsProcessing(true);

    setTimeout(() => {
      setOrderPlaced(true);
      setTimeout(() => {
        alert('✅ Payment successful! Order placed.');
        setCart([]);
        setPage('home');
      }, 2000);
    }, 2000);
  };

  if (orderPlaced) {
    return (
      <div className="payment-wrapper">
        <div className="confirmation-container">
          <div className="confirmation-card">
            <div className="success-icon">✓</div>
            <h1>Order Confirmed!</h1>
            <p className="confirmation-msg">Thank you for your purchase</p>
            
            <div className="order-details">
              <div className="detail-row">
                <span>Order ID</span>
                <span className="detail-value">{orderId}</span>
              </div>
              <div className="detail-row">
                <span>Total Amount</span>
                <span className="detail-value">${getTotalPrice().toFixed(2)}</span>
              </div>
              <div className="detail-row">
                <span>Items</span>
                <span className="detail-value">{cart.length} product{cart.length !== 1 ? 's' : ''}</span>
              </div>
              <div className="detail-row">
                <span>Status</span>
                <span className="detail-value status-confirmed">Confirmed</span>
              </div>
            </div>

            <div className="confirmation-info">
              <p>📧 Confirmation email has been sent to your email address</p>
              <p>📦 You will receive tracking information shortly</p>
              <p>⏱️ Estimated delivery: 3-5 business days</p>
            </div>

            <button onClick={() => setPage('home')} className="back-home-btn">
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="payment-wrapper">
      <div className="payment-container">
        <div className="payment-header">
          <button onClick={() => setPage('cart')} className="back-payment-btn">
            ← Back to Cart
          </button>
          <h1>💳 Secure Payment</h1>
        </div>

        <div className="payment-content">
          <div className="payment-form-section">
            <div className="steps-indicator">
              <div className={`step ${step === 1 ? 'active' : 'completed'}`}>
                <span>1</span>
                <label>Delivery</label>
              </div>
              <div className="step-line"></div>
              <div className={`step ${step === 2 ? 'active' : ''}`}>
                <span>2</span>
                <label>Payment</label>
              </div>
            </div>

            {step === 1 ? (
              <form onSubmit={(e) => { e.preventDefault(); setStep(2); }} className="payment-form">
                <h2>Delivery Address</h2>
                <div className="form-group">
                  <label>Full Address</label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Enter your complete delivery address"
                    rows="4"
                    required
                  ></textarea>
                </div>
                <button type="submit" className="next-btn">Next: Payment</button>
              </form>
            ) : (
              <form onSubmit={handlePayment} className="payment-form">
                <h2>Card Details</h2>

                <div className="form-group">
                  <label>Cardholder Name</label>
                  <div className="input-wrapper">
                    <span className="input-icon">👤</span>
                    <input
                      type="text"
                      name="cardName"
                      value={formData.cardName}
                      onChange={handleChange}
                      placeholder="John Doe"
                      required
                      disabled={isProcessing}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Card Number</label>
                  <div className="input-wrapper">
                    <span className="input-icon">💳</span>
                    <input
                      type="text"
                      name="cardNumber"
                      value={formData.cardNumber}
                      onChange={handleChange}
                      placeholder="1234 5678 9012 3456"
                      maxLength="19"
                      required
                      disabled={isProcessing}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Expiry Date</label>
                    <div className="input-wrapper">
                      <span className="input-icon">📅</span>
                      <input
                        type="text"
                        name="expiry"
                        value={formData.expiry}
                        onChange={handleChange}
                        placeholder="MM/YY"
                        maxLength="5"
                        required
                        disabled={isProcessing}
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>CVV</label>
                    <div className="input-wrapper">
                      <span className="input-icon">🔐</span>
                      <input
                        type="text"
                        name="cvv"
                        value={formData.cvv}
                        onChange={handleChange}
                        placeholder="123"
                        maxLength="3"
                        required
                        disabled={isProcessing}
                      />
                    </div>
                  </div>
                </div>

                <div className="security-info">
                  <p>🔒 Your payment information is secure and encrypted</p>
                </div>

                <button 
                  type="submit" 
                  className={`pay-btn ${isProcessing ? 'processing' : ''}`}
                  disabled={isProcessing}
                >
                  {isProcessing ? (
                    <>
                      <span className="spinner"></span>
                      Processing...
                    </>
                  ) : (
                    <>
                      <span>💳</span> Pay ${getTotalPrice().toFixed(2)}
                    </>
                  )}
                </button>

                <button 
                  type="button"
                  className="back-step-btn"
                  onClick={() => setStep(1)}
                  disabled={isProcessing}
                >
                  ← Back to Address
                </button>
              </form>
            )}
          </div>

          <div className="order-summary-payment">
            <div className="summary-card-payment">
              <h2>Order Summary</h2>
              
              <div className="summary-items-payment">
                {cart.map((item, index) => (
                  <div key={item.id} className="summary-item-payment" style={{ animationDelay: `${index * 0.05}s` }}>
                    <div className="summary-item-left">
                      <span className="item-emoji">{item.image}</span>
                      <div>
                        <p className="item-name">{item.name}</p>
                        <p className="item-qty">Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <span className="item-amount">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="summary-total-payment">
                <div className="total-row">
                  <span>Subtotal</span>
                  <span>${getTotalPrice().toFixed(2)}</span>
                </div>
                <div className="total-row">
                  <span>Tax</span>
                  <span>${(getTotalPrice() * 0.08).toFixed(2)}</span>
                </div>
                <div className="total-row final">
                  <span>Total</span>
                  <span>${(getTotalPrice() * 1.08).toFixed(2)}</span>
                </div>
              </div>

              <div className="trust-info">
                <p>✓ 30-day money-back guarantee</p>
                <p>✓ Secure SSL encryption</p>
                <p>✓ Free returns & exchanges</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        .spinner {
          display: inline-block;
          width: 16px;
          height: 16px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-top: 2px solid white;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
          margin-right: 8px;
        }
      `}</style>
    </div>
  );
}

export default Payment;
