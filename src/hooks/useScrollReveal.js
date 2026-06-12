import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * A custom hook to easily apply scroll reveal animations to an element or a list of elements.
 * @param {React.RefObject} ref - The React ref attached to the container or element to animate.
 * @param {Object} options - GSAP animation options (y, opacity, stagger, duration, etc).
 */
export const useScrollReveal = (ref, options = {}) => {
  useEffect(() => {
    if (!ref.current) return;

    const element = ref.current;
    
    // We check if it's a single element or if we want to animate its children (stagger)
    const targets = options.staggerChildren ? element.children : element;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        {
          opacity: 0,
          y: options.startY || 50,
          scale: options.startScale || 1,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: options.duration || 1,
          ease: options.ease || 'power3.out',
          stagger: options.stagger || 0,
          scrollTrigger: {
            trigger: element,
            start: options.start || 'top 85%',
            end: options.end || 'bottom 20%',
            toggleActions: options.toggleActions || 'play none none reverse',
            scrub: options.scrub || false,
            markers: false,
          },
        }
      );
    }, ref); // Scope to the ref

    return () => ctx.revert(); // Cleanup on unmount
  }, [ref, options]);
};
