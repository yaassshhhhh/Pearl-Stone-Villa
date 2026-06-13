import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Testimonials.css';

gsap.registerPlugin(ScrollTrigger);

const reviewsData = [
  {
    id: 1,
    name: "Khyati Diyora",
    rating: 5,
    time: "2 weeks ago on Google",
    type: "",
    text: "Amazing stay experience at the villa! The hospitality was truly outstanding and the staff made us feel very comfortable throughout our stay. The food was fresh, homely, and honestly one of the best parts of the trip. Beautiful view, super clean rooms, and everything was perfectly managed on time. Highly recommended!",
    avatar: "K",
    avatarBg: "#AB47BC",
    images: ['/gallery/pearl1.jpeg', '/gallery/pearl2.jpeg', '/gallery/pearl3.jpeg', '/gallery/pearl4.jpeg']
  },
  {
    id: 2,
    name: "jagruti shelar",
    rating: 5,
    time: "4 months ago on Google",
    type: "",
    text: "Had a lovely stay at Pearl Villa. The villa was clean, well maintained, highlight was the water view framed by coconut trees gives insane Goa vibes. Calm, scenic, and perfect for relaxing. The peaceful atmosphere and helpful staff made the experience even better. food quality is excellent. Highly recommended!",
    avatar: "j",
    avatarBg: "#1E88E5",
    images: ['/gallery/pearl5.jpeg', '/gallery/pearl6.jpeg', '/gallery/pearl1.jpeg', '/gallery/pearl2.jpeg']
  },
  {
    id: 3,
    name: "Sanjana Shelar",
    rating: 5,
    time: "4 months ago on Google",
    type: "",
    text: "An absolutely stunning stay. The waterfront view from the balcony was breathtaking, and the villa was immaculate on arrival. The staff were incredibly warm and attentive throughout our stay. We especially enjoyed the pool and the calm, peaceful atmosphere. A truly memorable experience—highly recommended.",
    avatar: "S",
    avatarBg: "#039BE5",
  },
  {
    id: 4,
    name: "sachin shelar",
    rating: 5,
    time: "4 months ago on Google",
    type: "",
    text: "Pearlstone Villa truly lives up to its name. Nestled by the water and surrounded by lush greenery with mountains as a stunning backdrop, the setting is absolutely breathtaking. The expansive open spaces and beautifully designed five-bedroom layout offer a perfect balance of luxury, comfort, and privacy. The delicious food and extremely courteous staff further enhanced the experience. Being away from the city adds to the charm, creating a peaceful retreat that feels rejuvenating, elegant, and genuinely special. A truly premium experience that leaves a lasting impression.",
    avatar: "s",
    avatarBg: "#00796B",
  }
];

const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" xmlns="http://www.w3.org/2000/svg">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

const StarRating = ({ rating }) => {
  return (
    <div className="google-stars">
      {[...Array(5)].map((_, i) => (
        <span key={i} className={i < rating ? "star-filled" : "star-empty"}>★</span>
      ))}
    </div>
  );
};

const ReviewCard = ({ review }) => (
  <div className="g-review-card">
    <div className="g-review-header">
      <div className="g-avatar" style={{ backgroundColor: review.avatarBg }}>
        {review.avatar}
      </div>
      <div className="g-reviewer-info">
        <h4 className="g-name">{review.name}</h4>
        <p className="g-time">{review.time}</p>
      </div>
      <div className="g-icon-wrapper">
        <GoogleIcon />
      </div>
    </div>
    
    <div className="g-rating-row">
      <StarRating rating={review.rating} />
      {review.type && <span className="g-type">{review.type}</span>}
    </div>
    
    <p className="g-review-text">"{review.text}"</p>
    
    {review.images && review.images.length > 0 && (
      <div className="g-review-images">
        {review.images.map((img, idx) => (
          <img key={idx} src={img} alt={`Review photo ${idx + 1}`} className="g-review-image" />
        ))}
      </div>
    )}
    
    {(review.details || review.highlights) && (
      <div className="g-review-details">
        {review.details && (
          <div className="g-detail-item">
            <span className="g-detail-value">{review.details}</span>
          </div>
        )}
        {review.highlights && (
          <div className="g-detail-item">
            <span className="g-detail-label">Hotel highlights:</span>
            <span className="g-detail-value">{review.highlights}</span>
          </div>
        )}
      </div>
    )}
  </div>
);

const Testimonials = () => {
  const sectionRef = useRef(null);

  // Removed GSAP animations to ensure reviews are normally visible at all times.

  return (
    <section className="testimonials-section" ref={sectionRef} id="reviews">
      <div className="testimonials-header">
        <span className="section-label">Real Experiences</span>
        <h2>Guest Reviews</h2>
      </div>
      
      <div className="reviews-container">
        <div className="reviews-grid">
          {reviewsData.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
