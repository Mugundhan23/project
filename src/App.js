/**
 * Main App Component
 * 
 * This is the root component that handles:
 * - User authentication (login/logout)
 * - Page routing (home, cart, wishlist, profile, payment)
 * - Global state management via AppProvider
 * 
 * Structure:
 * - Shows Login page if not authenticated
 * - Shows multiple pages based on 'page' state if authenticated
 */

import React, { useState } from 'react';
import { AppProvider } from './context/AppContext';
import Login from './pages/Login';
import Home from './pages/Home';
import Cart from './pages/Cart';
import Wishlist from './pages/Wishlist';
import Profile from './pages/Profile';
import Payment from './pages/Payment';
import './App.css';

function App() {
  // Track if user is logged in
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  
  // Track current page being displayed
  const [page, setPage] = useState('home');

  return (
    <AppProvider>
      <div className="App">
        {/* Show login page if not logged in */}
        {!isLoggedIn ? (
          <Login setIsLoggedIn={setIsLoggedIn} />
        ) : (
          <>
            {/* Page routing - show page based on 'page' state */}
            {page === 'home' && <Home setPage={setPage} setIsLoggedIn={setIsLoggedIn} />}
            {page === 'cart' && <Cart setPage={setPage} />}
            {page === 'wishlist' && <Wishlist setPage={setPage} />}
            {page === 'profile' && <Profile setPage={setPage} setIsLoggedIn={setIsLoggedIn} />}
            {page === 'payment' && <Payment setPage={setPage} />}
          </>
        )}
      </div>
    </AppProvider>
  );
}

export default App;
