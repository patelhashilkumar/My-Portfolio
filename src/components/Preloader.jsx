import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const columns = [
  { id: 1, left: '0%', delay: 1.4 },
  { id: 2, left: '20%', delay: 1.2 },
  { id: 3, left: '40%', delay: 1.0 },
  { id: 4, left: '60%', delay: 1.2 },
  { id: 5, left: '80%', delay: 1.4 },
];

const ease = [1, 0, 0.56, 1];

export default function Preloader() {
  const [complete, setComplete] = useState(false);
  const [textVisible, setTextVisible] = useState(true);

  useEffect(() => {
    // Hide text right before the center column starts lifting
    const textTimer = setTimeout(() => {
      setTextVisible(false);
    }, 750);

    // Completely unmount preloader once the slowest columns finish
    const finishTimer = setTimeout(() => {
      setComplete(true);
    }, 2500);

    // Prevent scrolling while preloader is active
    document.body.style.overflow = 'hidden';

    return () => {
      clearTimeout(textTimer);
      clearTimeout(finishTimer);
      document.body.style.overflow = '';
    };
  }, []);

  if (complete) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 99999,
        pointerEvents: textVisible ? 'auto' : 'none',
        overflow: 'hidden',
      }}
    >
      {/* 5 Vertical Black Columns */}
      {columns.map((col) => (
        <motion.div
          key={col.id}
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          transition={{
            delay: col.delay,
            duration: 1,
            ease: ease,
          }}
          style={{
            position: 'absolute',
            top: 0,
            left: col.left,
            width: '20.05%', // slightly overlapping to avoid subpixel gaps
            height: '100%',
            backgroundColor: '#000000',
            borderLeft: col.id > 1 ? '1px solid rgba(255, 255, 255, 0.12)' : 'none',
            transformOrigin: 'top',
            willChange: 'transform',
          }}
        />
      ))}

      {/* Elegant Center Title (fades out as shutter opens) */}
      <AnimatePresence>
        {textVisible && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10, transition: { duration: 0.35, ease: 'easeIn' } }}
            transition={{ duration: 0.5, delay: 0.1 }}
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 10,
              pointerEvents: 'none',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '13px',
                fontWeight: 600,
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: '#FFFFFF',
                opacity: 0.85,
              }}
            >
              Patel Hashil Kumar
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
