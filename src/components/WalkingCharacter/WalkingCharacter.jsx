import React, { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshTransmissionMaterial, Trail, Torus, Octahedron } from '@react-three/drei';
import * as THREE from 'three';
import './WalkingCharacter.css';

gsap.registerPlugin(ScrollTrigger);

// The crazy 3D Character model component
const CrazyRobot = ({ isWalking, direction }) => {
  const coreRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const groupRef = useRef();

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();
    
    // Rotate rings
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x += delta * 2;
      ring1Ref.current.rotation.y += delta * 1.5;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y -= delta * 2;
      ring2Ref.current.rotation.z += delta * 1.5;
    }
    
    // Bob the core a bit
    if (coreRef.current) {
      coreRef.current.scale.setScalar(1 + Math.sin(time * 5) * 0.08);
    }
    
    // Target rotation for facing direction
    if (groupRef.current) {
      const targetRotY = direction === 'down' ? Math.PI / 4 : -Math.PI / 4;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, delta * 5);
      
      // Tilt when walking
      const targetRotZ = isWalking ? (direction === 'down' ? -0.3 : 0.3) : 0;
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, targetRotZ, delta * 5);
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={4} rotationIntensity={1} floatIntensity={1}>
        {/* Core Glowing Shape */}
        <Trail width={1.5} length={6} color={new THREE.Color('#c9a96e')} attenuation={(t) => t * t}>
          <Octahedron ref={coreRef} args={[0.8, 0]}>
            <meshStandardMaterial color="#ffffff" emissive="#c9a96e" emissiveIntensity={3} toneMapped={false} />
          </Octahedron>
        </Trail>
        
        {/* Outer Glass Rings */}
        <Torus ref={ring1Ref} args={[1.6, 0.1, 16, 100]}>
          <MeshTransmissionMaterial backside backsideThickness={2} thickness={1} chromaticAberration={0.5} roughness={0.1} color="#ffffff" />
        </Torus>
        <Torus ref={ring2Ref} args={[2.0, 0.06, 16, 100]} rotation={[Math.PI/2, 0, 0]}>
          <meshStandardMaterial color="#c9a96e" metalness={0.9} roughness={0.1} />
        </Torus>
        
        <pointLight color="#c9a96e" intensity={4} distance={10} />
      </Float>
    </group>
  );
};

const WalkingCharacter = () => {
  const [isWalking, setIsWalking] = useState(false);
  const [direction, setDirection] = useState('down');
  const [activeSection, setActiveSection] = useState('Home');
  const containerRef = useRef(null);

  useEffect(() => {
    let scrollTimeout;
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      setIsWalking(true);
      if (currentScrollY > lastScrollY) {
        setDirection('down');
      } else if (currentScrollY < lastScrollY) {
        setDirection('up');
      }
      
      lastScrollY = currentScrollY;

      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        setIsWalking(false);
      }, 150);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Track active section
    const checkActiveSection = () => {
      // Look at the center of the viewport
      const elements = document.elementsFromPoint(window.innerWidth / 2, window.innerHeight / 2);
      if (!elements) return;
      
      const section = elements.find(el => el.tagName.toLowerCase() === 'section' || el.tagName.toLowerCase() === 'header');
      if (section) {
        let name = section.id || section.className.split(' ')[0] || 'Content';
        
        // Clean up the name
        name = name.replace(/-/g, ' ');
        name = name.charAt(0).toUpperCase() + name.slice(1);
        
        if(name.trim() !== '' && name !== 'Hero' && name !== 'Hero content') {
            if(name.toLowerCase().includes('hero')) name = 'Home';
            setActiveSection(name);
        } else if (name === 'Hero') {
            setActiveSection('Home');
        }
      }
    };

    const sectionInterval = setInterval(checkActiveSection, 500);

    // Map scroll progress to horizontal position
    const updatePosition = () => {
      if(!containerRef.current) return;
      const scrollHeight = document.body.scrollHeight - window.innerHeight;
      if (scrollHeight <= 0) return;
      
      const scrollProgress = window.scrollY / scrollHeight;
      
      // Move from left 5% to right 95%
      const maxLeft = window.innerWidth - 80; // 80px offset
      const currentLeft = scrollProgress * maxLeft;
      
      gsap.to(containerRef.current, {
        x: currentLeft,
        duration: 0.1,
        ease: 'none'
      });
    };

    window.addEventListener('scroll', updatePosition, { passive: true });
    window.addEventListener('resize', updatePosition);
    updatePosition(); // Initial position

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('scroll', updatePosition);
      window.removeEventListener('resize', updatePosition);
      clearTimeout(scrollTimeout);
      clearInterval(sectionInterval);
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      className={`walking-character-container ${isWalking ? 'is-walking' : 'is-looking'} walking-${direction}`}
    >
      <div className="section-indicator">
        {isWalking ? 'Exploring...' : `Viewing ${activeSection}`}
        <div className="indicator-tail"></div>
      </div>
      
      {/* 3D Canvas Character */}
      <div className="character-canvas-wrapper">
        <Canvas camera={{ position: [0, 1.5, 4], fov: 45 }}>
          <ambientLight intensity={0.5} />
          <CrazyRobot isWalking={isWalking} direction={direction} />
        </Canvas>
      </div>
    </div>
  );
};

export default WalkingCharacter;
