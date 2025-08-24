import React, { useEffect, useState } from 'react';

interface Snowflake {
  id: number;
  x: number;
  y: number;
  size: number;
  speed: number;
  opacity: number;
  drift: number;
}

interface SnowfallProps {
  density?: number; // Number of snowflakes (default: 100)
  speed?: number; // Fall speed multiplier (default: 1)
  wind?: number; // Wind effect strength (default: 0.5)
}

export const Snowfall: React.FC<SnowfallProps> = ({ 
  density = 100, 
  speed = 1, 
  wind = 0.5 
}) => {
  const [snowflakes, setSnowflakes] = useState<Snowflake[]>([]);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  // Initialize snowflakes
  useEffect(() => {
    const updateDimensions = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);

    const initialSnowflakes: Snowflake[] = Array.from({ length: density }, (_, i) => ({
      id: i,
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: Math.random() * 4 + 2, // 2-6px
      speed: Math.random() * 2 + 1, // 1-3px per frame
      opacity: Math.random() * 0.6 + 0.4, // 0.4-1.0
      drift: Math.random() * 2 - 1, // -1 to 1
    }));

    setSnowflakes(initialSnowflakes);

    return () => window.removeEventListener('resize', updateDimensions);
  }, [density]);

  // Animate snowflakes
  useEffect(() => {
    const animateSnowflakes = () => {
      setSnowflakes(prev => 
        prev.map(flake => {
          let newY = flake.y + flake.speed * speed;
          let newX = flake.x + Math.sin(newY * 0.01) * flake.drift * wind;

          // Reset snowflake when it goes off screen
          if (newY > dimensions.height + 10) {
            newY = -10;
            newX = Math.random() * dimensions.width;
          }

          // Keep snowflakes within horizontal bounds
          if (newX > dimensions.width + 10) {
            newX = -10;
          } else if (newX < -10) {
            newX = dimensions.width + 10;
          }

          return {
            ...flake,
            x: newX,
            y: newY,
          };
        })
      );
    };

    const intervalId = setInterval(animateSnowflakes, 50); // ~20 FPS
    return () => clearInterval(intervalId);
  }, [dimensions, speed, wind]);

  return (
    <div 
      className="fixed inset-0 pointer-events-none z-50"
      style={{ 
        width: '100vw', 
        height: '100vh',
        overflow: 'hidden'
      }}
    >
      {snowflakes.map(flake => (
        <div
          key={flake.id}
          className="absolute rounded-full bg-white"
          style={{
            left: `${flake.x}px`,
            top: `${flake.y}px`,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            opacity: flake.opacity,
            boxShadow: `0 0 ${flake.size}px rgba(255, 255, 255, 0.3)`,
            transform: 'translate(-50%, -50%)',
          }}
        />
      ))}
    </div>
  );
};
