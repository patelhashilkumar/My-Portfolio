import React from 'react';
import { motion } from 'framer-motion';

const tools = ['Python', 'React', 'FastAPI', 'Three.js', 'OpenCV'];

export default function HeroTicker() {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0.001, rotate: 6, x: 12, y: -18 }}
      animate={{ opacity: 1, rotate: 2, x: 0, y: 0 }}
      transition={{ duration: 1, ease: [0.44, 0, 0.56, 1] }}
      style={{
        display: 'inline-flex',
        verticalAlign: 'middle',
        position: 'relative',
        width: 'clamp(80px, 10vw, 140px)',
        height: 'clamp(50px, 6vw, 84px)',
        borderRadius: '22px',
        overflow: 'hidden',
        backgroundColor: '#1c1c1c',
        boxShadow: '0 16px 36px rgba(0, 0, 0, 0.3)',
        margin: '0 12px',
        alignItems: 'center',
        userSelect: 'none',
      }}
    >
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ repeat: Infinity, ease: 'linear', duration: 8 }}
        style={{
          display: 'flex',
          alignItems: 'center',
          width: 'max-content',
        }}
      >
        {[...tools, ...tools].map((tool, i) => (
          <span
            key={i}
            style={{
              flexShrink: 0,
              paddingRight: '24px',
              fontSize: 'clamp(15px, 1.8vw, 24px)',
              letterSpacing: 0,
              color: '#ffffff',
            }}
          >
            {tool}
          </span>
        ))}
      </motion.div>
    </motion.div>
  );
}
