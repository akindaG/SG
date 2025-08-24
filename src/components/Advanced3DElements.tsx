import React, { Suspense, useMemo, useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, Box, Torus, Octahedron } from '@react-three/drei';
import * as THREE from 'three';

// Performance-optimized floating orbs with reduced complexity
const FloatingOrbs = React.memo(({ count = 3, intensity = 1 }: { count?: number; intensity?: number }) => {
  const meshRefs = useRef<THREE.Mesh[]>([]);
  
  const orbs = useMemo(() => 
    Array.from({ length: Math.min(count, 5) }, (_, i) => ({
      position: [
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 10
      ] as [number, number, number],
      scale: 0.3 + Math.random() * 0.4,
      color: `hsl(${180 + i * 30}, 70%, 60%)`,
      speed: 0.5 + Math.random() * 0.3,
    })), [count]
  );

  useFrame((state) => {
    meshRefs.current.forEach((mesh, i) => {
      if (mesh) {
        const orb = orbs[i];
        mesh.position.y = orb.position[1] + Math.sin(state.clock.elapsedTime * orb.speed) * intensity;
        mesh.rotation.x = state.clock.elapsedTime * 0.2;
        mesh.rotation.y = state.clock.elapsedTime * 0.3;
      }
    });
  });

  return (
    <>
      {orbs.map((orb, i) => (
        <Sphere
          key={i}
          ref={(el) => el && (meshRefs.current[i] = el)}
          position={orb.position}
          args={[orb.scale, 8, 6]} // Reduced segments for performance
        >
          <meshStandardMaterial color={orb.color} transparent opacity={0.6} />
        </Sphere>
      ))}
    </>
  );
});

