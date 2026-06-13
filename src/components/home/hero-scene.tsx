"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere, Stars } from "@react-three/drei";
import * as THREE from "three";

function FloatingParticles() {
  const count = 200;
  const meshRef = useRef<THREE.Group>(null!);

  const particles = useMemo(() => {
    return Array.from({ length: count }, () => ({
      position: [
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20,
      ] as [number, number, number],
      scale: 0.02 + Math.random() * 0.06,
      speed: 0.2 + Math.random() * 0.5,
    }));
  }, []);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.02;
      meshRef.current.rotation.x += delta * 0.005;
    }
  });

  return (
    <group ref={meshRef}>
      {particles.map((p, i) => (
        <mesh key={i} position={p.position} scale={p.scale}>
          <sphereGeometry args={[1, 8, 8]} />
          <meshBasicMaterial color="#D4A55A" transparent opacity={0.3} />
        </mesh>
      ))}
    </group>
  );
}

function CenterRing() {
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.15;
      meshRef.current.rotation.y += delta * 0.25;
    }
  });

  return (
    <Float speed={1.2} rotationIntensity={0.1} floatIntensity={0.3}>
      <mesh ref={meshRef} scale={1.5}>
        <torusKnotGeometry args={[1, 0.3, 128, 16]} />
        <MeshDistortMaterial
          color="#D4A55A"
          roughness={0.3}
          metalness={0.8}
          emissive="#D4A55A"
          emissiveIntensity={0.15}
          wireframe
          transparent
          opacity={0.5}
        />
      </mesh>
    </Float>
  );
}

function OrbitingSpheres() {
  const groupRef = useRef<THREE.Group>(null!);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.08;
    }
  });

  const spheres = useMemo(() => {
    return Array.from({ length: 6 }, (_, i) => {
      const angle = (i / 6) * Math.PI * 2;
      return {
        position: [Math.cos(angle) * 3, Math.sin(angle * 2) * 1.2, Math.sin(angle) * 2] as [number, number, number],
        color: i % 2 === 0 ? "#D4A55A" : "#E30019",
      };
    });
  }, []);

  return (
    <group ref={groupRef}>
      {spheres.map((s, i) => (
        <Float key={i} speed={0.8} floatIntensity={0.2}>
          <mesh position={s.position} scale={0.08}>
            <sphereGeometry args={[1, 16, 16]} />
            <meshStandardMaterial color={s.color} emissive={s.color} emissiveIntensity={0.3} transparent opacity={0.4} />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

export function HeroScene() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }} dpr={[1, 2]}>
        <ambientLight intensity={0.4} />
        <pointLight position={[5, 5, 5]} intensity={0.8} color="#D4A55A" />
        <pointLight position={[-5, -3, 2]} intensity={0.4} color="#E30019" />
        <FloatingParticles />
        <CenterRing />
        <OrbitingSpheres />
        <Stars radius={20} depth={10} count={500} factor={3} saturation={0} fade speed={0.5} />
      </Canvas>
    </div>
  );
}
