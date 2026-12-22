import React from 'react';
import { motion } from 'framer-motion';
import HeroSlideshow from './HeroSlideshow';
import HeroTicker from './HeroTicker';
import { RESUME_URL } from '../data/profile';
import { scrollBehavior } from '../utils/motion';

function scrollToWork() {
  document.getElementById('work')?.scrollIntoView({ behavior: scrollBehavior() });
}

const letterVariants = {
  initial: { opacity: 0.001, filter: 'blur(6px)', y: 8 },
  animate: (i) => ({
    opacity: 1,
    filter: 'blur(0px)',
    y: 0,
    transition: {
      delay: 0.3 + i * 0.035,
      duration: 0.7,
      ease: [0.44, 0, 0.56, 1],
    },
  }),
};

function AnimatedWord({ text, startIndex = 0, style = {} }) {
  return (
    <span aria-hidden="true" style={{ display: 'inline-block', whiteSpace: 'nowrap', ...style }}>
      {text.split('').map((char, index) => (
        <motion.span
          key={index}
          custom={startIndex + index}
          variants={letterVariants}
          initial="initial"
          animate="animate"
          style={{ display: 'inline-block' }}
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </span>
  );
}

export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '120px 20px 80px',
        textAlign: 'center',
        zIndex: 2,
      }}
    >
      <h1 className="visually-hidden">Hashil Patel, AI and Machine Learning student</h1>

      {/* Pill Badge */}
      <motion.div
        initial={{ opacity: 0.001, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.1, ease: [0.44, 0, 0.56, 1] }}
        style={{ marginBottom: '36px' }}
      >
        <div
          className="pill-badge"
          style={{
            padding: '9px 20px',
            backgroundColor: 'rgba(255, 255, 255, 0.85)',
            backdropFilter: 'blur(10px)',
          }}
        >
          <span
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: '#16a34a',
              display: 'inline-block',
              boxShadow: '0 0 8px rgba(22, 163, 74, 0.6)',
            }}
          />
          <span style={{ fontSize: '13px', fontWeight: 700, letterSpacing: '0.06em' }}>
            PATEL HASHIL KUMAR
          </span>
        </div>
      </motion.div>

      {/* Massive Typography Headline */}
      <div
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(42px, 8.5vw, 116px)',
          fontWeight: 500,
          letterSpacing: '-0.025em',
          lineHeight: 1.1,
          color: '#000000',
          maxWidth: '1280px',
          margin: '0 auto',
          userSelect: 'none',
        }}
      >
        {/* Row 1: Artifical [Slideshow] Intelligence */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexWrap: 'wrap',
            rowGap: '8px',
          }}
        >
          <AnimatedWord text="Artificial" startIndex={0} />
          <HeroSlideshow />
          <AnimatedWord
            text="Intelligence"
            startIndex={10}
            style={{ color: 'rgba(0, 0, 0, 0.45)' }}
          />
        </div>

        {/* Row 2: & [Ticker] Machine Learning */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexWrap: 'wrap',
            rowGap: '8px',
            marginTop: '4px',
          }}
        >
          <AnimatedWord
            text="&"
            startIndex={22}
            style={{ color: 'rgba(0, 0, 0, 0.45)' }}
          />
          <HeroTicker />
          <AnimatedWord text="Machine Learning" startIndex={24} />
        </div>
      </div>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0.001, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.8, ease: [0.44, 0, 0.56, 1] }}
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: 'clamp(15px, 1.4vw, 17px)',
          lineHeight: 1.6,
          color: 'rgba(0, 0, 0, 0.6)',
          marginTop: '36px',
          maxWidth: '480px',
          whiteSpace: 'pre-line',
        }}
      >
        {"B.Tech student in AI & Machine Learning at\nLovely Professional University, looking for internships"}
      </motion.p>

      {/* CTA Button */}
      <motion.div
        initial={{ opacity: 0.001, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1, ease: [0.44, 0, 0.56, 1] }}
        className="hero-actions"
      >
        <button type="button" className="btn-primary-pill" onClick={scrollToWork}>
          View projects
        </button>
        {RESUME_URL && (
          <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="btn-secondary-pill">
            Résumé
          </a>
        )}
        <a
          href="https://github.com/patelhashilkumar"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary-pill"
        >
          GitHub
        </a>
      </motion.div>
    </section>
  );
}
