import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import './Profile.css';

function Profile({ setPage, setIsLoggedIn }) {
  const { user, cart, wishlist } = useContext(AppContext);

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  return (
    <div className="profile-container">
      <button onClick={() => setPage('home')} className="back-btn">← Back</button>

      <div className="profile-content">
        <div className="profile-card">
          <div className="profile-avatar">👤</div>
          <h1>{user?.name || 'User'}</h1>
          <p className="email">{user?.email}</p>
          
          <div className="profile-stats">
            <div className="stat">
              <h3>{cart.length}</h3>
              <p>Items in Cart</p>
            </div>
            <div className="stat">
              <h3>{wishlist.length}</h3>
              <p>Wishlist Items</p>
            </div>
          </div>

          <div className="profile-info">
            <h3>Account Information</h3>
            <div className="info-row">
              <label>Full Name</label>
              <p>{user?.name || 'Not provided'}</p>
            </div>
            <div className="info-row">
              <label>Email</label>
              <p>{user?.email}</p>
            </div>
            <div className="info-row">
              <label>Member Since</label>
              <p>March 2026</p>
            </div>
            <div className="info-row">
              <label>Account Status</label>
              <p className="status-active">✓ Active</p>
            </div>
          </div>

          <div className="profile-actions">
            <button className="edit-btn">Edit Profile</button>
            <button className="orders-btn">My Orders</button>
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          </div>
        </div>

        <div className="quick-links">
          <h3>Quick Links</h3>
          <button className="link-btn" onClick={() => setPage('home')}>🛍️ Continue Shopping</button>
          <button className="link-btn" onClick={() => setPage('wishlist')}>❤️ View Wishlist</button>
          <button className="link-btn" onClick={() => setPage('cart')}>🛒 View Cart</button>
          <button className="link-btn">📞 Contact Support</button>
        </div>
      </div>
    </div>
  );
}

export default Profile;
