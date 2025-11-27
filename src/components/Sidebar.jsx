
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuthContext } from '../context/AuthContext';
import './Sidebar.css';

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { logout, user } = useAuthContext();

  const handleLogout = () => {
    logout();
    setIsOpen(false);
  };

  const closeSidebar = () => setIsOpen(false);

  return (
    <>
      {/* Hamburger Menu Button */}
      <button
        className="hamburger-btn"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {/* Overlay when sidebar is open */}
      {isOpen && (
        <div className="sidebar-overlay" onClick={closeSidebar}></div>
      )}

      {/* Sidebar Menu */}
      <nav className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h2>Menu</h2>
          <button
            className="close-btn"
            onClick={closeSidebar}
            aria-label="Close menu"
          >
            ✕
          </button>
        </div>

        <ul className="sidebar-menu">
          <li>
            <Link to="/" onClick={closeSidebar}>
              🏠 Home
            </Link>
          </li>
          <li>
            <Link to="/lobby" onClick={closeSidebar}>
              🎮 Lobby
            </Link>
          </li>
          <li>
            <a href="#help" onClick={closeSidebar}>
              ❓ Help
            </a>
          </li>
          <li>
            <a href="#settings" onClick={closeSidebar}>
              ⚙️ Settings
            </a>
          </li>
        </ul>

        <div className="sidebar-footer">
          {user && (
            <div className="user-info">
              <p>{user.displayName || 'User'}</p>
              <p className="user-email">{user.email}</p>
            </div>
          )}
          <button className="btn btn-dark" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </nav>
    </>
  );
};

export default Sidebar;