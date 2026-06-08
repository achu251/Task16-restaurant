import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="container" style={{ textAlign: 'center', padding: '100px 0' }}>
      <h1 style={{ fontSize: '4rem', color: 'var(--accent-color)' }}>404</h1>
      <h2 style={{ marginBottom: '20px' }}>Page Not Found</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '30px' }}>
        The page you are looking for doesn't exist or has been moved.
      </p>
      <Link to="/" className="btn">Back to Home</Link>
    </div>
  );
};

export default NotFound;
