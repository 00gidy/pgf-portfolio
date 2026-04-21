"use client";

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useTexture, Float, Environment, ContactShadows, PresentationControls, Text } from '@react-three/drei';
import * as THREE from 'three';

// The Dual-Sided Business Card Object
function PremiumCard() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  // Grab your logo
  const logoTexture = useTexture('/images/logo-transparent.png');

  // Spin animation
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.35; // Smooth, luxurious spin speed
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.15} floatIntensity={1.2}>
      <mesh ref={meshRef}>
        {/* Sleek, wide business card proportions (Width, Height, Thickness) */}
        <boxGeometry args={[3.8, 2.2, 0.04]} />
        
        {/* The Edges: Premium Metallic Gold */}
        <meshStandardMaterial attach="material-0" color="#D4AF37" metalness={1} roughness={0.1} />
        <meshStandardMaterial attach="material-1" color="#D4AF37" metalness={1} roughness={0.1} />
        <meshStandardMaterial attach="material-2" color="#D4AF37" metalness={1} roughness={0.1} />
        <meshStandardMaterial attach="material-3" color="#D4AF37" metalness={1} roughness={0.1} />
        
        {/* Front & Back Faces: Deep Obsidian / Navy */}
        <meshStandardMaterial attach="material-4" color="#050814" metalness={0.7} roughness={0.2} />
        <meshStandardMaterial attach="material-5" color="#050814" metalness={0.7} roughness={0.2} />

        {/* --- THE FRONT: P.G.F. LOGO --- */}
        <mesh position={[0, 0, 0.021]}>
          <planeGeometry args={[2.8, 1.4]} />
          <meshStandardMaterial map={logoTexture} transparent={true} metalness={0.3} roughness={0.2} />
        </mesh>

        {/* --- THE BACK: 3D TYPOGRAPHY BUSINESS CARD --- */}
        {/* We rotate this group 180 degrees (Math.PI) so it faces backward */}
        <group position={[0, 0, -0.021]} rotation={[0, Math.PI, 0]}>
          
          {/* Company Name */}
          <Text position={[0, 0.4, 0]} fontSize={0.28} color="#D4AF37" anchorX="center" anchorY="middle" letterSpacing={0.1}>
            P.G.F. CONSULTING
          </Text>

          {/* Tagline */}
          <Text position={[0, 0.05, 0]} fontSize={0.12} color="#ffffff" anchorX="center" anchorY="middle" letterSpacing={0.05}>
            Structured Solutions. Measurable Results.
          </Text>

          {/* Gold Separator Line */}
          <mesh position={[0, -0.15, 0]}>
            <planeGeometry args={[2.5, 0.01]} />
            <meshBasicMaterial color="#D4AF37" opacity={0.5} transparent={true} />
          </mesh>

          {/* Contact Details */}
          <Text position={[0, -0.35, 0]} fontSize={0.09} color="#94a3b8" anchorX="center" anchorY="middle" letterSpacing={0.05}>
            preciousgiftfortune@gmail.com   |   +234 8056712983
          </Text>
          
          {/* Services */}
          <Text position={[0, -0.55, 0]} fontSize={0.08} color="#64748b" anchorX="center" anchorY="middle" letterSpacing={0.1}>
            PROJECT MANAGEMENT • EVENT STRATEGY • BUSINESS SOLUTIONS
          </Text>
        </group>
      </mesh>
    </Float>
  );
}

// The Canvas Wrapper
export default function SpinningLogo() {
  return (
    <div className="w-full h-full cursor-grab active:cursor-grabbing">
      {/* Increased FOV slightly so it fits better on mobile screens */}
      <Canvas camera={{ position: [0, 0, 5.5], fov: 50 }}>
        <ambientLight intensity={0.8} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} castShadow />
        <Environment preset="city" />
        
        {/* Soft shadow placed perfectly under the card */}
        <ContactShadows position={[0, -1.6, 0]} opacity={0.6} scale={10} blur={2.5} far={4} color="#000000" />
        
        <PresentationControls global snap={true} rotation={[0, 0, 0]} polar={[-Math.PI / 3, Math.PI / 3]} azimuth={[-Math.PI / 1.4, Math.PI / 2]}>
          <React.Suspense fallback={null}>
             <PremiumCard />
          </React.Suspense>
        </PresentationControls>
      </Canvas>
    </div>
  );
}