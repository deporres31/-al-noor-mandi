import { RESTAURANT_INFO } from '../data/siteData';
import './ContactSection.css';

export default function ContactSection() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Visit Us</span>
          <h2 className="section-title">Location &amp; Opening Hours</h2>
          <p className="section-subtitle">
            Reserve a majlis table or drop by for freshly smoked Mandi platters. (All contact
            details below are fictional placeholders.)
          </p>
          <div className="gold-divider" />
        </div>

        <div className="contact-grid">
          <div className="contact-info-card">
            <div className="contact-block">
              <h3 className="contact-heading">Restaurant Address</h3>
              <p>{RESTAURANT_INFO.addressLine1}</p>
              <p>{RESTAURANT_INFO.addressLine2}</p>
            </div>

            <div className="contact-block">
              <h3 className="contact-heading">Contact Details</h3>
              <p>
                Phone:{' '}
                <a href={`tel:+${RESTAURANT_INFO.whatsappNumber}`} className="contact-link">
                  {RESTAURANT_INFO.displayPhone}
                </a>
              </p>
              <p>
                Email:{' '}
                <a href={`mailto:${RESTAURANT_INFO.email}`} className="contact-link">
                  {RESTAURANT_INFO.email}
                </a>
              </p>
            </div>

            <div className="contact-block">
              <h3 className="contact-heading">Opening Hours</h3>
              <ul className="hours-list">
                {RESTAURANT_INFO.hours.map((slot) => (
                  <li key={slot.days} className="hours-row">
                    <span>{slot.days}</span>
                    <span className="hours-time">{slot.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="map-placeholder" aria-label="Google Maps location placeholder">
            <div className="map-grid-bg" aria-hidden="true" />
            <div className="map-pin-card">
              <span className="map-pin-icon" aria-hidden="true">
                📍
              </span>
              <h3 className="map-title">{RESTAURANT_INFO.name}</h3>
              <p className="map-address">
                {RESTAURANT_INFO.addressLine1}, {RESTAURANT_INFO.addressLine2}
              </p>
              <span className="map-badge">Google Maps Placeholder</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
