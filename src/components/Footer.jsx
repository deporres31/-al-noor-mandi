import { RESTAURANT_INFO } from '../data/siteData';
import './Footer.css';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer({ onNavigateAdmin }) {
  const year = CURRENT_YEAR;

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <h2 className="footer-logo">{RESTAURANT_INFO.name}</h2>
          <p className="footer-tagline">
            Authentic Yemeni &amp; Arabian Mandi slow-smoked to perfection. Crafted with heritage
            spices, saffron basmati, and warm hospitality.
          </p>
        </div>

        <div className="footer-col">
          <h3 className="footer-heading">Quick Links</h3>
          <ul className="footer-links">
            <li>
              <a href="#home">Home</a>
            </li>
            <li>
              <a href="#menu">Menu</a>
            </li>
            <li>
              <a href="#track-order">Track Order</a>
            </li>
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#gallery">Gallery</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
            <li>
              <a
                href="/admin"
                onClick={(e) => {
                  if (onNavigateAdmin) {
                    e.preventDefault();
                    onNavigateAdmin();
                  }
                }}
              >
                Admin Demo
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h3 className="footer-heading">Follow Us (Demo)</h3>
          <div className="social-links">
            <a href="#contact" className="social-pill" aria-label="Instagram placeholder">
              Instagram
            </a>
            <a href="#contact" className="social-pill" aria-label="Facebook placeholder">
              Facebook
            </a>
            <a href="#contact" className="social-pill" aria-label="YouTube placeholder">
              YouTube
            </a>
          </div>
          <p className="footer-note">Fictional restaurant concept for portfolio showcase.</p>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© {year} {RESTAURANT_INFO.name}. All rights reserved. (Demonstration Site)</p>
      </div>
    </footer>
  );
}
