import { useEffect, useState } from 'react';
import { useCart } from '../context/useCart';
import CustomerNotifications from './CustomerNotifications';
import './Header.css';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: 'Track Order', href: '#track-order' },
  { label: 'About', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export default function Header({ onTrackOrder }) {
  const { itemCount, openCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = () => setMobileOpen(false);

  return (
    <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
      <div className="container header-inner">
        <a href="#home" className="brand" aria-label="Al Noor Mandi Home">
          <span className="brand-emblem" aria-hidden="true">
            <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="18" cy="18" r="16.5" stroke="currentColor" strokeWidth="1.4" />
              <path
                d="M21.5 10.5C17.2 11.2 14 14.9 14 19.3C14 23.2 16.5 26.4 20.1 27.5C14.8 27.8 10.5 23.6 10.5 18.2C10.5 13.1 14.7 9.2 19.8 9.2C20.4 9.2 21 9.3 21.5 9.5V10.5Z"
                fill="currentColor"
              />
              <circle cx="23.5" cy="15.5" r="1.6" fill="currentColor" />
            </svg>
          </span>
          <span className="brand-text">
            <span className="brand-name">Al Noor Mandi</span>
            <span className="brand-sub">Arabian Kitchen</span>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="nav-link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <CustomerNotifications onTrackOrder={onTrackOrder} />

          <button
            type="button"
            className="cart-trigger"
            onClick={openCart}
            aria-label={`Open shopping cart, ${itemCount} items`}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M6 6h15l-1.5 9h-12z" strokeLinejoin="round" />
              <path d="M6 6L5 3H2" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="9.5" cy="19.5" r="1.4" fill="currentColor" stroke="none" />
              <circle cx="17.5" cy="19.5" r="1.4" fill="currentColor" stroke="none" />
            </svg>
            <span className="cart-label">Cart</span>
            {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
          </button>

          <button
            type="button"
            className="menu-toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            <span className={`hamburger ${mobileOpen ? 'is-open' : ''}`} aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          className="mobile-backdrop"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      <nav
        id="mobile-navigation"
        className={`mobile-nav ${mobileOpen ? 'mobile-nav--open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!mobileOpen}
      >
        <ul>
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="mobile-nav-link"
                onClick={handleLinkClick}
                tabIndex={mobileOpen ? 0 : -1}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#menu"
          className="btn btn-primary mobile-order-cta"
          onClick={handleLinkClick}
          tabIndex={mobileOpen ? 0 : -1}
        >
          Explore Menu
        </a>
      </nav>
    </header>
  );
}
