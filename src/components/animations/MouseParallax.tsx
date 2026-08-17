import React, { useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface MouseParallaxProps {
  children: React.ReactNode;
  depth?: number; // How much it moves
  className?: string;
  style?: React.CSSProperties;
}

export const MouseParallax: React.FC<MouseParallaxProps> = ({ children, depth = 0.05, className, style }) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth the movement out using spring
  const springX = useSpring(x, { stiffness: 150, damping: 30, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 150, damping: 30, mass: 0.5 });

  // Transform coordinates into rotation/translation
  // We'll mostly just do subtle x/y translations for depth
  const xTransform = useTransform(springX, [-1, 1], [-depth * 100, depth * 100]);
  const yTransform = useTransform(springY, [-1, 1], [-depth * 100, depth * 100]);
  const rotateX = useTransform(springY, [-1, 1], [depth * 15, -depth * 15]);
  const rotateY = useTransform(springX, [-1, 1], [-depth * 15, depth * 15]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Calculate normalized mouse position from -1 to 1 based on window
      const normalizedX = (e.clientX / window.innerWidth) * 2 - 1;
      const normalizedY = (e.clientY / window.innerHeight) * 2 - 1;
      
      x.set(normalizedX);
      y.set(normalizedY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [x, y]);

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{
        ...style,
        x: xTransform,
        y: yTransform,
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
    >
      {children}
    </motion.div>
  );
};
