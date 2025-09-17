import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import './Profile.css';

function Profile() {
  const { currentUser, updateUser } = useAuth();
  const [formData, setFormData] = useState({
    name: currentUser?.name || '',
    phone: currentUser?.phone || '',
    photoURL: currentUser?.photoURL || '',
  });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('Saving...');
    try {
      const response = await fetch('http://localhost:3001/api/profile', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          // Here we send the user ID.
          'x-user-id': currentUser.id,
        },
        body: JSON.stringify(formData),
      });
      const updatedUser = await response.json();
      if (!response.ok) {
        throw new Error(updatedUser.message || 'Failed to update profile.');
      }
      
      updateUser(updatedUser.user); // Update the user in our global context
      setMessage('Profile saved successfully!');
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className="profile-page-container">
      <div className="profile-form-wrapper">
        <h2>My Profile</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="phone">Mobile Number</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>
          
          <button type="submit">Save Changes</button>
        </form>
        {message && <p className="form-message">{message}</p>}
      </div>
    </div>
  );
}

export default Profile;