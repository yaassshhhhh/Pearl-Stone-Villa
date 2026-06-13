import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  MountainSnow, Bath, BedDouble, Tv, Baby, 
  ThermometerSun, ShieldCheck, Wifi, Utensils, 
  MapPin, TreePine, Car, BellRing, XCircle, CheckCircle2
} from 'lucide-react';
import './Amenities.css';

gsap.registerPlugin(ScrollTrigger);

const amenitiesData = [
  {
    category: "Scenic views",
    icon: <MountainSnow size={24} />,
    items: [
      { name: "Mountain view", available: true },
      { name: "Lake view", available: true }
    ]
  },
  {
    category: "Bathroom",
    icon: <Bath size={24} />,
    items: [
      { name: "Bath", available: true },
      { name: "Cleaning products", available: true },
      { name: "Shampoo & Conditioner", available: true },
      { name: "Body soap & Shower gel", available: true },
      { name: "Bidet", available: true },
      { name: "Hot water", available: true }
    ]
  },
  {
    category: "Bedroom and laundry",
    icon: <BedDouble size={24} />,
    items: [
      { name: "Essentials (Towels, bed sheets, soap)", available: true },
      { name: "Hangers", available: true },
      { name: "Bed linen & Cotton linen", available: true },
      { name: "Extra pillows and blankets", available: true },
      { name: "Room-darkening blinds", available: true },
      { name: "Clothes drying rack", available: true },
      { name: "Walk-in wardrobe", available: true }
    ]
  },
  {
    category: "Entertainment",
    icon: <Tv size={24} />,
    items: [
      { name: "TV", available: true }
    ]
  },
  {
    category: "Family",
    icon: <Baby size={24} />,
    items: [
      { name: "Cot", available: true },
      { name: "Window guards", available: true },
      { name: "Board games", available: true }
    ]
  },
  {
    category: "Heating and cooling",
    icon: <ThermometerSun size={24} />,
    items: [
      { name: "Air conditioning", available: true },
      { name: "Ceiling fan", available: true }
    ]
  },
  {
    category: "Home safety",
    icon: <ShieldCheck size={24} />,
    items: [
      { name: "Exterior security cameras", available: true },
      { name: "Fire extinguisher", available: true },
      { name: "First aid kit", available: true }
    ]
  },
  {
    category: "Internet and office",
    icon: <Wifi size={24} />,
    items: [
      { name: "High-Speed Wifi", available: true },
      { name: "Dedicated workspace", available: true }
    ]
  },
  {
    category: "Kitchen and dining",
    icon: <Utensils size={24} />,
    items: [
      { name: "Fully equipped kitchen", available: true },
      { name: "Fridge, Freezer & Microwave", available: true },
      { name: "Oven & Blender", available: true },
      { name: "Toaster & Kettle", available: true },
      { name: "Crockery, cutlery & Wine glasses", available: true },
      { name: "Waste compactor", available: true },
      { name: "Barbecue utensils", available: true },
      { name: "Dining table & Coffee", available: true }
    ]
  },
  {
    category: "Location features",
    icon: <MapPin size={24} />,
    items: [
      { name: "Waterfront", available: true },
      { name: "Lake access via path/dock", available: true },
      { name: "Private entrance", available: true }
    ]
  },
  {
    category: "Outdoor",
    icon: <TreePine size={24} />,
    items: [
      { name: "Private patio or balcony", available: true },
      { name: "Private back garden", available: true },
      { name: "Firepit & BBQ grill", available: true },
      { name: "Outdoor furniture & Hammock", available: true },
      { name: "Outdoor dining & Kitchen", available: true }
    ]
  },
  {
    category: "Parking and facilities",
    icon: <Car size={24} />,
    items: [
      { name: "Free parking on premises", available: true },
      { name: "Private Pool", available: true }
    ]
  },
  {
    category: "Services",
    icon: <BellRing size={24} />,
    items: [
      { name: "Breakfast provided", available: true },
      { name: "Smoking allowed", available: true },
      { name: "Long-term stays allowed (28+ days)", available: true },
      { name: "Self check-in", available: true },
      { name: "24/7 Building staff", available: true },
      { name: "Cleaning available during stay", available: true }
    ]
  },
  {
    category: "Not included",
    icon: <XCircle size={24} />,
    items: [
      { name: "Washing machine", available: false },
      { name: "Tumble dryer", available: false },
      { name: "Smoke alarm", available: false },
      { name: "Carbon monoxide alarm", available: false },
      { name: "Heating", available: false }
    ]
  }
];

// Removed 3D Background Component

const Amenities = () => {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);
  const categoriesRef = useRef([]);

  useEffect(() => {
    // Reveal Header
    gsap.from('.am-header-element', {
      y: 50, opacity: 0, duration: 1.2, stagger: 0.15, ease: 'power4.out',
      scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' }
    });

    // Pinned Layout Animation
    let ctx = gsap.context(() => {
      // Animate categories on scroll
      categoriesRef.current.forEach((category, i) => {
        gsap.from(category, {
          y: 40, opacity: 0, duration: 0.8, ease: 'power3.out',
          scrollTrigger: {
            trigger: category,
            start: 'top 85%',
          }
        });

        // Stagger inner items
        const items = category.querySelectorAll('.am-item');
        gsap.from(items, {
          x: -20, opacity: 0, duration: 0.6, stagger: 0.05, ease: 'power2.out',
          scrollTrigger: {
            trigger: category,
            start: 'top 85%',
          }
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="amenities-section" ref={sectionRef} id="amenities">
      {/* Video Background */}
      <div className="am-video-bg">
        <div className="am-video-overlay"></div>
        <video 
          className="am-video-element"
          autoPlay 
          loop 
          muted 
          playsInline
          src="/reels/reel5.mp4"
        ></video>
      </div>

      <div className="am-content-wrapper">
        <div className="am-header">
          <span className="section-label am-header-element">Amenities</span>
          <h2 className="section-headline am-header-element">Curated for Comfort</h2>
          <p className="section-body am-header-element" style={{ marginTop: '20px' }}>
            Experience unparalleled luxury with our comprehensive suite of modern amenities designed to elevate your stay.
          </p>
        </div>

        <div className="am-layout" ref={containerRef}>
          <div className="am-pinned-sidebar am-header-element">
            <h3 className="am-sidebar-title">What this place offers</h3>
            <div className="am-sidebar-nav">
              {amenitiesData.slice(0, 6).map((cat, i) => (
                <div key={i} className="am-nav-pill">
                  {cat.icon}
                  <span>{cat.category}</span>
                </div>
              ))}
              <div className="am-nav-pill-more">+ More</div>
            </div>
          </div>

          <div className="am-scrolling-content">
            {amenitiesData.map((category, index) => (
              <div 
                className="am-category-card glass-card" 
                key={index}
                ref={el => categoriesRef.current[index] = el}
              >
                <div className="am-category-header">
                  <div className="am-category-icon">{category.icon}</div>
                  <h4 className="am-category-title">{category.category}</h4>
                </div>
                
                <div className="am-items-grid">
                  {category.items.map((item, idx) => (
                    <div className={`am-item ${!item.available ? 'am-item-unavailable' : ''}`} key={idx}>
                      {item.available ? (
                        <CheckCircle2 size={18} className="am-check-icon" />
                      ) : (
                        <XCircle size={18} className="am-x-icon" />
                      )}
                      <span className="am-item-name">{item.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Amenities;
