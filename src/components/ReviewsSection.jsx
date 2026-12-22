import { DEMO_REVIEWS } from '../data/siteData';
import './ReviewsSection.css';

export default function ReviewsSection() {
  return (
    <section id="reviews" className="section section--alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Guest Impressions</span>
          <h2 className="section-title">What Our Guests Say</h2>
          <p className="section-subtitle">
            Sample fictional reviews shown for demonstration purposes on this portfolio website.
          </p>
          <div className="gold-divider" />
        </div>

        <div className="reviews-grid">
          {DEMO_REVIEWS.map((review) => (
            <article key={review.id} className="review-card">
              <div className="review-stars" aria-label={`${review.rating} out of 5 stars`}>
                {'★'.repeat(review.rating)}
              </div>
              <blockquote className="review-quote">“{review.quote}”</blockquote>
              <div className="review-author">
                <span className="review-avatar" aria-hidden="true">
                  {review.name.charAt(0)}
                </span>
                <div>
                  <h3 className="review-name">{review.name}</h3>
                  <p className="review-meta">{review.visitType}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="reviews-disclaimer">
          Note: The testimonials above are fictional demonstration content created for Al Noor
          Mandi.
        </p>
      </div>
    </section>
  );
}
