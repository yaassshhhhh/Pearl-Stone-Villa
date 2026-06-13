import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Float, Environment, Sphere, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

const AnimatedShape = ({ color, distort, speed, position, scale }) => {
  const meshRef = useRef();
  
  useFrame((state) => {
    if(meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1.5} floatIntensity={2} position={position}>
      <Sphere ref={meshRef} args={[1, 64, 64]} scale={scale}>
        <MeshDistortMaterial
          color={color}
          envMapIntensity={1}
          clearcoat={1}
          clearcoatRoughness={0.1}
          metalness={0.8}
          roughness={0.2}
          distort={distort}
          speed={speed}
        />
      </Sphere>
    </Float>
  );
};

const CanvasBackground = () => {
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -1, background: '#0D1117' }}>
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <color attach="background" args={['#0D1117']} />
        
        {/* Ambient and directional lights */}
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} color="#C9A96E" />
        <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#1A2B3C" />
        
        {/* Floating Abstract Shapes */}
        <AnimatedShape color="#0D1117" distort={0.6} speed={2} position={[-3, 1, -2]} scale={2.5} />
        <AnimatedShape color="#131B25" distort={0.4} speed={1.5} position={[4, -2, -4]} scale={3} />
        <AnimatedShape color="#C9A96E" distort={0.3} speed={3} position={[0, -4, -6]} scale={1.5} />
        <AnimatedShape color="#E8C882" distort={0.5} speed={2} position={[-5, -4, -5]} scale={1} />
        <AnimatedShape color="#1A2B3C" distort={0.7} speed={1} position={[3, 3, -8]} scale={4} />

        {/* Environment setup for reflections */}
        <Environment preset="city" resolution={256}>
          <Lightformer form="circle" intensity={4} rotation-x={Math.PI / 2} position={[0, 5, -9]} scale={10} color="#C9A96E" />
          <Lightformer form="circle" intensity={2} rotation-y={Math.PI / 2} position={[-5, 1, -1]} scale={10} color="#E8C882" />
          <Lightformer form="circle" intensity={2} rotation-y={Math.PI / 2} position={[5, 1, -1]} scale={10} color="#131B25" />
          <Lightformer form="circle" intensity={2} rotation-y={-Math.PI / 2} position={[10, 1, 0]} scale={20} color="#0D1117" />
        </Environment>

        {/* Optional: Add a subtle fog for depth */}
        <fog attach="fog" args={['#0D1117', 5, 20]} />
      </Canvas>
    </div>
  );
};

export default CanvasBackground;
