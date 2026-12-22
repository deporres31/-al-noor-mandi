import { useEffect, useState } from 'react';
import { GALLERY_ITEMS } from '../data/siteData';
import './GallerySection.css';

export default function GallerySection() {
  const [activePhoto, setActivePhoto] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActivePhoto(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section id="gallery" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Visual Feast</span>
          <h2 className="section-title">From Our Kitchen &amp; Majlis</h2>
          <p className="section-subtitle">
            A glimpse into our signature saffron platters, live charcoal grill, and warm
            lantern-lit dining room.
          </p>
          <div className="gold-divider" />
        </div>

        <div className="gallery-grid">
          {GALLERY_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className="gallery-card"
              onClick={() => setActivePhoto(item)}
              aria-label={`View ${item.title}`}
            >
              <img src={item.image} alt={item.title} loading="lazy" className="gallery-img" />
              <div className="gallery-overlay">
                <span className="gallery-cat">{item.category}</span>
                <h3 className="gallery-title">{item.title}</h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activePhoto && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setActivePhoto(null)}
        >
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setActivePhoto(null)}
              aria-label="Close image preview"
            >
              ✕
            </button>
            <img src={activePhoto.image} alt={activePhoto.title} className="lightbox-img" />
            <div className="lightbox-caption">
              <span>{activePhoto.category}</span>
              <h3>{activePhoto.title}</h3>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
