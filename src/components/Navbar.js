import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaPlane, FaBars, FaTimes } from 'react-icons/fa';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <FaPlane className="logo-icon" />
          TravelPlanner
        </Link>

        <div className="menu-icon" onClick={toggleMenu}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>

        <ul className={isOpen ? 'nav-menu active' : 'nav-menu'}>
          <li className="nav-item">
            <Link to="/" className="nav-link" onClick={() => setIsOpen(false)}>
              Home
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/dashboard" className="nav-link" onClick={() => setIsOpen(false)}>
              My Trips
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/create" className="nav-link nav-link-btn" onClick={() => setIsOpen(false)}>
              Create Trip
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
