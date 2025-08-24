import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

type HeroShape3DProps = {
  color?: string;
  position?: [number, number, number];
  scale?: number;
  speed?: number;
  distortion?: number;
};

export function HeroShape3D({
  color = '#4f46e5',
  position = [0, 0, 0],
  scale = 1,
  speed = 1,
  distortion = 0.4
}: HeroShape3DProps) {
  const mesh = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * speed * 0.3) * 0.2;
      mesh.current.rotation.y = Math.sin(state.clock.elapsedTime * speed * 0.2) * 0.3;
      mesh.current.rotation.z = Math.sin(state.clock.elapsedTime * speed * 0.1) * 0.1;
    }
  });

  return (
    <mesh ref={mesh} position={position} scale={scale}>
      <torusKnotGeometry args={[1, 0.3, 100, 16]} />
      <MeshDistortMaterial
        color={color}
        speed={speed * 2}
        distort={distortion}
        radius={1}
        transparent
        opacity={0.8}
      />
    </mesh>
  );
}
