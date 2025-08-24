import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import { OrbitControls } from '@react-three/drei';
import { HeroShape3D } from './HeroShape3D';

type Scene3DProps = {
  shapes?: Array<{
    position: [number, number, number];
    color?: string;
    scale?: number;
  }>;
};

export function Scene3D({ shapes = [] }: Scene3DProps) {
  return (
    <div className="h-full w-full absolute inset-0">
      <Canvas camera={{ position: [0, 0, 5] }}>
        <Suspense fallback={null}>
          {shapes.map((shape, index) => (
            <HeroShape3D key={index} {...shape} />
          ))}
          <OrbitControls enableZoom={false} enablePan={false} />
        </Suspense>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
      </Canvas>
    </div>
  );
}
