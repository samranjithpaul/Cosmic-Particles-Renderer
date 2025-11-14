'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

interface ThankYouSceneProps {
  onRestart?: () => void;
}

export default function ThankYouScene({ onRestart }: ThankYouSceneProps) {
  const [dimensions, setDimensions] = useState({ width: 1920, height: 1080 });
  const [mounted, setMounted] = useState(false);
  const [particlePositions, setParticlePositions] = useState<
    Array<{ x: number; delay: number; duration: number }>
  >([]);

  useEffect(() => {
    setMounted(true);
    if (typeof window !== 'undefined') {
      setDimensions({ width: window.innerWidth, height: window.innerHeight });

      const positions = Array.from({ length: 40 }).map(() => ({
        x: Math.random() * window.innerWidth,
        delay: Math.random() * 4,
        duration: 4 + Math.random() * 3,
      }));
      setParticlePositions(positions);

      const handleResize = () => {
        setDimensions({ width: window.innerWidth, height: window.innerHeight });
        const newPositions = Array.from({ length: 40 }).map(() => ({
          x: Math.random() * window.innerWidth,
          delay: Math.random() * 4,
          duration: 4 + Math.random() * 3,
        }));
        setParticlePositions(newPositions);
      };

      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }
  }, []);

  return (
    <div className="fixed inset-0 bg-black z-50 flex items-center justify-center overflow-hidden">

      {/* SPIRAL GALAXY */}
      <div className="absolute inset-0 flex items-center justify-center z-0">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="relative w-[32rem] h-[32rem]"
        >
          {Array.from({ length: 180 }).map((_, i) => {
            const t = i * 0.15;
            const a = 3.4;
            const r = a * t;

            const x = r * Math.cos(t);
            const y = r * Math.sin(t);

            return (
              <motion.div
                key={i}
                className="absolute w-[3px] h-[3px] bg-purple-300/80 blur-[2px] rounded-full"
                style={{
                  left: `calc(50% + ${x}px)`,
                  top: `calc(50% + ${y}px)`,
                }}
                animate={{ opacity: [0.2, 1, 0.2], scale: [0.7, 1.2, 0.7] }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  delay: i * 0.01,
                }}
              />
            );
          })}
        </motion.div>
      </div>

      {/* TEXT */}
      <motion.div
        className="text-center px-8 relative z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 2, delay: 0.5 }}
      >
        <motion.h1
          className="text-4xl md:text-6xl font-light text-white mb-6"
          animate={{ opacity: 1 }}
        >
          Visualization Complete
        </motion.h1>

        <motion.p
          className="text-xl md:text-2xl text-purple-200 font-light"
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 1.5 }}
        >
          You have successfully explored this interactive astronomical dataset.
        </motion.p>

        {onRestart && (
          <motion.button
            onClick={onRestart}
            className="mt-12 px-8 py-3 rounded-full text-white border border-white/20 hover:bg-white/10 transition"
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 3 }}
          >
            Restart Visualization
          </motion.button>
        )}
      </motion.div>

      {/* BACKGROUND FLOATING PARTICLES */}
      {mounted &&
        particlePositions.map((pos, i) => (
          <motion.div
            key={i}
            className="absolute w-[2px] h-[2px] bg-white/80 rounded-full"
            initial={{ x: pos.x, y: dimensions.height + 50, opacity: 0 }}
            animate={{ y: -50, opacity: [0, 1, 0] }}
            transition={{
              duration: pos.duration,
              repeat: Infinity,
              delay: pos.delay,
            }}
          />
        ))}
    </div>
  );
}
