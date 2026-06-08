import React from 'react';

const Footer = () => {
  return (
    <footer style={{
      backgroundColor: 'var(--bg-secondary)',
      borderTop: '1px solid var(--border-color)',
      padding: '40px 0',
      marginTop: 'auto'
    }}>
      <div className="container" style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '20px'
      }}>
        <h2 style={{ color: 'var(--accent-color)', margin: 0 }}>Habit Bites</h2>
        <p style={{ color: 'var(--text-secondary)', textAlign: 'center', maxWidth: '500px' }}>
          Experience the best culinary delights. Taste the passion, savor the moments, and make eating good food a daily habit.
        </p>
        <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
          &copy; {new Date().getFullYear()} Habit Restaurant. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
