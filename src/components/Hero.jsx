import { useCart } from '../context/CartContext';
import './Hero.css';

export default function Hero() {
  const { openCart, itemCount } = useCart();

  const handleOrderNow = () => {
    if (itemCount > 0) {
      openCart();
    } else {
      const menuEl = document.getElementById('menu');
      menuEl?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-media">
        <img
          src="/images/hero-mandi.jpg"
          alt="A lavish platter of traditional Arabic Mandi with saffron basmati rice and slow-roasted meats"
          className="hero-image"
        />
        <div className="hero-overlay" aria-hidden="true" />
      </div>

      <div className="container hero-content">
        <span className="hero-badge">Authentic Yemeni &amp; Arabian Kitchen</span>
        <h1 className="hero-title">Experience the Taste of Arabia</h1>
        <p className="hero-description">
          Slow-smoked in traditional underground hafra pits over fragrant embers, our saffron
          basmati Mandi, charcoal Alfaham, and artisan mezze bring timeless Arabian hospitality
          to your table.
        </p>

        <div className="hero-actions">
          <a href="#menu" className="btn btn-primary">
            Explore Menu
          </a>
          <button type="button" className="btn btn-outline" onClick={handleOrderNow}>
            Order Now
          </button>
        </div>

        <div className="hero-highlights" aria-label="Restaurant highlights">
          <div className="hero-stat">
            <span className="hero-stat-value">6+ Hours</span>
            <span className="hero-stat-label">Slow Hafra Smoking</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-value">100%</span>
            <span className="hero-stat-label">Kashmiri Saffron &amp; Whole Spices</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-value">Dine &amp; Takeaway</span>
            <span className="hero-stat-label">Freshly Packed Platters</span>
          </div>
        </div>
      </div>
    </section>
  );
}
