import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './JobList.css';

function JobList() {
  const [jobs, setJobs] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await fetch('http://localhost:3001/api/jobs');
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        setJobs(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchJobs();
  }, []);

  const filteredJobs = jobs.filter(
    (job) =>
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isLoading) {
    return <div>Loading...</div>;
  }
  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div className="job-list-container">
      <div className="hero-section">
        <h2>Find Your Next Opportunity</h2>
        <p>Search for jobs from top companies.</p>
        <input
          type="text"
          placeholder="Filter by title or company..."
          className="search-bar"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="job-listings">
        {filteredJobs.length > 0 ? (
          filteredJobs.map((job) => (
            <div key={job._id} className="job-card">
              <div className="job-card-header">
                <h3>
                  <Link to={`/jobs/${job._id}`}>{job.title}</Link>
                </h3>
                <p className="job-company">{job.company}</p>
              </div>
              <div className="job-card-footer">
                <span>
                  {job.applications ? job.applications.length : 0} Applications
                </span>
              </div>
            </div>
          ))
        ) : (
          <p>No jobs found matching your criteria.</p>
        )}
      </div>
    </div>
  );
}

export default JobList;