import React, { useState, useRef } from 'react';
import './FAQ.css';

const FAQItem = ({ question, answer }) => {
  const [isActive, setIsActive] = useState(false);
  const contentRef = useRef(null);

  const toggleAccordion = () => {
    setIsActive(!isActive);
  };

  return (
    <div className="faq-item">
      <button className={`faq-question ${isActive ? 'active' : ''}`} onClick={toggleAccordion}>
        {question}
        <svg className="faq-icon" viewBox="0 0 24 24">
          <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" fill="none" />
        </svg>
      </button>
      <div 
        className="faq-answer" 
        style={{ maxHeight: isActive ? `${contentRef.current.scrollHeight}px` : '0px' }}
        ref={contentRef}
      >
        <p>{answer}</p>
      </div>
    </div>
  );
};

const FAQ = () => {
  const faqs = [
    {
      question: "What is the check-in and check-out time?",
      answer: "Check-in is at 12:00 PM and check-out is at 11:00 AM. Early check-in and late check-out are subject to availability and may attract additional charges."
    },
    {
      question: "How many guests can the villa accommodate?",
      answer: "The villa can comfortably accommodate up to 8 guests in 4 ensuite bedrooms."
    },
    {
      question: "Is the villa available for events and celebrations?",
      answer: "Yes! We welcome birthday parties, anniversaries, corporate retreats, and small private celebrations. Please inform us in advance."
    },
    {
      question: "Are cooking and catering services available?",
      answer: "The villa has a fully equipped kitchen for self-cooking. External caterers and chefs are also welcome."
    },
    {
      question: "Is the pool heated?",
      answer: "The infinity pool is at natural temperature. Heating can be arranged on request (additional charges may apply)."
    },
    {
      question: "How far is the villa from Lonavala market?",
      answer: "The villa is approximately 20-25 minutes from Lonavala market."
    },
    {
      question: "Is parking available?",
      answer: "Yes, ample parking is available for 8+ vehicles inside the property."
    },
    {
      question: "What is the cancellation policy?",
      answer: "Cancellations made 7+ days in advance receive a full refund. Within 7 days, 50% is refunded. Please contact us for special circumstances."
    },
    {
      question: "Can we do a bonfire?",
      answer: "Yes, bonfire setup can be arranged for an additional cost. Please inform us at least 24 hours in advance."
    },
    {
      question: "How do we book?",
      answer: "Call or WhatsApp us at +91 8007002000 or DM us on Instagram @waterfront.villa."
    }
  ];

  return (
    <section className="faq-section" id="faq">
      <div style={{textAlign: 'center'}}>
        <span className="section-label">Frequently Asked</span>
      </div>
      
      <div className="faq-container">
        {faqs.map((faq, index) => (
          <FAQItem key={index} question={faq.question} answer={faq.answer} />
        ))}
      </div>
    </section>
  );
};

export default FAQ;
