// src/components/AdvancedFooter.jsx
import React from 'react';
import './AdvancedFooter.css';

const AdvancedFooter = () => {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-left">
          <h3>FlipStudio</h3>
          <p>
            We craft digital experiences that captivate, engage, and transform. 
            From brand identity to full-stack development, we bring your vision to life.
          </p>
        </div>
        
        <div className="footer-right">
          <div className="footer-column">
            <h4>Services</h4>
            <ul className="footer-links">
              <li><a href="#branding">Brand & Identity</a></li>
              <li><a href="#uxui">UX/UI Design</a></li>
              <li><a href="#development">Web Development</a></li>
              <li><a href="#strategy">Product Strategy</a></li>
              <li><a href="#motion">Motion Design</a></li>
            </ul>
          </div>
          
          <div className="footer-column">
            <h4>Connect</h4>
            <ul className="footer-links">
              <li><a href="#work">Our Work</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#contact">Contact</a></li>
              <li><a href="#careers">Careers</a></li>
              <li><a href="#blog">Blog</a></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="footer-copyright">
            <p>© {new Date().getFullYear()} FlipStudio. All rights reserved.</p>
          </div>
          <div className="footer-social">
            <a href="#" aria-label="Instagram">Instagram</a>
            <a href="#" aria-label="LinkedIn">LinkedIn</a>
            <a href="#" aria-label="Twitter">Twitter</a>
            <a href="#" aria-label="Dribbble">Dribbble</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default AdvancedFooter;