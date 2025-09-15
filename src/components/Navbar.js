import React from 'react';
import '../App.css';
import logo from '../assets/logo.png';

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="navbar-left">
        <img src={logo} alt="CAVOLA Logo" className="logo-img" />
      </div>

      <nav className="navbar-center">
        <a href="#about">About Us</a>
        <a href="#services">Services</a>
        <a href="#blog">Blog</a>
        <a href="#contact">Contact Us</a>
      </nav>

      <div className="navbar-right">
        <button className="green-button">Request a Quote</button>
      </div>
    </header>
  );
};

export default Navbar;
