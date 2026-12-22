import { ABOUT_HIGHLIGHTS } from '../data/siteData';
import './AboutSection.css';

export default function AboutSection() {
  return (
    <section id="about" className="section section--alt">
      <div className="container about-grid">
        <div className="about-media">
          <div className="about-image-frame">
            <img
              src="/images/dining-ambiance.jpg"
              alt="Warm brass lanterns and dark charcoal dining interior at Al Noor Mandi"
              loading="lazy"
              className="about-image"
            />
          </div>
          <div className="about-caption-card">
            <span className="about-caption-eyebrow">Heritage Craft</span>
            <p className="about-caption-text">
              Slow-roasted over tamarind wood embers, finished with Kashmiri saffron &amp; whole
              roasted spices.
            </p>
          </div>
        </div>

        <div className="about-content">
          <span className="section-eyebrow">Our Story</span>
          <h2 className="section-title about-title">
            Rooted in Yemeni Tradition, Crafted for Modern Tables
          </h2>
          <p className="about-lead">
            Born from a passion for authentic Hadhrami and Arabian cuisine, Al Noor Mandi
            honors centuries-old culinary rituals—where patience, smoke, and pure spices
            transform simple ingredients into an unforgettable feast.
          </p>
          <p className="about-text">
            Every morning, our kitchen hand-blends whole cardamom, cloves, black lime, and
            cinnamon before sealing our meats inside the underground <em>hafra</em> pit. As the
            meat tenderizes over glowing charcoal, its spiced juices drip into aged basmati rice
            below, infusing every grain with rich warmth.
          </p>

          <div className="about-highlights">
            {ABOUT_HIGHLIGHTS.map((item) => (
              <div key={item.title} className="about-highlight-item">
                <span className="about-highlight-dot" aria-hidden="true" />
                <div>
                  <h3 className="about-highlight-title">{item.title}</h3>
                  <p className="about-highlight-desc">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
