import React from 'react';
import { motion } from 'framer-motion';

interface KenBurnsImageProps {
  src: string;
  className?: string;
  style?: React.CSSProperties;
  duration?: number;
}

export const KenBurnsImage: React.FC<KenBurnsImageProps> = ({ src, className, style, duration = 20 }) => {
  return (
    <div className={className} style={{ ...style, overflow: 'hidden' }}>
      <motion.img
        src={src}
        alt=""
        className="w-full h-full object-cover"
        initial={{ scale: 1.05 }}
        animate={{ scale: 1.25, x: '-2%', y: '2%' }}
        transition={{
          duration: duration,
          ease: 'linear',
          repeat: Infinity,
          repeatType: 'reverse'
        }}
        style={{ pointerEvents: 'none' }}
      />
    </div>
  );
};
