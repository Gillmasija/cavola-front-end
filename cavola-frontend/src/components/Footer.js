import React from "react";
import "./../custom.css";

const Footer = () => {
  return (
    <footer id="contact" className="footer">
      <div className="container">
        <p>© 2025 Cavola. All rights reserved.</p>
        <div className="footer-links">
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <a href="#blog">Blog</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
