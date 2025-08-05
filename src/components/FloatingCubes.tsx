import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const FloatingCubes = () => {
  const cubesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cubes = cubesRef.current?.children;
    if (!cubes) return;

    const animateCubes = () => {
      Array.from(cubes).forEach((cube, index) => {
        const element = cube as HTMLElement;
        const delay = index * 0.5;
        const duration = 8 + Math.random() * 4;
        
        element.style.animationDelay = `${delay}s`;
        element.style.animationDuration = `${duration}s`;
      });
    };

    animateCubes();
  }, []);

  const floatAnimation = {
    y: [0, -20, 0],
    x: [0, 10, 0],
    rotateX: [0, 360],
    rotateY: [0, 360],
    transition: {
      duration: 8,
      repeat: Infinity,
      ease: "easeInOut" as const
    }
  };

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <div ref={cubesRef}>
        {/* Large cube - top right */}
        <motion.div
          animate={floatAnimation}
          className="absolute top-20 right-20 w-16 h-16 opacity-20"
          style={{
            background: 'linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(var(--secondary)) 100%)',
            transform: 'rotateX(45deg) rotateY(45deg)',
            filter: 'blur(1px)',
          }}
        />

        {/* Medium cube - left side */}
        <motion.div
          animate={{...floatAnimation, transition: {...floatAnimation.transition, delay: 2}}}
          className="absolute top-1/3 left-10 w-12 h-12 opacity-15"
          style={{
            background: 'linear-gradient(135deg, hsl(var(--secondary)) 0%, hsl(var(--accent)) 100%)',
            transform: 'rotateX(45deg) rotateY(45deg)',
            animationDelay: '2s',
            filter: 'blur(1px)',
          }}
        />

        {/* Small cube - center */}
        <motion.div
          animate={{...floatAnimation, transition: {...floatAnimation.transition, delay: 4}}}
          className="absolute top-2/3 left-1/2 w-8 h-8 opacity-25"
          style={{
            background: 'linear-gradient(135deg, hsl(var(--accent)) 0%, hsl(var(--primary)) 100%)',
            transform: 'rotateX(45deg) rotateY(45deg)',
            animationDelay: '4s',
            filter: 'blur(0.5px)',
          }}
        />

        {/* Tiny cube - bottom left */}
        <motion.div
          animate={{...floatAnimation, transition: {...floatAnimation.transition, delay: 6}}}
          className="absolute bottom-32 left-1/4 w-6 h-6 opacity-30"
          style={{
            background: 'linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(var(--accent)) 100%)',
            transform: 'rotateX(45deg) rotateY(45deg)',
            animationDelay: '6s',
          }}
        />

        {/* Another medium cube - bottom right */}
        <motion.div
          animate={{...floatAnimation, transition: {...floatAnimation.transition, delay: 1}}}
          className="absolute bottom-40 right-1/3 w-10 h-10 opacity-20"
          style={{
            background: 'linear-gradient(135deg, hsl(var(--secondary)) 0%, hsl(var(--primary)) 100%)',
            transform: 'rotateX(45deg) rotateY(45deg)',
            animationDelay: '1s',
            filter: 'blur(1px)',
          }}
        />

        {/* Floating particles */}
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full opacity-40"
            style={{
              background: i % 2 === 0 ? 'hsl(var(--primary))' : 'hsl(var(--accent))',
              left: `${20 + (i * 6)}%`,
              top: `${30 + (i * 3)}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.4, 0.8, 0.4],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: i * 0.2,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default FloatingCubes;