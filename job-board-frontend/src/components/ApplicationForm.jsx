import React, { useState, useEffect } from 'react';
import './ApplicationForm.css';
import { useAuth } from '../context/AuthContext'; 

function ApplicationForm({ jobId }) {
  const { currentUser } = useAuth(); // Get the currently logged-in user

  // State for form inputs, pre-filled with user data if available
  const [name, setName] = useState(currentUser?.name || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [resume, setResume] = useState(null);
  const [message, setMessage] = useState('');

  // Effect to update form if the user logs in while on the page
  useEffect(() => {
    if (currentUser) {
      setName(currentUser.name);
      setEmail(currentUser.email);
    }
  }, [currentUser]);

  const handleFileChange = (e) => {
    setResume(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!resume) {
      setMessage('Please select a resume to upload.');
      return;
    }
    setMessage('Submitting application...');

    const formData = new FormData();
    formData.append('name', name);
    formData.append('email', email);
    formData.append('resume', resume);

    try {
      const response = await fetch(`http://localhost:3001/api/jobs/${jobId}/apply`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Application failed.');
      }
      
      setMessage('Application submitted successfully!');
      setResume(null);
      e.target.reset();
    } catch (error) {
      setMessage(`Error: ${error.message}`);
    }
  };

  return (
    <div className="application-form-container">
      <h4>Apply for this Job</h4>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Full Name</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            readOnly={!!currentUser} // Make field read-only if logged in
          />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            readOnly={!!currentUser} // Make field read-only if logged in
          />
        </div>
        <div className="form-group">
          <label htmlFor="resume">Upload Resume (PDF only)</label>
          <input
            type="file"
            id="resume"
            name="resume"
            accept="application/pdf"
            onChange={handleFileChange}
            required
          />
        </div>
        <button type="submit">Submit Application</button>
      </form>
      {message && <p className="form-message">{message}</p>}
    </div>
  );
}

export default ApplicationForm;
