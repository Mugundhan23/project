/**
 * Global State Management Context
 * 
 * Manages:
 * - User authentication state
 * - Shopping cart items with quantities
 * - Wishlist (favorite items)
 * - All products data
 * 
 * Provides functions for:
 * - Adding/removing items from cart
 * - Managing wishlist
 * - Calculating totals
 */

import React, { createContext, useState } from 'react';

// Create context for global state
export const AppContext = createContext();

/**
 * AppProvider Component
 * Wraps the app and provides global state to all components
 */
export const AppProvider = ({ children }) => {
  // State: Currently logged in user
  const [user, setUser] = useState(null);
  
  // State: Items in shopping cart
  const [cart, setCart] = useState([]);
  
  // State: Items in wishlist
  const [wishlist, setWishlist] = useState([]);

  const products = [
    { id: 1, name: 'Pro Laptop', price: 1299, image: '💻', description: 'High performance laptop with RTX 4090', rating: 4.8, reviews: 245 },
    { id: 2, name: 'iPhone 15 Pro', price: 999, image: '📱', description: 'Latest 5G smartphone with A17 Pro chip', rating: 4.9, reviews: 512 },
    { id: 3, name: 'Sony Headphones', price: 349, image: '🎧', description: 'Premium noise canceling headphones', rating: 4.7, reviews: 189 },
    { id: 4, name: 'Apple Watch Ultra', price: 799, image: '⌚', description: 'Ultimate fitness tracking watch', rating: 4.8, reviews: 367 },
    { id: 5, name: 'Canon Pro Camera', price: 1499, image: '📷', description: 'Professional 4K video camera', rating: 4.9, reviews: 423 },
    { id: 6, name: 'iPad Pro', price: 1199, image: '📱', description: '12.9" Liquid Retina display tablet', rating: 4.8, reviews: 298 },
    { id: 7, name: 'Gaming Console', price: 499, image: '🎮', description: 'Next-gen gaming experience', rating: 4.7, reviews: 156 },
    { id: 8, name: 'Wireless Speaker', price: 199, image: '🔊', description: 'Premium sound quality speaker', rating: 4.6, reviews: 234 },
    { id: 9, name: 'Smart TV', price: 899, image: '📺', description: '65" 4K Ultra HD Smart TV', rating: 4.8, reviews: 312 },
    { id: 10, name: 'Drone Pro', price: 1799, image: '🚁', description: '8K camera drone with AI tracking', rating: 4.9, reviews: 289 },
    { id: 11, name: 'Keyboard Mech', price: 249, image: '⌨️', description: 'RGB mechanical gaming keyboard', rating: 4.7, reviews: 267 },
    { id: 12, name: 'Mouse Gaming', price: 129, image: '🖱️', description: '16000 DPI wireless gaming mouse', rating: 4.6, reviews: 178 },
  ];

  /**
   * Add product to cart
   * If product already exists, increment quantity
   * Otherwise, add new product with quantity 1
   */
  const addToCart = (product) => {
    const existing = cart.find(p => p.id === product.id);
    if (existing) {
      // Product exists, increase quantity
      setCart(cart.map(p => p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p));
    } else {
      // New product, add with quantity 1
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  /**
   * Remove product from cart by ID
   */
  const removeFromCart = (productId) => {
    setCart(cart.filter(p => p.id !== productId));
  };

  /**
   * Add product to wishlist if not already there
   */
  const addToWishlist = (product) => {
    if (!wishlist.find(p => p.id === product.id)) {
      setWishlist([...wishlist, product]);
    }
  };

  /**
   * Remove product from wishlist by ID
   */
  const removeFromWishlist = (productId) => {
    setWishlist(wishlist.filter(p => p.id !== productId));
  };

  /**
   * Calculate total price of all items in cart
   * Includes quantity multiplier
   */
  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  return (
    <AppContext.Provider value={{
      user,
      setUser,
      cart,
      setCart,
      wishlist,
      removeFromWishlist,
      products,
      addToCart,
      removeFromCart,
      addToWishlist,
      getTotalPrice,
    }}>
      {children}
    </AppContext.Provider>
  );
};
