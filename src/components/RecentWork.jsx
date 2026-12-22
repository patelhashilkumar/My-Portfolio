import React from 'react';
import { motion } from 'framer-motion';

const col1Images = [
  '/assets/cert-health-hackathon.webp',
  '/assets/cert-infosys-genai.webp',
  '/assets/cert-cpd-health-summit.webp',
];

const col2Images = [
  '/assets/cert-coursera-software.webp',
  '/assets/cert-cipherschools-dsa.webp',
  '/assets/cert-udemy-genai.webp',
];

export default function RecentWork({ onNavigate }) {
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
        margin: '120px auto 60px',
        maxWidth: '1440px',
        width: '100%',
        position: 'relative',
        zIndex: 2,
        scrollMarginTop: '80px',
      }}
    >
      <div className="section-tag" style={{ marginBottom: '24px' }}>
        Courses and events
      </div>
      <h2 className="section-heading-lg" style={{ marginBottom: '56px' }}>
        Certificates
      </h2>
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
                  alt=""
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
                  alt=""
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                  loading="lazy"
                />
              </div>
            ))}
          </motion.div>
        </div>

        {/* Link to the full certificates page */}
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
          <button type="button" className="btn-light-pill" onClick={handleOpenCertificates}>
            See all certificates
          </button>
        </div>
      </div>
    </section>
  );
}
