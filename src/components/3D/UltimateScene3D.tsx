import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, EffectComposer, Bloom, ChromaticAberration, Vignette } from '@react-three/drei';
import { ParticleField } from './ParticleField';
import { FloatingElements } from './FloatingElements';
import { HeroShape3D } from './HeroShape3D';
import { 
  DNAHelix, 
  MorphingCrystal, 
  HolographicRings, 
  DataCubes, 
  EnergyOrb, 
  Glowing3DText, 
  GeometricTunnel, 
  QuantumField 
} from '../Advanced3DElements';

interface UltimateScene3DProps {
  preset?: 'ultimate' | 'cosmic' | 'cyber' | 'quantum' | 'energy' | 'minimal';
  className?: string;
  enableControls?: boolean;
  showText?: boolean;
  text?: string;
}

// Lighting setup for different moods
function SceneLighting({ preset }: { preset: string }) {
  switch (preset) {
    case 'cosmic':
      return (
        <>
          <ambientLight intensity={0.3} color="#4c1d95" />
          <pointLight position={[10, 10, 10]} intensity={1} color="#8b5cf6" />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ec4899" />
          <spotLight position={[0, 20, 0]} intensity={2} color="#3b82f6" angle={0.3} />
        </>
      );
    case 'cyber':
      return (
        <>
          <ambientLight intensity={0.2} color="#001122" />
          <pointLight position={[5, 5, 5]} intensity={1.5} color="#00ffff" />
          <pointLight position={[-5, -5, -5]} intensity={1} color="#ff0080" />
          <directionalLight position={[0, 10, 5]} intensity={1} color="#00ff00" />
        </>
      );
    case 'quantum':
      return (
        <>
          <ambientLight intensity={0.4} color="#1e1b4b" />
          <pointLight position={[0, 0, 10]} intensity={2} color="#6366f1" />
          <hemisphereLight skyColor="#4338ca" groundColor="#1e1b4b" intensity={0.5} />
        </>
      );
    case 'energy':
      return (
        <>
          <ambientLight intensity={0.3} color="#0f172a" />
          <pointLight position={[0, 0, 0]} intensity={3} color="#fbbf24" />
          <pointLight position={[10, 10, 10]} intensity={1} color="#f59e0b" />
          <pointLight position={[-10, -10, -10]} intensity={1} color="#ef4444" />
        </>
      );
    default:
      return (
        <>
          <ambientLight intensity={0.4} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <pointLight position={[-10, -10, -10]} intensity={0.5} />
        </>
      );
  }
}

