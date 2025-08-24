import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { MeshWobbleMaterial } from '@react-three/drei';

type FloatingElementsProps = {
  count?: number;
  speed?: number;
  color?: string;
};

export function FloatingElements({
  count = 5,
  speed = 0.5,
  color = '#4f46e5'
}: FloatingElementsProps) {
  const mesh = useRef<THREE.Group>(null!);
  
  const positions = useMemo(() => {
    const pos: THREE.Vector3[] = [];
    for (let i = 0; i < count; i++) {
      pos.push(new THREE.Vector3(
        Math.random() * 20 - 10,
        Math.random() * 20 - 10,
        Math.random() * 20 - 10
      ));
    }
    return pos;
  }, [count]);

  const rotations = useMemo(() => 
    Array.from({ length: count }, () => Math.random() * Math.PI),
    [count]
  );

  useFrame((state) => {
    if (mesh.current) {
      positions.forEach((pos, i) => {
        const child = mesh.current.children[i];
        if (child) {
          child.position.y = pos.y + Math.sin(state.clock.elapsedTime * speed + i) * 2;
          child.rotation.x = rotations[i] + state.clock.elapsedTime * speed * 0.5;
          child.rotation.y = rotations[i] + state.clock.elapsedTime * speed * 0.3;
        }
      });
    }
  });

  return (
    <group ref={mesh}>
      {positions.map((pos, i) => (
        <mesh key={i} position={pos} scale={[0.5, 0.5, 0.5]}>
          <octahedronGeometry args={[1]} />
          <MeshWobbleMaterial
            color={color}
            factor={0.4}
            speed={speed}
            transparent
            opacity={0.7}
          />
        </mesh>
      ))}
    </group>
  );
}
