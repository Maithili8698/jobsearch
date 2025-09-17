import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import './JobDetail.css';
import ApplicationForm from './ApplicationForm'; 

function JobDetail() {
  const [job, setJob] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const response = await fetch(`http://localhost:3001/api/jobs/${id}`);
        if (!response.ok) throw new Error('Job not found');
        const data = await response.json();
        setJob(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchJob();
  }, [id]);

  if (isLoading) return <div>Loading job details...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="job-detail-container">
      <Link to="/" className="back-link">&larr; Back to all jobs</Link>
      <div className="job-detail-header">
        <h2>{job.title}</h2>
        <h3>{job.company}</h3>
      </div>
      <p className="job-description">{job.description}</p>
      <hr />
      
      {/* 2. Place the ApplicationForm component here */}
      <ApplicationForm jobId={id} /> 
    </div>
  );
}

export default JobDetail;