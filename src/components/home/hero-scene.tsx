"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

function ParticleField() {
  const count = 300;
  const groupRef = useRef<THREE.Group>(null!);
  const mouse = useRef({ x: 0, y: 0 });
  const { pointer } = useThree();

  const particles = useMemo(() => {
    return Array.from({ length: count }, () => {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 3 + Math.random() * 8;
      return {
        position: [
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.cos(phi),
          r * Math.sin(phi) * Math.sin(theta),
        ] as [number, number, number],
        scale: 0.03 + Math.random() * 0.05,
      };
    });
  }, []);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.03;
      groupRef.current.rotation.x += delta * 0.01;
      mouse.current.x += (pointer.x * 0.5 - mouse.current.x) * 0.05;
      mouse.current.y += (-pointer.y * 0.5 - mouse.current.y) * 0.05;
      groupRef.current.rotation.x += mouse.current.y * 0.002;
      groupRef.current.rotation.z += mouse.current.x * 0.002;
    }
  });

  return (
    <group ref={groupRef}>
      {particles.map((p, i) => (
        <mesh key={i} position={p.position} scale={p.scale}>
          <sphereGeometry args={[1, 6, 6]} />
          <meshBasicMaterial color="#D4A55A" transparent opacity={0.4} />
        </mesh>
      ))}
    </group>
  );
}

function CoreGeometry() {
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.15;
      meshRef.current.rotation.y += delta * 0.25;
      meshRef.current.scale.setScalar(1 + Math.sin(Date.now() * 0.001) * 0.05);
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} scale={1.2}>
        <icosahedronGeometry args={[1.2, 1]} />
        <MeshDistortMaterial
          color="#D4A55A"
          roughness={0.2}
          metalness={0.9}
          emissive="#D4A55A"
          emissiveIntensity={0.2}
          wireframe
          transparent
          opacity={0.4}
        />
      </mesh>
    </Float>
  );
}

function InnerGlow() {
  return (
    <Float speed={1} floatIntensity={0.3}>
      <mesh scale={0.6}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial
          color="#E30019"
          emissive="#E30019"
          emissiveIntensity={0.5}
          transparent
          opacity={0.15}
        />
      </mesh>
    </Float>
  );
}

function OrbitalRings() {
  const groupRef = useRef<THREE.Group>(null!);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.05;
      groupRef.current.rotation.x += delta * 0.02;
    }
  });

  const rings = useMemo(() => {
    return Array.from({ length: 3 }, (_, i) => ({
      radius: 2.2 + i * 0.6,
      color: i === 0 ? "#D4A55A" : i === 1 ? "#E30019" : "#D4A55A",
      tilt: (i * Math.PI) / 3,
    }));
  }, []);

  return (
    <group ref={groupRef}>
      {rings.map((ring, i) => (
        <group key={i} rotation={[ring.tilt, 0, 0]}>
          <mesh>
            <ringGeometry args={[ring.radius - 0.02, ring.radius, 64]} />
            <meshBasicMaterial color={ring.color} transparent opacity={0.15} side={THREE.DoubleSide} />
          </mesh>
          {Array.from({ length: 12 }).map((_, j) => {
            const angle = (j / 12) * Math.PI * 2;
            return (
              <Float key={j} speed={0.4} floatIntensity={0.5}>
                <mesh position={[Math.cos(angle) * ring.radius, Math.sin(angle) * ring.radius, 0]} scale={0.04}>
                  <sphereGeometry args={[1, 8, 8]} />
                  <meshBasicMaterial color={ring.color} transparent opacity={0.4} />
                </mesh>
              </Float>
            );
          })}
        </group>
      ))}
    </group>
  );
}

function EnergyBeams() {
  const groupRef = useRef<THREE.Group>(null!);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {Array.from({ length: 6 }).map((_, i) => {
        const angle = (i / 6) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(angle) * 3.5, Math.sin(angle) * 0.5, Math.sin(angle) * 2.5]} scale={0.06}>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color="#D4A55A" emissive="#D4A55A" emissiveIntensity={0.5} transparent opacity={0.2} />
          </mesh>
        );
      })}
    </group>
  );
}

export function HeroScene() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.3} />
        <pointLight position={[5, 5, 5]} intensity={1} color="#D4A55A" />
        <pointLight position={[-5, -3, 2]} intensity={0.5} color="#E30019" />
        <pointLight position={[0, -5, 3]} intensity={0.3} color="#D4A55A" />
        <ParticleField />
        <CoreGeometry />
        <InnerGlow />
        <OrbitalRings />
        <EnergyBeams />
      </Canvas>
    </div>
  );
}
