/**
 * Alert Component
 * Display success, error, and info messages
 */

import React, { useEffect } from 'react';
import '../styles/Alert.css';

const Alert = ({ message, type = 'info', onClose, duration = 3000 }) => {
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [message, duration, onClose]);

  if (!message) return null;

  return (
    <div className={`alert alert-${type}`}>
      <div className="alert-content">
        {type === 'success' && <span className="alert-icon">✓</span>}
        {type === 'error' && <span className="alert-icon">✕</span>}
        {type === 'info' && <span className="alert-icon">ℹ</span>}
        <span className="alert-message">{message}</span>
      </div>
      <button
        className="alert-close"
        onClick={onClose}
        aria-label="Close alert"
      >
        ✕
      </button>
    </div>
  );
};

export default Alert;