// Scene content based on preset
function SceneContent({ preset, showText, text }: { preset: string; showText?: boolean; text?: string }) {
  switch (preset) {
    case 'ultimate':
      return (
        <>
          <ParticleField count={3000} />
          <FloatingElements count={15} />
          <HeroShape3D position={[0, 0, 0]} />
          <DNAHelix position={[8, 2, -5]} scale={0.8} />
          <MorphingCrystal position={[-8, -2, -3]} scale={1.2} />
          <HolographicRings position={[0, 5, -8]} scale={0.6} />
          <DataCubes count={30} spread={15} />
          <EnergyOrb position={[0, -5, -10]} scale={0.8} />
          <GeometricTunnel position={[0, 0, -15]} scale={0.5} />
          <QuantumField position={[0, 0, 0]} scale={0.8} />
          {showText && <Glowing3DText text={text} position={[0, 8, -5]} scale={0.5} />}
        </>
      );
      
    case 'cosmic':
      return (
        <>
          <ParticleField count={2000} />
          <HolographicRings position={[0, 0, -5]} scale={1} />
          <MorphingCrystal position={[6, 3, -8]} scale={1.5} />
          <MorphingCrystal position={[-6, -3, -8]} scale={1.2} />
          <GeometricTunnel position={[0, 0, -20]} scale={0.8} />
          <QuantumField position={[0, 0, 0]} scale={1.2} />
          {showText && <Glowing3DText text={text} position={[0, 6, -3]} scale={0.4} />}
        </>
      );
      
    case 'cyber':
      return (
        <>
          <DataCubes count={40} spread={20} />
          <DNAHelix position={[0, 0, -8]} scale={1.2} />
          <HolographicRings position={[8, 0, -5]} scale={0.8} />
          <HolographicRings position={[-8, 0, -5]} scale={0.8} />
          <EnergyOrb position={[0, 8, -12]} scale={0.6} />
          {showText && <Glowing3DText text={text} position={[0, -6, -3]} scale={0.3} />}
        </>
      );
      
    case 'quantum':
      return (
        <>
          <QuantumField position={[0, 0, 0]} scale={1.5} />
          <EnergyOrb position={[0, 0, -8]} scale={1.2} />
          <HolographicRings position={[0, 0, 0]} scale={1.5} />
          <ParticleField count={1500} />
          {showText && <Glowing3DText text={text} position={[0, 5, -5]} scale={0.4} />}
        </>
      );
      
    case 'energy':
      return (
        <>
          <EnergyOrb position={[0, 0, 0]} scale={1.5} />
          <EnergyOrb position={[10, 5, -8]} scale={0.8} />
          <EnergyOrb position={[-10, -5, -8]} scale={0.8} />
          <ParticleField count={2500} />
          <HolographicRings position={[0, 0, -10]} scale={1.2} />
          {showText && <Glowing3DText text={text} position={[0, 8, -3]} scale={0.3} />}
        </>
      );
      
    case 'minimal':
      return (
        <>
          <ParticleField count={800} />
          <MorphingCrystal position={[0, 0, -5]} scale={1} />
          <HolographicRings position={[0, 0, -8]} scale={0.6} />
          {showText && <Glowing3DText text={text} position={[0, 4, -3]} scale={0.3} />}
        </>
      );
      
    default:
      return (
        <>
          <ParticleField count={1500} />
          <FloatingElements count={10} />
          <HeroShape3D position={[0, 0, -5]} />
        </>
      );
  }
}

export function UltimateScene3D({ 
  preset = 'ultimate', 
  className = '', 
  enableControls = false,
  showText = false,
  text = 'SNOWGROWTH'
}: UltimateScene3DProps) {
  return (
    <div className={`w-full h-full ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 10], fov: 60 }}
        gl={{ 
          antialias: true, 
          alpha: true,
          powerPreference: "high-performance"
        }}
        dpr={[1, 2]}
      >
        <Suspense fallback={null}>
          <SceneLighting preset={preset} />
          
          <SceneContent preset={preset} showText={showText} text={text} />
          
          {/* Environment and Effects */}
          <Environment preset="night" />
          
          {enableControls && (
            <OrbitControls
              enablePan={false}
              enableZoom={false}
              enableRotate={true}
              autoRotate={true}
              autoRotateSpeed={0.5}
              maxPolarAngle={Math.PI / 2}
              minPolarAngle={Math.PI / 2}
            />
          )}
          
          {/* Post-processing effects */}
          <EffectComposer>
            <Bloom
              intensity={0.5}
              luminanceThreshold={0.2}
              luminanceSmoothing={0.9}
              height={300}
            />
            <ChromaticAberration
              offset={[0.001, 0.001]}
            />
            <Vignette
              eskil={false}
              offset={0.1}
              darkness={0.5}
            />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  );
}

// Preset configurations for easy use
export const UltimateScene3DPresets = {
  ultimate: {
    preset: 'ultimate' as const,
    showText: true,
    text: 'SNOWGROWTH'
  },
  cosmic: {
    preset: 'cosmic' as const,
    showText: true,
    text: 'COSMIC'
  },
  cyber: {
    preset: 'cyber' as const,
    showText: true,
    text: 'CYBER'
  },
  quantum: {
    preset: 'quantum' as const,
    showText: true,
    text: 'QUANTUM'
  },
  energy: {
    preset: 'energy' as const,
    showText: true,
    text: 'ENERGY'
  },
  minimal: {
    preset: 'minimal' as const,
    showText: false
  }
};
