import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Testimonials.css';

gsap.registerPlugin(ScrollTrigger);

const reviewsData = [
  {
    id: 1,
    name: "Parinaay Shah",
    rating: 5,
    time: "a month ago on Google",
    type: "Holiday | Family",
    text: "I recently stayed at this villa and had an amazing experience. The lake view is absolutely stunning and adds a peaceful charm to the entire stay. The infinity pool is definitely a highlight perfect for relaxing while enjoying the scenic surroundings. The villa is well-equipped with games and entertainment options, making it ideal for groups and families. The food was excellent, with great taste and quality, which made the stay even more enjoyable. Overall, it's a perfect place for a relaxing getaway with a mix of luxury and comfort. Highly recommended",
    avatar: "P",
    avatarBg: "#E37400",
    details: "Rooms 5.0 • Service 5.0 • Location 5.0",
    highlights: "Great view • Great value"
  },
  {
    id: 2,
    name: "Urvi Goradia",
    rating: 5,
    time: "5 months ago on Google",
    type: "Holiday | Family",
    text: "One of the best views in lonavla. Neat and clean place.. the staff( neelam and kailash) was smiling and always helpful.. the play area for kids was great.. we had a great family weekend there. We'll surely go back soon.",
    avatar: "U",
    avatarBg: "#D81B60",
    details: "Rooms 5.0 • Service 5.0 • Location 5.0",
    highlights: "Great view • Quiet • Child-friendly • Great value"
  },
  {
    id: 3,
    name: "Vishal Lulla",
    rating: 5,
    time: "5 months ago on Google",
    type: "",
    text: "It was a very nice villa, their service was good, their food was good, every corner of the villa was beautiful, we shot a lot of pictures and videos there, the gaming zone was very nice, everything was so beautiful 😍❤️",
    avatar: "V",
    avatarBg: "#1E88E5",
  },
  {
    id: 4,
    name: "Sagar Shah",
    rating: 4,
    time: "10 months ago on Google",
    type: "",
    text: "Great weekend place, clean air and environment. Isolated villa, nothing available nearby. Good network and WiFi connectivity. Care takers are helpful.",
    avatar: "S",
    avatarBg: "#00897B",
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
