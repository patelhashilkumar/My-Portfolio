import React from 'react';
import { motion } from 'framer-motion';

const logos = [
  '/assets/Logo-2.svg',
  '/assets/Logo-3.svg',
  '/assets/Logo-1.svg',
  '/assets/Logo.svg',
];

export default function HeroTicker() {
  return (
    <motion.div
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
          gap: '24px',
          width: 'max-content',
          paddingLeft: '12px',
        }}
      >
        {[...logos, ...logos, ...logos, ...logos].map((logo, i) => (
          <img
            key={i}
            src={logo}
            alt="Logo"
            style={{
              height: 'clamp(20px, 2.5vw, 32px)',
              width: 'auto',
              flexShrink: 0,
              opacity: 0.9,
            }}
          />
        ))}
      </motion.div>
    </motion.div>
  );
}
