import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/dashboard.css';

function Dashboard() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="dashboard">
      <nav className="navbar">
        <div className="nav-brand">Ticket System</div>
        <div className="nav-menu">
          <span className="user-info">{user.name}</span>
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </div>
      </nav>

      <div className="main-content">
        <div className="sidebar">
          <ul className="menu">
            <li>
              <a href="/dashboard">Dashboard</a>
            </li>

            {(user.role === 'Ticket Creator' || user.role === 'System Administrator') && (
              <>
                <li><a href="/tickets/create">Create Ticket</a></li>
                <li><a href="/my-tickets">My Tickets</a></li>
              </>
            )}

            {(user.role === 'Ticket Resolver' || user.role === 'System Administrator') && (
              <>
                <li><a href="/assigned-tickets">Assigned Tickets</a></li>
              </>
            )}

            {(user.role === 'System Administrator' || user.role === 'Department Manager') && (
              <>
                <li className="menu-title">Masters</li>
                <li><a href="/admin/departments">Departments</a></li>
                <li><a href="/admin/categories">Categories</a></li>
                <li><a href="/admin/subcategories">Sub-Categories</a></li>
                <li><a href="/admin/users">Users</a></li>
              </>
            )}
          </ul>
        </div>

        <div className="content-area">
          <div className="welcome-section">
            <h1>Welcome, {user.name}!</h1>
            <p>Role: {user.role}</p>
            <p>Select an option from the menu to get started.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
