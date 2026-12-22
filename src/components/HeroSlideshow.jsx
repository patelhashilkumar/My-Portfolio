import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { prefersReducedMotion } from '../utils/motion';

const images = [
  { src: '/assets/drone-sim-dashboard.webp', alt: 'Drone Sim 3D route planner' },
  { src: '/assets/mood-tracker.webp', alt: 'Mood tracker screen on a laptop' },
];

export default function HeroSlideshow() {
  const [index, setIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Smooth auto-advancing slideshow that pauses when hovered
  useEffect(() => {
    if (isHovered || prefersReducedMotion()) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [isHovered]);

  const handleAdvance = () => {
    setIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <motion.button
      type="button"
      onClick={handleAdvance}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0.001, rotate: -13, x: -9, y: -43 }}
      animate={{ opacity: 1, rotate: -2, x: 0, y: 0 }}
      whileHover={{ scale: 1.06, rotate: 0 }}
      whileTap={{ scale: 0.94 }}
      transition={{ duration: 0.8, ease: [0.44, 0, 0.56, 1] }}
      aria-label="Show next project picture"
      title="Show next picture"
      style={{
        display: 'inline-flex',
        verticalAlign: 'middle',
        position: 'relative',
        width: 'clamp(80px, 10vw, 140px)',
        height: 'clamp(50px, 6vw, 84px)',
        borderRadius: '22px',
        overflow: 'hidden',
        border: '2px solid #000000',
        boxShadow: '0 16px 36px rgba(0, 0, 0, 0.28)',
        margin: '0 12px',
        backgroundColor: '#000000',
        cursor: 'pointer',
        padding: 0,
        userSelect: 'none',
      }}
    >
      <AnimatePresence initial={false} mode="wait">
        <motion.img
          key={index}
          src={images[index].src}
          alt={images[index].alt}
          initial={{ y: '100%', opacity: 0.7 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-100%', opacity: 0.7 }}
          transition={{ duration: 0.55, ease: [0.44, 0, 0.56, 1] }}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            pointerEvents: 'none',
          }}
        />
      </AnimatePresence>
    </motion.button>
  );
}
