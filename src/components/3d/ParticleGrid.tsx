import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useStore } from '../../store/useStore';

const GRID_W = 60;
const GRID_H = 40;
const COUNT = GRID_W * GRID_H;

export default function ParticleGrid() {
  const meshRef = useRef<THREE.Points>(null!);
  const mousePosition = useStore((s) => s.mousePosition);

  const { positions, basePositions } = useMemo(() => {
    const pos = new Float32Array(COUNT * 3);
    const base = new Float32Array(COUNT * 3);
    let i = 0;
    for (let y = 0; y < GRID_H; y++) {
      for (let x = 0; x < GRID_W; x++) {
        const px = (x / (GRID_W - 1) - 0.5) * 24;
        const py = (y / (GRID_H - 1) - 0.5) * 16;
        pos[i] = base[i] = px; i++;
        pos[i] = base[i] = py; i++;
        pos[i] = base[i] = 0;  i++;
      }
    }
    return { positions: pos, basePositions: base };
  }, []);

  useFrame(({ clock, size }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime();
    const geo = meshRef.current.geometry;
    const pos = geo.attributes.position.array as Float32Array;

    // Normalize mouse to -1..1
    const mx = (mousePosition.x / size.width - 0.5) * 24;
    const my = -(mousePosition.y / size.height - 0.5) * 16;

    for (let i = 0; i < COUNT; i++) {
      const bi = i * 3;
      const bx = basePositions[bi];
      const by = basePositions[bi + 1];
      const dx = bx - mx;
      const dy = by - my;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const repulse = Math.max(0, 1 - dist / 3.5);

      // Wave + mouse repulsion
      pos[bi]     = bx + dx * repulse * 0.6 + Math.sin(t * 0.8 + by * 0.5) * 0.06;
      pos[bi + 1] = by + dy * repulse * 0.6 + Math.cos(t * 0.6 + bx * 0.5) * 0.06;
      pos[bi + 2] = Math.sin(t * 0.5 + bx * 0.3 + by * 0.3) * 0.3 + repulse * 1.2;
    }
    geo.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={COUNT}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        color="#00ffcc"
        transparent
        opacity={0.55}
        sizeAttenuation
        fog={false}
      />
    </points>
  );
}
