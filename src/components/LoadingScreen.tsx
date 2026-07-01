import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      setTimeout(() => setShowContent(true), 500);
      setTimeout(() => onComplete(), 2500);
    }
  }, [progress, onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.1 }}
        transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        className="loading-screen"
      >
        {!showContent ? (
          <div className="flex flex-col items-center gap-8">
            {/* Animated Logo */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
              className="relative"
            >
              <div className="relative w-24 h-24">
                {/* Outer rotating ring */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-0 rounded-full border-2 border-transparent border-t-electric-blue border-r-neon-cyan"
                />
                {/* Inner rotating ring */}
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-2 rounded-full border-2 border-transparent border-b-neon-purple border-l-electric-blue"
                />
                {/* Center glowing orb */}
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.8, 1, 0.8]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-4 rounded-full bg-gradient-to-br from-electric-blue via-neon-cyan to-neon-purple"
                  style={{ filter: 'blur(8px)' }}
                />
                <div className="absolute inset-5 rounded-full bg-deep-navy flex items-center justify-center">
                  <span className="text-2xl font-display font-bold gradient-text">Z</span>
                </div>
              </div>
            </motion.div>

            {/* Progress bar */}
            <div className="w-64 h-1 bg-deep-navy rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ duration: 0.1 }}
                className="h-full bg-gradient-to-r from-electric-blue via-neon-cyan to-neon-purple rounded-full"
                style={{ boxShadow: '0 0 20px rgba(59, 130, 246, 0.6)' }}
              />
            </div>

            {/* Loading text */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-sm tracking-[0.3em] uppercase text-off-white/60"
            >
              {progress < 100 ? 'Loading...' : 'Ready'}
            </motion.p>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            {/* Logo reveal animation */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
              className="relative"
            >
              <motion.h1
                className="text-6xl md:text-8xl font-display font-bold shimmer-logo"
              >
                ZAHEEFA
              </motion.h1>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="mt-4 h-0.5 bg-gradient-to-r from-transparent via-neon-cyan to-transparent origin-left"
              />
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-4 text-lg tracking-[0.2em] uppercase text-off-white/60"
              >
                Creative Portfolio
              </motion.p>
            </motion.div>

            {/* Particle burst */}
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                initial={{
                  x: 0,
                  y: 0,
                  opacity: 1,
                  scale: 1
                }}
                animate={{
                  x: (Math.random() - 0.5) * 400,
                  y: (Math.random() - 0.5) * 400,
                  opacity: 0,
                  scale: 0
                }}
                transition={{
                  duration: 1,
                  delay: 0.2,
                  ease: [0.23, 1, 0.32, 1]
                }}
                className="absolute left-1/2 top-1/2 w-2 h-2 rounded-full"
                style={{
                  background: i % 2 === 0
                    ? 'var(--electric-blue)'
                    : i % 3 === 0
                      ? 'var(--neon-cyan)'
                      : 'var(--neon-purple)',
                  boxShadow: `0 0 10px ${i % 2 === 0 ? 'var(--electric-blue)' : 'var(--neon-cyan)'}`
                }}
              />
            ))}
          </motion.div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
