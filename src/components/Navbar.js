import React from 'react';
import { NavLink } from 'react-router-dom';
import './navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <NavLink to="/" className="nav-logo">
        AutoEvolution
      </NavLink>
      <ul className="nav-menu">
        <li className="nav-item">
          <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Home
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/eras" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            The Eras
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/iconic-cars" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Iconic Cars
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/about" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            About
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;