/**
 * Home (Shop) Page Component
 * 
 * Main shopping page featuring:
 * - Navigation bar with search and links
 * - Hero section with stats
 * - Filter buttons (all/premium products)
 * - Products grid with card components
 * - Promotional cards
 * - Footer
 */

import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import ProductCard from '../components/ProductCard';
import './Home.css';

function Home({ setPage, setIsLoggedIn }) {
  // Get products and cart data from global state
  const { products, cart, wishlist } = useContext(AppContext);
  
  // Track current filter selection
  const [activeFilter, setActiveFilter] = useState('all');

  // Filter products based on selected filter
  // 'all' = show all, 'premium' = show products over $500
  const filteredProducts = activeFilter === 'all' ? products : products.filter(p => p.price > 500);

  return (
    <div className="home">
      <header className="navbar">
        <div className="navbar-content">
          <div className="logo">
            <span className="logo-icon">🛍️</span>
            <span className="logo-text">EcoStore</span>
          </div>
          
          <div className="search-bar">
            <input type="text" placeholder="Search products..." />
            <button className="search-btn">🔍</button>
          </div>

          <div className="navbar-links">
            <button onClick={() => setPage('home')} className="nav-btn active">
              Home
            </button>
            <button onClick={() => setPage('wishlist')} className="nav-btn">
              <span className="nav-icon">❤️</span>
              <span className="nav-label">Wishlist</span>
              {wishlist.length > 0 && <span className="badge">{wishlist.length}</span>}
            </button>
            <button onClick={() => setPage('cart')} className="nav-btn">
              <span className="nav-icon">🛒</span>
              <span className="nav-label">Cart</span>
              {cart.length > 0 && <span className="badge">{cart.length}</span>}
            </button>
            <button onClick={() => setPage('profile')} className="nav-btn">
              👤 Profile
            </button>
            <button onClick={() => setIsLoggedIn(false)} className="logout-btn">
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Welcome to <span className="gradient-text">EcoStore</span>
          </h1>
          <p className="hero-subtitle">Discover amazing tech products with exclusive deals</p>
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">{products.length}</span>
              <span className="stat-label">Products</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">4.8★</span>
              <span className="stat-label">Rating</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">10K+</span>
              <span className="stat-label">Happy Customers</span>
            </div>
          </div>
        </div>
      </div>

      <div className="filter-section">
        <div className="filter-wrapper">
          <button 
            className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
            onClick={() => setActiveFilter('all')}
          >
            All Products
          </button>
          <button 
            className={`filter-btn ${activeFilter === 'premium' ? 'active' : ''}`}
            onClick={() => setActiveFilter('premium')}
          >
            Premium Items
          </button>
          <span className="product-count">{filteredProducts.length} products</span>
        </div>
      </div>

      <div className="home-content">
        <h2 className="section-title">
          <span>Featured Products</span>
          <div className="title-underline"></div>
        </h2>
        
        <div className="products-grid">
          {filteredProducts.map((product, index) => (
            <div key={product.id} className="product-wrapper" style={{ animationDelay: `${index * 0.05}s` }}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>

      <div className="promo-section">
        <div className="promo-card promo-1">
          <h3>Summer Sale</h3>
          <p>Up to 50% OFF</p>
          <button>Shop Now</button>
        </div>
        <div className="promo-card promo-2">
          <h3>Free Shipping</h3>
          <p>On orders over $100</p>
          <button>Learn More</button>
        </div>
        <div className="promo-card promo-3">
          <h3>Easy Returns</h3>
          <p>30-day guarantee</p>
          <button>Details</button>
        </div>
      </div>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>About Us</h4>
            <p>Your trusted source for premium tech products</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#products">Products</a></li>
              <li><a href="#support">Support</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contact</h4>
            <p>Email: support@ecostore.com</p>
            <p>Phone: 1-800-SHOP</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 EcoStore. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default Home;
