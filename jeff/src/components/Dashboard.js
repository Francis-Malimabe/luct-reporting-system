import React from 'react';
import { Link, Routes, Route } from 'react-router-dom';
import Students from './Students';
import Classes from './Classes';
import Reports from './Reports';
import Profile from './Profile';

function Dashboard() {
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('user');
    window.location.href = '/';
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>📊 Welcome, {user?.role}</h2>
        <button className="btn btn-danger" onClick={handleLogout}>Logout</button>
      </div>

      <nav className="nav mb-4">
        {/* Role-based filtering */}
        {(user.role === 'lecturer' || user.role === 'pl') && (
          <Link className="nav-link" to="/students">Students</Link>
        )}
        {(user.role === 'lecturer' || user.role === 'prl') && (
          <Link className="nav-link" to="/classes">Classes</Link>
        )}
        {user.role === 'lecturer' && (
          <Link className="nav-link" to="/reports">Reports</Link>
        )}
        <Link className="nav-link" to="/profile">Edit Profile</Link>
      </nav>

      <Routes>
        {(user.role === 'lecturer' || user.role === 'pl') && (
          <Route path="/students" element={<Students />} />
        )}
        {(user.role === 'lecturer' || user.role === 'prl') && (
          <Route path="/classes" element={<Classes />} />
        )}
        {user.role === 'lecturer' && (
          <Route path="/reports" element={<Reports />} />
        )}
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </div>
  );
}

export default Dashboard;
