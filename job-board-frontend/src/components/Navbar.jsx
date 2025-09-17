import React, { useState, useEffect, useRef } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import './Navbar.css';

function Navbar() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const handleLogout = () => {
    logout();
    navigate('/');
    setDropdownOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [dropdownRef]);

  const getFirstName = (name) => name ? name.split(' ')[0] : '';

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <NavLink to="/" className="navbar-logo">
          JobBoard
        </NavLink>
        <ul className="nav-menu">
          <li className="nav-item">
            <NavLink to="/" className="nav-links" end>Home</NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/jobs" className="nav-links">Jobs</NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/about" className="nav-links">About Us</NavLink>
          </li>

          {currentUser ? (
            <li className="nav-item" ref={dropdownRef}>
              <div className="profile-section" onClick={() => setDropdownOpen(!dropdownOpen)}>
                {currentUser.photoURL ? (
                  <img src={currentUser.photoURL} alt="Profile" className="profile-avatar" />
                ) : (
                  <div className="profile-avatar-placeholder">
                    {getFirstName(currentUser.name).charAt(0).toUpperCase()}
                  </div>
                )}
                <span className="profile-name">{getFirstName(currentUser.name)}</span>
              </div>

              <div className={`profile-dropdown ${dropdownOpen ? 'show' : ''}`}>
                <NavLink to="/profile" className="dropdown-item" onClick={() => setDropdownOpen(false)}>
                  My Profile
                </NavLink>
                {/* Conditionally render Admin Dashboard link */}
                {currentUser.role === 'admin' && (
                  <NavLink to="/admin" className="dropdown-item" onClick={() => setDropdownOpen(false)}>
                    Admin Dashboard
                  </NavLink>
                )}
                <button onClick={handleLogout} className="dropdown-item">
                  Logout
                </button>
              </div>
            </li>
          ) : (
            <>
              <li className="nav-item">
                <NavLink to="/login" className="nav-links">Login</NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/signup" className="nav-links-button">Sign Up</NavLink>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;