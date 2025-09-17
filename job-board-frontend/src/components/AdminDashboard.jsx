import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom'; // 1. Import Link
import { useAuth } from '../context/AuthContext.jsx';
import './AdminDashboard.css';

function AdminDashboard() {
  const { currentUser } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [applications, setApplications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const adminFetch = async (url, options = {}) => {
   
  };

  useEffect(() => {
    
  }, []);

  const handleViewApplicants = async (job) => {
    
  };
  
  const handleStatusChange = async (appId, newStatus) => {
    
  };

  if (isLoading) return <div>Loading dashboard...</div>;
  if (error) return <div className="error-message">{error}</div>;

  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>
      <div className="dashboard-layout">
        <div className="job-list-panel">
          <div className="panel-header"> 
            <h2>Manage Job Postings</h2>
            <Link to="/add-job" className="add-job-button">Post a New Job</Link>
          </div>
          {jobs.map(job => (
            <div key={job._id} className="job-admin-card">
              <div className="job-info">
                <h3>{job.title}</h3>
                <p>{job.company}</p>
              </div>
              <button onClick={() => handleViewApplicants(job)}>
                View Applicants ({job.applications.length})
              </button>
            </div>
          ))}
        </div>

        <div className="applicant-panel">
          {/* ... (this section remains the same) ... */}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;