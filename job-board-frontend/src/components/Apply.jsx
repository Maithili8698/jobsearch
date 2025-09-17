import React from 'react';
import { useParams, Link } from 'react-router-dom';
import ApplicationForm from './ApplicationForm'; 
import './Apply.css';

function Apply() {
  const { id } = useParams();
  
  return (
    <div className="apply-page-container">
      <div className="apply-form-wrapper">
        <Link to={`/jobs/${id}`} className="back-link">&larr; Back to Job Details</Link>
        <ApplicationForm jobId={id} />
      </div>
    </div>
  );
}

export default Apply;