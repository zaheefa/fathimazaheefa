import { useEffect, useState, useCallback } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [trail, setTrail] = useState<{ x: number; y: number; id: number }[]>([]);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 400, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
  }, []);

  const moveCursor = useCallback((e: MouseEvent) => {
    cursorX.set(e.clientX);
    cursorY.set(e.clientY);
  }, [cursorX, cursorY]);

  const handleClick = useCallback((e: MouseEvent) => {
    setIsClicking(true);
    setTimeout(() => setIsClicking(false), 150);

    const newDot = { x: e.clientX, y: e.clientY, id: Date.now() };
    setTrail(prev => [...prev.slice(-8), newDot]);
  }, []);

  const handleMouseEnter = useCallback((e: MouseEvent) => {
    const target = e.target as HTMLElement;
    if (
      target.tagName === 'A' ||
      target.tagName === 'BUTTON' ||
      target.closest('a') ||
      target.closest('button') ||
      target.classList.contains('magnetic-wrap')
    ) {
      setIsHovering(true);
    }
  }, []);

  const handleMouseLeave = useCallback((e: MouseEvent) => {
    const target = e.target as HTMLElement;
    if (
      target.tagName === 'A' ||
      target.tagName === 'BUTTON' ||
      target.closest('a') ||
      target.closest('button')
    ) {
      setIsHovering(false);
    }
  }, []);

  useEffect(() => {
    if (isTouchDevice) return;

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mousedown', handleClick);
    window.addEventListener('mouseup', () => setIsClicking(false));
    document.addEventListener('mouseover', handleMouseEnter);
    document.addEventListener('mouseout', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mousedown', handleClick);
      window.removeEventListener('mouseup', () => setIsClicking(false));
      document.removeEventListener('mouseover', handleMouseEnter);
      document.removeEventListener('mouseout', handleMouseLeave);
    };
  }, [isTouchDevice, moveCursor, handleClick, handleMouseEnter, handleMouseLeave]);

  if (isTouchDevice) return null;

  return (
    <>
      {/* Main cursor */}
      <motion.div
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
        }}
        className="fixed pointer-events-none z-[9998] mix-blend-difference"
      >
        <motion.div
          animate={{
            scale: isClicking ? 0.8 : isHovering ? 1.5 : 1,
            opacity: isHovering ? 0.8 : 1,
          }}
          transition={{ duration: 0.15 }}
          className="relative -translate-x-1/2 -translate-y-1/2"
        >
          {/* Outer glow */}
          <motion.div
            animate={{
              scale: isHovering ? 2 : 1,
              opacity: isHovering ? 0.3 : 0.5,
            }}
            className="absolute inset-0 rounded-full bg-electric-blue blur-md"
          />
          {/* Core */}
          <div
            className="w-4 h-4 rounded-full bg-off-white relative"
            style={{
              boxShadow: `0 0 10px rgba(248, 250, 252, 0.8), 0 0 20px rgba(59, 130, 246, 0.5)`,
            }}
          />
        </motion.div>
      </motion.div>

      {/* Trailing cursor */}
      <motion.div
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
        }}
        className="fixed pointer-events-none z-[9997]"
      >
        <motion.div
          animate={{
            scale: isHovering ? 2.5 : 1.5,
          }}
          transition={{ duration: 0.3 }}
          className="relative -translate-x-1/2 -translate-y-1/2"
        >
          <div
            className="w-10 h-10 rounded-full border-2 border-electric-blue/50"
            style={{
              boxShadow: `0 0 15px rgba(59, 130, 246, 0.3), inset 0 0 15px rgba(59, 130, 246, 0.1)`,
            }}
          />
        </motion.div>
      </motion.div>

      {/* Click ripples */}
      {trail.map((dot) => (
        <motion.div
          key={dot.id}
          initial={{ scale: 0, opacity: 0.8 }}
          animate={{
            scale: 3,
            opacity: 0,
          }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="fixed pointer-events-none z-[9996]"
          style={{
            left: dot.x,
            top: dot.y,
            transform: 'translate(-50%, -50%)',
          }}
        >
          <div
            className="w-6 h-6 rounded-full border-2 border-neon-cyan"
            style={{
              boxShadow: `0 0 20px rgba(34, 211, 238, 0.5)`,
            }}
          />
        </motion.div>
      ))}

      {/* Gradient trail effect */}
      <motion.div
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
        }}
        className="fixed pointer-events-none z-[9995]"
      >
        <motion.div
          animate={{
            scale: isHovering ? 4 : 2.5,
          }}
          className="relative -translate-x-1/2 -translate-y-1/2 opacity-20 blur-xl"
        >
          <div className="w-12 h-12 rounded-full bg-gradient-to-r from-electric-blue via-neon-cyan to-neon-purple" />
        </motion.div>
      </motion.div>
    </>
  );
}
