import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Mesh } from 'three';

type AnimatedShapeProps = {
  position?: [number, number, number];
  color?: string;
  hoverColor?: string;
  scale?: number;
  rotationSpeed?: number;
};

export function AnimatedShape({
  position = [0, 0, 0],
  color = '#2563eb',
  hoverColor = '#1d4ed8',
  scale = 1,
  rotationSpeed = 0.01
}: AnimatedShapeProps) {
  const mesh = useRef<Mesh>(null!);
  
  useFrame((state, delta) => {
    mesh.current.rotation.x += delta * rotationSpeed;
    mesh.current.rotation.y += delta * rotationSpeed;
  });

  return (
    <mesh
      ref={mesh}
      position={position}
      scale={scale}
      onPointerOver={(e) => (e.object.material.color.set(hoverColor))}
      onPointerOut={(e) => (e.object.material.color.set(color))}
    >
      <octahedronGeometry />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}
