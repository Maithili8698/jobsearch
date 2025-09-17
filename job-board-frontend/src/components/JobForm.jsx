import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx'; // 1. Import useAuth
import './JobForm.css';

function JobForm() {
  const { currentUser } = useAuth(); // 2. Get the current user
  const [formData, setFormData] = useState({
    title: '',
    company: '',
    description: '',
  });
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('Creating job post...');

    try {
      // 3. Update the fetch call to use the admin endpoint and headers
      const response = await fetch('http://localhost:3001/api/admin/jobs', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'x-user-id': currentUser.id, // This proves to the backend you're an admin
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error('Failed to create job post.');
      
      setMessage('Job posted successfully! Redirecting...');
      setTimeout(() => navigate('/admin'), 2000); // Redirect to admin dashboard
    } catch (error) {
      setMessage(`Error: ${error.message}`);
    }
  };

  return (
    <div className="job-form-container">
      <h2>Create a New Job Posting</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Job Title</label>
          <input type="text" id="title" name="title" value={formData.title} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="company">Company Name</label>
          <input type="text" id="company" name="company" value={formData.company} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="description">Job Description</label>
          <textarea id="description" name="description" value={formData.description} onChange={handleChange} rows="8" required />
        </div>
        <button type="submit">Post Job</button>
      </form>
      {message && <p className="form-message">{message}</p>}
    </div>
  );
}

export default JobForm;