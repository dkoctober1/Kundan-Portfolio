import { Suspense, useRef, useCallback } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { Physics, RigidBody, CuboidCollider } from '@react-three/rapier';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

const TECH_STACK = [
  { label: 'React.js',    color: '#61dafb' },
  { label: 'Node.js',     color: '#68a063' },
  { label: 'Spring Boot', color: '#6db33f' },
  { label: 'MongoDB',     color: '#47a248' },
  { label: 'Python',      color: '#ffd43b' },
  { label: 'Java (SE)',   color: '#f89820' },
  { label: 'PostgreSQL',  color: '#336791' },
  { label: 'MySQL',       color: '#00758f' },
  { label: 'Django',      color: '#0c4b33' },
  { label: 'Express.js',  color: '#ffffff' },
  { label: 'AWS',         color: '#ff9900' },
  { label: 'Docker',      color: '#0db7ed' },
  { label: 'Git',         color: '#f05032' },
  { label: 'JavaScript',  color: '#f7df1e' },
];

function TechSphere({
  label,
  color,
  position,
}: {
  label: string;
  color: string;
  position: [number, number, number];
}) {
  const bodyRef = useRef<any>(null!);

  const handlePointerDown = useCallback((e: any) => {
    e.stopPropagation();
    if (!bodyRef.current) return;
    const impulse = {
      x: (Math.random() - 0.5) * 5,
      y: Math.random() * 6 + 2,
      z: (Math.random() - 0.5) * 2,
    };
    bodyRef.current.applyImpulse(impulse, true);
  }, []);

  return (
    <RigidBody
      ref={bodyRef}
      position={position}
      colliders="ball"
      restitution={0.5}
      friction={0.5}
      linearDamping={0.4}
    >
      <mesh onPointerDown={handlePointerDown} castShadow>
        <sphereGeometry args={[0.45, 24, 24]} />
        <meshStandardMaterial
          color={color}
          roughness={0.2}
          metalness={0.7}
          emissive={color}
          emissiveIntensity={0.08}
        />
      </mesh>
      <Html center distanceFactor={6} zIndexRange={[1, 0]}>
        <div
          className="text-[11px] font-mono font-bold pointer-events-none select-none whitespace-nowrap"
          style={{ color, textShadow: `0 0 8px ${color}88` }}
        >
          {label}
        </div>
      </Html>
    </RigidBody>
  );
}

function PhysicsScene() {
  const wallThickness = 0.2;
  const W = 9;
  const H = 7;
  const D = 4;

  return (
    <Physics gravity={[0, -9.8, 0]}>
      {/* Floor */}
      <CuboidCollider args={[W, wallThickness, D]} position={[0, -H / 2, 0]} />
      {/* Ceiling */}
      <CuboidCollider args={[W, wallThickness, D]} position={[0, H / 2, 0]} />
      {/* Left wall */}
      <CuboidCollider args={[wallThickness, H, D]} position={[-W, 0, 0]} />
      {/* Right wall */}
      <CuboidCollider args={[wallThickness, H, D]} position={[W, 0, 0]} />
      {/* Back wall */}
      <CuboidCollider args={[W, H, wallThickness]} position={[0, 0, -D]} />
      {/* Front wall */}
      <CuboidCollider args={[W, H, wallThickness]} position={[0, 0, D]} />

      {TECH_STACK.map((tech, i) => (
        <TechSphere
          key={tech.label}
          label={tech.label}
          color={tech.color}
          position={[
            (Math.random() - 0.5) * 6,
            2 + i * 0.6,
            (Math.random() - 0.5) * 2,
          ]}
        />
      ))}

      {/* Lighting */}
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 8, 5]} intensity={1} castShadow />
      <pointLight position={[-4, 4, 2]} intensity={0.5} color="#00ffcc" />
    </Physics>
  );
}

export default function PhysicsSandbox() {
  return (
    <Canvas
      shadows
      camera={{ position: [0, 0, 12], fov: 50 }}
      style={{ background: 'transparent' }}
    >
      <Suspense fallback={null}>
        <PhysicsScene />
      </Suspense>
    </Canvas>
  );
}
