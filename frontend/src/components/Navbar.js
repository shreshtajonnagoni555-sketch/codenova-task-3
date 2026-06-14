/**
 * Navbar Component
 * Navigation bar with application title
 */

import React from 'react';
import '../styles/Navbar.css';

const Navbar = ({ totalTasks, completedTasks, pendingTasks }) => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <h1 className="navbar-title">📝 Task Manager</h1>
          <p className="navbar-subtitle">Organize your tasks efficiently</p>
        </div>

        <div className="navbar-stats">
          <div className="stat-item">
            <span className="stat-label">Total:</span>
            <span className="stat-value">{totalTasks}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Completed:</span>
            <span className="stat-value completed">{completedTasks}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Pending:</span>
            <span className="stat-value pending">{pendingTasks}</span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
