import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Clock, ChefHat } from 'lucide-react';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-content">
          <div className="hero-text">
            <h1>Make Good Food a <span className="highlight">Habit</span></h1>
            <p>
              Experience culinary excellence with our curated menu of exquisite dishes. 
              Fresh ingredients, masterful preparation, and unforgettable flavors.
            </p>
            <div className="hero-actions">
              <Link to="/menu" className="btn btn-primary">Explore Menu <ArrowRight size={18} /></Link>
              <Link to="/reservations" className="btn btn-outline">Book a Table</Link>
            </div>
          </div>
          <div className="hero-image">
            {/* Using a placeholder aesthetic div instead of real image to prevent broken links */}
            <div className="image-placeholder">
              <ChefHat size={80} color="var(--bg-secondary)" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section container">
        <div className="feature-card">
          <Star className="feature-icon" />
          <h3>Premium Quality</h3>
          <p>We source only the finest ingredients for our dishes.</p>
        </div>
        <div className="feature-card">
          <Clock className="feature-icon" />
          <h3>Fast Delivery</h3>
          <p>Get your favorite meals delivered hot and fresh.</p>
        </div>
        <div className="feature-card">
          <ChefHat className="feature-icon" />
          <h3>Master Chefs</h3>
          <p>Our culinary team brings years of expert experience.</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
