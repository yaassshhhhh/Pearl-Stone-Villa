import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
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

gsap.registerPlugin(ScrollTrigger);

const FAQ = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.faq-item', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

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
      question: "How far is the villa from Nashik market?",
      answer: "The villa is approximately 20-25 minutes from Nashik market."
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
      answer: "Call or WhatsApp us at +91 99700 01554 or DM us on Instagram @pearlstonevilla."
    },
    {
      question: "Are pets allowed at the villa?",
      answer: "Yes, we welcome well-behaved pets! Please inform us in advance."
    },
    {
      question: "Is Wi-Fi available?",
      answer: "Yes, we provide complimentary high-speed Wi-Fi access for all our guests."
    },
    {
      question: "Is there a power backup?",
      answer: "Yes, the villa is equipped with a power backup system to ensure an uninterrupted stay."
    },
    {
      question: "Do you provide toiletries and towels?",
      answer: "Yes, fresh towels, basic toiletries, and clean bed linens are provided for your convenience."
    },
    {
      question: "Are there caretakers available on the property?",
      answer: "Yes, our on-site caretakers are available to assist you with basic needs."
    },
    {
      question: "Is smoking or drinking allowed?",
      answer: "Responsible drinking is permitted. However, smoking is strictly restricted to designated outdoor areas."
    }
  ];

  return (
    <section className="faq-section" id="faq" ref={sectionRef}>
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
