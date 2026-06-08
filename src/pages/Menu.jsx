import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import './Menu.css';

const Menu = () => {
  return (
    <div className="container" style={{ padding: '40px 0' }}>
      <div className="menu-header">
        <h1>Our <span className="highlight">Menu</span></h1>
        <p style={{ color: 'var(--text-secondary)' }}>Explore our delicious offerings, sorted by category.</p>
      </div>
      
      {/* Nested Routing Links */}
      <nav className="menu-categories">
        <NavLink to="/menu" end className={({ isActive }) => isActive ? 'category-btn active' : 'category-btn'}>
          All
        </NavLink>
        <NavLink to="/menu/category/Breakfast" className={({ isActive }) => isActive ? 'category-btn active' : 'category-btn'}>
          Breakfast
        </NavLink>
        <NavLink to="/menu/category/Beef" className={({ isActive }) => isActive ? 'category-btn active' : 'category-btn'}>
          Beef
        </NavLink>
        <NavLink to="/menu/category/Chicken" className={({ isActive }) => isActive ? 'category-btn active' : 'category-btn'}>
          Chicken
        </NavLink>
        <NavLink to="/menu/category/Seafood" className={({ isActive }) => isActive ? 'category-btn active' : 'category-btn'}>
          Seafood
        </NavLink>
      </nav>

      {/* Outlet renders the nested routes like MenuList */}
      <div className="menu-content">
        <Outlet />
      </div>
    </div>
  );
};

export default Menu;
