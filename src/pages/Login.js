/**
 * Login Component
 * 
 * Handles user authentication with:
 * - Email input field
 * - Password input with visibility toggle
 * - Dummy authentication (password must be "password")
 * - Loading state during login
 * - Feature showcase cards
 * - Error message display
 */

import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import './Login.css';

function Login({ setIsLoggedIn }) {
  // Get setUser function from global state
  const { setUser } = useContext(AppContext);
  
  // Form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  // UI state
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate loading
    setTimeout(() => {
      if (email && password === 'password') {
        setUser({ email, name: email.split('@')[0] });
        setIsLoggedIn(true);
        setError('');
      } else {
        setError('Invalid credentials. Use any email and password: "password"');
      }
      setIsLoading(false);
    }, 800);
  };

  return (
    <div className="login-wrapper">
      <div className="login-container">
        <div className="login-card">
          <div className="login-header">
            <div className="logo-large">🛍️</div>
            <h1>EcoStore</h1>
            <p>Welcome Back</p>
          </div>

          <form onSubmit={handleLogin} className="login-form">
            <div className="form-group">
              <label>Email Address</label>
              <div className="input-wrapper">
                <span className="input-icon">📧</span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  disabled={isLoading}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Password</label>
              <div className="input-wrapper">
                <span className="input-icon">🔒</span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  disabled={isLoading}
                />
                <button
                  type="button"
                  className="toggle-password"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={isLoading}
                >
                  {showPassword ? '👁️' : '🙈'}
                </button>
              </div>
            </div>

            {error && <p className="error-message">{error}</p>}

            <div className="hint-box">
              <span className="hint-icon">💡</span>
              <span className="hint-text">Demo: Use any email + password: <strong>"password"</strong></span>
            </div>

            <button 
              type="submit" 
              className={`login-btn ${isLoading ? 'loading' : ''}`}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <span className="spinner"></span>
                  Signing in...
                </>
              ) : (
                <>
                  <span>🚀</span> Sign In
                </>
              )}
            </button>
          </form>

          <div className="login-footer">
            <p className="signup-text">
              Don't have an account? <a href="#signup">Create one</a>
            </p>
            <a href="#forgot" className="forgot-link">Forgot password?</a>
          </div>
        </div>

        <div className="login-features">
          <div className="feature-item">
            <span className="feature-icon">⚡</span>
            <h3>Fast Checkout</h3>
            <p>Complete your purchase in seconds</p>
          </div>
          <div className="feature-item">
            <span className="feature-icon">🔒</span>
            <h3>Secure Payment</h3>
            <p>Your data is encrypted and protected</p>
          </div>
          <div className="feature-item">
            <span className="feature-icon">📦</span>
            <h3>Free Shipping</h3>
            <p>On orders over $100</p>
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

export default Login;
