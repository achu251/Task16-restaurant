import React, { useContext } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { ThemeContext } from '../context/ThemeContext';
import { Utensils, Moon, Sun, Menu as MenuIcon } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="navbar-container">
      <div className="container navbar-content">
        <Link to="/" className="navbar-logo">
          <Utensils className="logo-icon" />
          <span>Habit</span>
        </Link>

        <nav className={`navbar-links ${isMobileMenuOpen ? 'active' : ''}`}>
          <NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} onClick={() => setIsMobileMenuOpen(false)}>Home</NavLink>
          <NavLink to="/menu" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} onClick={() => setIsMobileMenuOpen(false)}>Menu</NavLink>
          <NavLink to="/reservations" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} onClick={() => setIsMobileMenuOpen(false)}>Reservations</NavLink>
          <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} onClick={() => setIsMobileMenuOpen(false)}>Dashboard</NavLink>
          <NavLink to="/about" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} onClick={() => setIsMobileMenuOpen(false)}>About</NavLink>
        </nav>

        <div className="navbar-actions">
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          <button className="mobile-menu-btn" onClick={toggleMobileMenu} aria-label="Open menu">
            <MenuIcon size={24} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
