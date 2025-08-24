import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { FloatingElements } from './FloatingElements';
import { ParticleField } from './ParticleField';

type Background3DProps = {
  density?: number;
  speed?: number;
  color?: string;
};

export function Background3D({
  density = 50,
  speed = 0.5,
  color = '#4f46e5'
}: Background3DProps) {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 5] }}>
        <Suspense fallback={null}>
          <ParticleField count={density} speed={speed} color={color} />
          <FloatingElements count={5} speed={speed * 0.5} color={color} />
          <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} />
        </Suspense>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
      </Canvas>
    </div>
  );
}
