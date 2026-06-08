import React from 'react';

const About = () => {
  return (
    <div className="container" style={{ padding: '60px 0', maxWidth: '800px' }}>
      <h1 style={{ marginBottom: '30px', textAlign: 'center', color: 'var(--accent-color)' }}>About Habit</h1>
      
      <div style={{
        backgroundColor: 'var(--bg-secondary)',
        padding: '40px',
        borderRadius: '16px',
        boxShadow: 'var(--card-shadow)',
        border: '1px solid var(--border-color)'
      }}>
        <h2 style={{ marginBottom: '20px' }}>Our Story</h2>
        <p style={{ marginBottom: '20px', color: 'var(--text-secondary)', lineHeight: '1.8' }}>
          Founded in 2026, <strong>Habit</strong> started with a simple idea: making exceptional culinary experiences an everyday occurrence. We believe that eating well isn't just about sustenance; it's a lifestyle, a joy, and most importantly, a habit.
        </p>
        
        <p style={{ marginBottom: '30px', color: 'var(--text-secondary)', lineHeight: '1.8' }}>
          Our master chefs carefully curate every menu item, ensuring that each dish brings together fresh, locally-sourced ingredients and innovative cooking techniques. Whether you are craving comfort food or looking to explore exotic flavors, Habit is your destination.
        </p>

        <h2 style={{ marginBottom: '20px' }}>Our Values</h2>
        <ul style={{ listStyleType: 'disc', paddingLeft: '20px', color: 'var(--text-secondary)', lineHeight: '1.8' }}>
          <li><strong>Quality First:</strong> No compromises on the ingredients we use.</li>
          <li><strong>Sustainability:</strong> Partnering with local farmers to reduce our carbon footprint.</li>
          <li><strong>Community:</strong> Building a space where people can connect over great meals.</li>
        </ul>
      </div>
    </div>
  );
};

export default About;
