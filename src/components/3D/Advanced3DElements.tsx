import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Sphere, Box, Cylinder, Torus, Icosahedron, MeshDistortMaterial, MeshWobbleMaterial, Float, Sparkles, Stars, Cloud, Sky } from '@react-three/drei';
import * as THREE from 'three';

// DNA Helix Component
export function DNAHelix({ position = [0, 0, 0], scale = 1 }) {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.5;
    }
  });

  const helixPoints = useMemo(() => {
    const points = [];
    for (let i = 0; i < 50; i++) {
      const angle = (i / 50) * Math.PI * 8;
      const y = (i / 50) * 10 - 5;
      points.push([
        Math.cos(angle) * 2,
        y,
        Math.sin(angle) * 2
      ]);
      points.push([
        Math.cos(angle + Math.PI) * 2,
        y,
        Math.sin(angle + Math.PI) * 2
      ]);
    }
    return points;
  }, []);

  return (
    <group ref={groupRef} position={position} scale={scale}>
      {helixPoints.map((point, index) => (
        <Sphere key={index} position={point} args={[0.1, 8, 8]}>
          <meshStandardMaterial 
            color={index % 2 === 0 ? '#3b82f6' : '#ef4444'} 
            emissive={index % 2 === 0 ? '#1e40af' : '#dc2626'}
            emissiveIntensity={0.2}
          />
        </Sphere>
      ))}
    </group>
  );
}

// Morphing Crystal Formation
export function MorphingCrystal({ position = [0, 0, 0], scale = 1 }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.4;
      meshRef.current.rotation.z = Math.cos(state.clock.elapsedTime * 0.2) * 0.1;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <icosahedronGeometry args={[1, 2]} />
        <MeshDistortMaterial
          color="#8b5cf6"
          transparent
          opacity={0.8}
          distort={0.4}
          speed={2}
          roughness={0.1}
          metalness={0.8}
          emissive="#4c1d95"
          emissiveIntensity={0.3}
        />
      </mesh>
    </Float>
  );
}

// Holographic Ring System
export function HolographicRings({ position = [0, 0, 0], scale = 1 }) {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.x = state.clock.elapsedTime * 0.2;
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.3;
      groupRef.current.rotation.z = state.clock.elapsedTime * 0.1;
    }
  });

  return (
    <group ref={groupRef} position={position} scale={scale}>
      {[1, 1.5, 2, 2.5].map((radius, index) => (
        <Torus key={index} args={[radius, 0.05, 16, 100]}>
          <meshStandardMaterial
            color={`hsl(${180 + index * 30}, 70%, 60%)`}
            transparent
            opacity={0.6 - index * 0.1}
            emissive={`hsl(${180 + index * 30}, 70%, 30%)`}
            emissiveIntensity={0.4}
          />
        </Torus>
      ))}
      <Sparkles count={50} scale={4} size={2} speed={0.5} />
    </group>
  );
}

// Floating Data Cubes
export function DataCubes({ count = 20, spread = 10 }) {
  const cubes = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      position: [
        (Math.random() - 0.5) * spread,
        (Math.random() - 0.5) * spread,
        (Math.random() - 0.5) * spread
      ],
      rotation: [Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI],
      scale: 0.2 + Math.random() * 0.3,
      speed: 0.5 + Math.random() * 0.5,
      color: `hsl(${Math.random() * 360}, 70%, 60%)`
    }));
  }, [count, spread]);

  return (
    <group>
      {cubes.map((cube, index) => (
        <DataCube
          key={index}
          position={cube.position}
          rotation={cube.rotation}
          scale={cube.scale}
          speed={cube.speed}
          color={cube.color}
        />
      ))}
    </group>
  );
}

function DataCube({ position, rotation, scale, speed, color }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.01 * speed;
      meshRef.current.rotation.y += 0.01 * speed;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * speed) * 0.5;
    }
  });

  return (
    <Float speed={speed} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} position={position} rotation={rotation} scale={scale}>
        <boxGeometry args={[1, 1, 1]} />
        <MeshWobbleMaterial
          color={color}
          transparent
          opacity={0.8}
          factor={0.1}
          speed={2}
          wireframe={Math.random() > 0.5}
        />
      </mesh>
    </Float>
  );
}

