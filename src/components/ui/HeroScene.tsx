"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, Float, Sparkles, MeshDistortMaterial } from "@react-three/drei";

function LiquidShape() {
  return (
    <Float speed={2.5} rotationIntensity={2} floatIntensity={3}>
      <mesh>
        <icosahedronGeometry args={[2.5, 64]} />
        <MeshDistortMaterial
          color="#B76E79" 
          emissive="#3a0d1c" 
          envMapIntensity={2.5}
          clearcoat={1}
          clearcoatRoughness={0.1}
          metalness={1}
          roughness={0.1}
          distort={0.4}
          speed={2}
        />
      </mesh>
    </Float>
  );
}

export default function HeroScene() {
  return (
    <Canvas 
      dpr={[1, 1.5]} 
      camera={{ position: [0, 0, 7], fov: 45 }} 
      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
    >
      <ambientLight intensity={1} />
      <directionalLight position={[10, 10, 5]} intensity={3} color="#FFDF00" />
      <spotLight position={[-10, -10, -5]} angle={0.5} penumbra={1} intensity={2} color="#0055ff" />
      <Environment preset="city" />
      
      {/* Luxury Particle Dust */}
      <Sparkles count={120} scale={15} size={3} speed={0.4} opacity={0.6} color="#FFDF00" />
      <Sparkles count={80} scale={15} size={5} speed={0.2} opacity={0.5} color="#B76E79" />
      
      <LiquidShape />
    </Canvas>
  );
}