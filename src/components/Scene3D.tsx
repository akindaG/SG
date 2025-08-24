import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { AnimatedShape } from './AnimatedShape';

type Scene3DProps = {
  className?: string;
  shapes?: Array<{
    position: [number, number, number];
    color?: string;
    scale?: number;
  }>;
};

export function Scene3D({ className, shapes = [] }: Scene3DProps) {
  return (
    <div className={`h-[40vh] ${className || ''}`}>
      <Canvas camera={{ position: [0, 0, 5] }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} />
        {shapes.map((shape, index) => (
          <AnimatedShape key={index} {...shape} />
        ))}
        <OrbitControls enableZoom={false} />
      </Canvas>
    </div>
  );
}
