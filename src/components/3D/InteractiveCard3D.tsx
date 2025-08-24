import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshWobbleMaterial } from '@react-three/drei';
import * as THREE from 'three';

type InteractiveCard3DProps = {
  position?: [number, number, number];
  scale?: number;
  color?: string;
  hoverColor?: string;
  onClick?: () => void;
};

export function InteractiveCard3D({
  position = [0, 0, 0],
  scale = 1,
  color = '#4f46e5',
  hoverColor = '#6366f1',
  onClick
}: InteractiveCard3DProps) {
  const mesh = useRef<THREE.Mesh>(null!);
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);

  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
      mesh.current.rotation.y += 0.01;
      if (hovered) {
        mesh.current.scale.lerp(new THREE.Vector3(1.2, 1.2, 1.2).multiplyScalar(scale), 0.1);
      } else {
        mesh.current.scale.lerp(new THREE.Vector3(1, 1, 1).multiplyScalar(scale), 0.1);
      }
    }
  });

  return (
    <mesh
      ref={mesh}
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        setClicked(!clicked);
        onClick?.();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        setHovered(false);
      }}
    >
      <boxGeometry args={[1, 1, 0.1]} />
      <MeshWobbleMaterial
        color={hovered ? hoverColor : color}
        factor={0.2}
        speed={0.5}
        transparent
        opacity={0.9}
      />
    </mesh>
  );
}
