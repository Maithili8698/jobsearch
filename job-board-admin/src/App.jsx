import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import AdminLogin from './components/AdminLogin';
import Dashboard from './components/Dashboard';
import Users from './components/Users';

function App() {
  return (
    <div className="admin-app">
      <header className="admin-header">
        <h1 className="header-title">AdminPanel</h1>
        <nav className="header-nav">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/products">Products</Link>
          <Link to="/users">Users</Link>
          <Link to="/admins">Admins</Link>
        </nav>
      </header>

      <main className="admin-main-content">
        <Routes>
          <Route path="/" element={<AdminLogin />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/users" element={<Users />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;