// Optimized interactive shapes with mouse tracking
const InteractiveShapes = React.memo(({ intensity = 1 }: { intensity?: number }) => {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const meshRefs = useRef<THREE.Mesh[]>([]);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      setMouse({
        x: (event.clientX / window.innerWidth) * 2 - 1,
        y: -(event.clientY / window.innerHeight) * 2 + 1,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const shapes = useMemo(() => [
    { Component: Box, position: [-2, 0, 0], args: [0.8, 0.8, 0.8], color: '#60a5fa' },
    { Component: Torus, position: [2, 0, 0], args: [0.5, 0.2, 6, 8], color: '#34d399' }, // Reduced segments
    { Component: Octahedron, position: [0, 2, 0], args: [0.6], color: '#f472b6' },
  ], []);

  useFrame(() => {
    meshRefs.current.forEach((mesh, i) => {
      if (mesh) {
        mesh.rotation.x += 0.01 * intensity;
        mesh.rotation.y += 0.01 * intensity;
        mesh.position.x += (mouse.x * 0.5 - mesh.position.x) * 0.02;
        mesh.position.y += (mouse.y * 0.5 - mesh.position.y) * 0.02;
      }
    });
  });

  return (
    <>
      {shapes.map((shape, i) => (
        <shape.Component
          key={i}
          ref={(el) => el && (meshRefs.current[i] = el)}
          position={shape.position}
          args={shape.args}
        >
          <meshStandardMaterial color={shape.color} transparent opacity={0.7} />
        </shape.Component>
      ))}
    </>
  );
});

// Highly optimized particle field with instanced meshes
const ParticleField = React.memo(({ count = 50, intensity = 1 }: { count?: number; intensity?: number }) => {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const particleCount = Math.min(count, 100); // Cap particles for performance
  
  const particles = useMemo(() => 
    Array.from({ length: particleCount }, () => ({
      position: new THREE.Vector3(
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20
      ),
      velocity: new THREE.Vector3(
        (Math.random() - 0.5) * 0.02,
        (Math.random() - 0.5) * 0.02,
        (Math.random() - 0.5) * 0.02
      ),
    })), [particleCount]
  );

  useFrame(() => {
    if (!meshRef.current) return;

    const dummy = new THREE.Object3D();
    particles.forEach((particle, i) => {
      particle.position.add(particle.velocity.clone().multiplyScalar(intensity));
      
      // Boundary check for performance
      if (Math.abs(particle.position.x) > 10) particle.velocity.x *= -1;
      if (Math.abs(particle.position.y) > 10) particle.velocity.y *= -1;
      if (Math.abs(particle.position.z) > 10) particle.velocity.z *= -1;

      dummy.position.copy(particle.position);
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, particleCount]}>
      <sphereGeometry args={[0.02, 4, 3]} /> {/* Very low poly spheres */}
      <meshBasicMaterial color="#60a5fa" transparent opacity={0.6} />
    </instancedMesh>
  );
});

// Simplified energy rings
const EnergyRings = React.memo(({ count = 3, intensity = 1 }: { count?: number; intensity?: number }) => {
  const meshRefs = useRef<THREE.Mesh[]>([]);
  
  const rings = useMemo(() => 
    Array.from({ length: Math.min(count, 4) }, (_, i) => ({
      radius: 1 + i * 0.5,
      speed: 0.5 + i * 0.2,
      color: `hsl(${180 + i * 60}, 70%, 60%)`,
    })), [count]
  );

  useFrame((state) => {
    meshRefs.current.forEach((mesh, i) => {
      if (mesh) {
        const ring = rings[i];
        mesh.rotation.z = state.clock.elapsedTime * ring.speed * intensity;
        mesh.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
      }
    });
  });

  return (
    <>
      {rings.map((ring, i) => (
        <Torus
          key={i}
          ref={(el) => el && (meshRefs.current[i] = el)}
          args={[ring.radius, 0.05, 4, 8]} // Reduced segments
        >
          <meshBasicMaterial color={ring.color} transparent opacity={0.4} />
        </Torus>
      ))}
    </>
  );
});

// Optimized Scene3D with performance controls
interface Scene3DProps {
  variant?: 'orbs' | 'shapes' | 'particles' | 'rings' | 'mixed';
  intensity?: number;
  interactive?: boolean;
}

export const Scene3D = React.memo(({ 
  variant = 'orbs', 
  intensity = 1, 
  interactive = false 
}: Scene3DProps) => {
  const renderScene = () => {
    switch (variant) {
      case 'orbs':
        return <FloatingOrbs count={3} intensity={intensity} />;
      case 'shapes':
        return <InteractiveShapes intensity={intensity} />;
      case 'particles':
        return <ParticleField count={30} intensity={intensity} />; // Reduced count
      case 'rings':
        return <EnergyRings count={2} intensity={intensity} />; // Reduced count
      case 'mixed':
        return (
          <>
            <FloatingOrbs count={2} intensity={intensity * 0.8} />
            <ParticleField count={20} intensity={intensity * 0.6} />
          </>
        );
      default:
        return <FloatingOrbs count={3} intensity={intensity} />;
    }
  };

  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        dpr={Math.min(window.devicePixelRatio, 2)} // Cap DPR for performance
        performance={{ min: 0.5 }} // Performance degradation settings
        frameloop="demand" // Only render when needed
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.3} />
          <pointLight position={[10, 10, 10]} intensity={0.5} />
          {renderScene()}
          {interactive && <OrbitControls enableZoom={false} enablePan={false} />}
        </Suspense>
      </Canvas>
    </div>
  );
});

// Lightweight 2D interactive elements (no changes needed - already optimized)
export const Interactive2DElements = React.memo(() => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      {/* Cursor follower */}
      <div
        className="fixed w-4 h-4 bg-cyan-400/30 rounded-full pointer-events-none z-50 mix-blend-screen"
        style={{
          left: mousePos.x - 8,
          top: mousePos.y - 8,
          transition: 'all 0.1s ease-out',
        }}
      />
      
      {/* Floating geometric shapes - reduced count */}
      {Array.from({ length: 3 }).map((_, i) => (
        <div
          key={i}
          className="fixed w-2 h-2 bg-blue-400/20 rotate-45 pointer-events-none animate-pulse"
          style={{
            left: `${20 + i * 30}%`,
            top: `${30 + i * 20}%`,
            animationDelay: `${i * 0.5}s`,
            animationDuration: '3s',
          }}
        />
      ))}
    </>
  );
});

Scene3D.displayName = 'Scene3D';
FloatingOrbs.displayName = 'FloatingOrbs';
InteractiveShapes.displayName = 'InteractiveShapes';
ParticleField.displayName = 'ParticleField';
EnergyRings.displayName = 'EnergyRings';
Interactive2DElements.displayName = 'Interactive2DElements';