// Energy Orb with Lightning
export function EnergyOrb({ position = [0, 0, 0], scale = 1 }) {
  const orbRef = useRef<THREE.Mesh>(null);
  const lightningRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (orbRef.current) {
      orbRef.current.rotation.y = state.clock.elapsedTime * 2;
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 3) * 0.2;
      orbRef.current.scale.setScalar(pulse * scale);
    }
    
    if (lightningRef.current) {
      lightningRef.current.rotation.z = state.clock.elapsedTime * 1.5;
    }
  });

  return (
    <group position={position}>
      {/* Core Orb */}
      <mesh ref={orbRef}>
        <sphereGeometry args={[1, 32, 32]} />
        <MeshDistortMaterial
          color="#00ffff"
          transparent
          opacity={0.7}
          distort={0.3}
          speed={3}
          emissive="#0080ff"
          emissiveIntensity={0.5}
        />
      </mesh>
      
      {/* Lightning Rings */}
      <group ref={lightningRef}>
        {[0, 60, 120].map((angle, index) => (
          <group key={index} rotation={[0, 0, (angle * Math.PI) / 180]}>
            <Torus args={[2, 0.02, 8, 50]} position={[0, 0, 0]}>
              <meshStandardMaterial
                color="#ffffff"
                emissive="#00ffff"
                emissiveIntensity={1}
              />
            </Torus>
          </group>
        ))}
      </group>
      
      <Sparkles count={100} scale={3} size={3} speed={2} />
    </group>
  );
}

// 3D Text with Glow Effect
export function Glowing3DText({ text = "SNOWGROWTH", position = [0, 0, 0], scale = 1 }) {
  const textRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (textRef.current) {
      textRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  return (
    <Float speed={1} rotationIntensity={0.2} floatIntensity={0.5}>
      <Text
        ref={textRef}
        position={position}
        scale={scale}
        color="#ffffff"
        fontSize={2}
        maxWidth={200}
        lineHeight={1}
        letterSpacing={0.02}
        textAlign="center"
        font="https://fonts.gstatic.com/s/raleway/v14/1Ptrg8zYS_SKggPNwK4vaqI.woff"
        anchorX="center"
        anchorY="middle"
      >
        {text}
        <meshStandardMaterial
          color="#ffffff"
          emissive="#3b82f6"
          emissiveIntensity={0.3}
          transparent
          opacity={0.9}
        />
      </Text>
    </Float>
  );
}

// Geometric Tunnel
export function GeometricTunnel({ position = [0, 0, 0], scale = 1 }) {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.z = state.clock.elapsedTime * 0.5;
    }
  });

  const rings = useMemo(() => {
    return Array.from({ length: 20 }, (_, i) => ({
      z: i * -2,
      scale: 1 + i * 0.1,
      opacity: 1 - i * 0.04
    }));
  }, []);

  return (
    <group ref={groupRef} position={position} scale={scale}>
      {rings.map((ring, index) => (
        <Torus key={index} args={[2, 0.1, 8, 32]} position={[0, 0, ring.z]} scale={ring.scale}>
          <meshStandardMaterial
            color="#8b5cf6"
            transparent
            opacity={ring.opacity}
            emissive="#4c1d95"
            emissiveIntensity={0.2}
          />
        </Torus>
      ))}
    </group>
  );
}

// Quantum Field Effect
export function QuantumField({ position = [0, 0, 0], scale = 1 }) {
  const pointsRef = useRef<THREE.Points>(null);
  
  const particles = useMemo(() => {
    const positions = new Float32Array(1000 * 3);
    const colors = new Float32Array(1000 * 3);
    
    for (let i = 0; i < 1000; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
      
      const color = new THREE.Color();
      color.setHSL(Math.random() * 0.3 + 0.5, 0.7, 0.6);
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }
    
    return { positions, colors };
  }, []);
  
  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.x = state.clock.elapsedTime * 0.1;
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.15;
    }
  });

  return (
    <points ref={pointsRef} position={position} scale={scale}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={1000}
          array={particles.positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={1000}
          array={particles.colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
      />
    </points>
  );
}
