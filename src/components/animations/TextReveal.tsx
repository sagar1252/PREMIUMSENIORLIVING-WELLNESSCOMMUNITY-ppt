import React from 'react';
import { motion } from 'framer-motion';

interface TextRevealProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
  isEditing?: boolean;
}

export const TextReveal: React.FC<TextRevealProps> = ({ text, className, style, delay = 0, isEditing = false }) => {
  // If editing, disable animation so the user can easily select and edit text
  if (isEditing) {
    return (
      <div className={className} style={style} suppressContentEditableWarning>
        {text}
      </div>
    );
  }

  // Split text by lines, then by words for a staggered cinematic reveal
  const lines = text.split('\n');

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: delay * i },
    }),
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        type: 'spring',
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 40,
      filter: 'blur(10px)',
      transition: {
        type: 'spring',
        damping: 12,
        stiffness: 100,
      },
    },
  };

  return (
    <motion.div
      style={style}
      className={className}
      variants={container}
      initial="hidden"
      animate="visible"
    >
      {lines.map((line, lineIndex) => {
        const words = line.split(' ');
        return (
          <div key={`${line}-${lineIndex}`} style={{ display: 'block', clipPath: 'inset(-10px -40px 0 -40px)' }}>
            {words.map((word, wordIndex) => (
              <motion.span
                variants={child}
                style={{ display: 'inline-block', marginRight: '0.25em' }}
                key={`${word}-${wordIndex}`}
              >
                {word}
              </motion.span>
            ))}
          </div>
        );
      })}
    </motion.div>
  );
};
