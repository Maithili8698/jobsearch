import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom'; 
import './Dashboard.css';

// A reusable "Card" component for our stats
function StatCard({ title, value, linkTo, buttonText }) {
  return (
    <div className="stat-card">
      <div className="stat-value">{value}</div>
      <div className="stat-title">{title}</div>
      <Link to={linkTo}>
        <button className="stat-button">{buttonText}</button>
      </Link>
    </div>
  );
}

function Dashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalJobs: 0,
    totalApplications: 0,
  });
  const [isLoading, setIsLoading] = useState(true);

  // This hook fetches data from the backend when the page loads
  useEffect(() => {
    const fetchStats = async () => {
      try {
        // This is the new endpoint we added to your server.js
        const response = await fetch('http://localhost:3001/api/admin/stats');
        const data = await response.json();
        setStats(data);
      } catch (error) {
        console.error("Failed to fetch dashboard stats:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (isLoading) {
    return <div>Loading Dashboard...</div>;
  }

  return (
    <div className="dashboard-container">
      <h1>Dashboard</h1>
      <div className="stats-grid">
        <StatCard title="Users Accounts" value={stats.totalUsers} linkTo="/users" buttonText="See Users" />
        <StatCard title="Products Added" value={stats.totalJobs} linkTo="/products" buttonText="See Products" />
        <StatCard title="Total Orders" value={stats.totalApplications} linkTo="/orders" buttonText="See Orders" />
        <StatCard title="Admins" value="1" linkTo="/admins" buttonText="See Admins" />
      </div>
    </div>
  );
}

export default Dashboard;