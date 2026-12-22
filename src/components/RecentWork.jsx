import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const col1Images = [
  '/assets/yI7NjKmfTDmGHCnTc6SjOpff7AI.png',
  '/assets/5vrqg9RxW6VYmIvBEHlR5huyasc.png',
  '/assets/LZq1jTOFzWZGDceorOTyQLCd2Gs.png',
];

const col2Images = [
  '/assets/oJp4oCU47XFy31ZiMnQdcVaYHlA.png',
  '/assets/uE56ov84y6WPRZ9iuHLhUzGdGgM.png',
  '/assets/NEubdHv14Rw0EuCZiPRgvVUihI.png',
];

export default function RecentWork({ onNavigate }) {
  const [isHovered, setIsHovered] = useState(false);

  const handleOpenCertificates = () => {
    if (onNavigate) {
      onNavigate('certificates');
    } else {
      window.history.pushState(null, '', '/certificates');
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  };

  return (
    <section
      id="about"
      style={{
        padding: '0 clamp(20px, 8.33vw, 120px)',
        margin: '40px auto 100px',
        maxWidth: '1440px',
        width: '100%',
        position: 'relative',
        zIndex: 2,
        scrollMarginTop: '80px',
      }}
    >
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: 'clamp(480px, 50vw, 680px)',
          backgroundColor: '#161616',
          borderRadius: '36px',
          overflow: 'hidden',
          boxShadow: '0 24px 70px rgba(0, 0, 0, 0.25)',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 'clamp(16px, 3vw, 36px)',
          padding: 'clamp(16px, 3vw, 36px)',
        }}
      >
        {/* Column 1 - Scrolling upwards */}
        <div style={{ position: 'relative', height: '100%', overflow: 'hidden' }}>
          <motion.div
            animate={{ y: ['0%', '-50%'] }}
            transition={{ repeat: Infinity, ease: 'linear', duration: 24 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}
          >
            {[...col1Images, ...col1Images, ...col1Images, ...col1Images].map((img, i) => (
              <div
                key={i}
                style={{
                  borderRadius: '20px',
                  overflow: 'hidden',
                  backgroundColor: '#222',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
                }}
              >
                <img
                  src={img}
                  alt="Recent Work Certificate"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                  loading="lazy"
                />
              </div>
            ))}
          </motion.div>
        </div>

        {/* Column 2 - Scrolling upwards with offset */}
        <div style={{ position: 'relative', height: '100%', overflow: 'hidden' }}>
          <motion.div
            animate={{ y: ['-25%', '-75%'] }}
            transition={{ repeat: Infinity, ease: 'linear', duration: 28 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}
          >
            {[...col2Images, ...col2Images, ...col2Images, ...col2Images].map((img, i) => (
              <div
                key={i}
                style={{
                  borderRadius: '20px',
                  overflow: 'hidden',
                  backgroundColor: '#222',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
                }}
              >
                <img
                  src={img}
                  alt="Recent Work Certificate"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                  loading="lazy"
                />
              </div>
            ))}
          </motion.div>
        </div>

        {/* Center Circular Action Button with Tooltip */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            zIndex: 10,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          {/* Tooltip that pops up on hover */}
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.9, rotate: -15 }}
                animate={{ opacity: 1, y: -16, scale: 1, rotate: -8 }}
                exit={{ opacity: 0, y: 10, scale: 0.9 }}
                transition={{ duration: 0.2 }}
                style={{
                  position: 'absolute',
                  top: '-40px',
                  backgroundColor: '#000000',
                  color: '#ffffff',
                  padding: '6px 14px',
                  borderRadius: '12px',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '12px',
                  fontWeight: 600,
                  whiteSpace: 'nowrap',
                  pointerEvents: 'none',
                  boxShadow: '0 6px 16px rgba(0,0,0,0.3)',
                }}
              >
                See Certificates
              </motion.div>
            )}
          </AnimatePresence>

          <motion.button
            onClick={handleOpenCertificates}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            aria-label="See Certificates"
            style={{
              width: 'clamp(68px, 6vw, 84px)',
              height: 'clamp(68px, 6vw, 84px)',
              borderRadius: '50%',
              backgroundColor: 'rgba(255, 255, 255, 0.85)',
              backdropFilter: 'blur(10px)',
              border: '1px solid #ffffff',
              boxShadow: '0 16px 40px rgba(0, 0, 0, 0.45)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'background-color 0.2s ease',
            }}
          >
            {/* Phosphor Certificate SVG Icon */}
            <svg
              viewBox="0 0 256 256"
              width="28"
              height="28"
              fill="#000000"
              xmlns="http://www.w3.org/2000/svg"
              style={{ display: 'block' }}
            >
              <path d="M216,40H40A16,16,0,0,0,24,56V168a16,16,0,0,0,16,16H72v40a8,8,0,0,0,12.72,6.46L116,206.57l31.28,23.89A8,8,0,0,0,160,224V184h56a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM144,208.57l-23.28-17.78a8,8,0,0,0-9.44,0L88,208.57V184h56Zm72-40.57H40V56H216ZM184,88a8,8,0,0,1-8,8H80a8,8,0,0,1,0-16h96A8,8,0,0,1,184,88Zm-40,32a8,8,0,0,1-8,8H80a8,8,0,0,1,0-16h56A8,8,0,0,1,144,120Z" />
            </svg>
          </motion.button>
        </div>
      </div>
    </section>
  );
}
