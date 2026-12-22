import React from 'react';
import { motion } from 'framer-motion';

const skills = [
  // Left side badges
  {
    name: 'Python',
    icon: '/assets/gIa6X5xE7x3cOIbfRKdLxVIkxdo.jpg',
    position: { top: '15%', left: '2%' },
    rotate: -2,
  },
  {
    name: 'UI/UX',
    icon: '/assets/u8jejWDl149qChnGEUl6tCUg.png',
    position: { top: '45%', left: '1%' },
    rotate: 0,
  },
  {
    name: 'HTML/CSS',
    icon: '/assets/zALUO04co6rdBa6FlM9lYI5U1o.png',
    position: { top: '75%', left: '3%' },
    rotate: -8,
  },
  // Right side badges
  {
    name: 'Deep Learning',
    icon: '/assets/XZYLPbyxKM6mYe0uvedo8Bf5zm4.png',
    position: { top: '15%', right: '2%' },
    rotate: 3,
  },
  {
    name: 'Model Training',
    icon: '/assets/j0Foj1HArhYXVpyXDYVIoW70FY.png',
    position: { top: '45%', right: '1%' },
    rotate: -4,
  },
  {
    name: 'AI/ML',
    icon: '/assets/Cl0UH3POLhBT1X4qYI9JsIw.jpg',
    position: { top: '75%', right: '3%' },
    rotate: 5,
  },
];

export default function Hello() {
  return (
    <section
      id="intro"
      style={{
        padding: '120px 20px',
        maxWidth: '1440px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 2,
        scrollMarginTop: '80px',
      }}
    >
      {/* Tag */}
      <div style={{ marginBottom: '48px' }}>
        <div className="section-tag">Hello!</div>
      </div>

      {/* Main Container with Floating Badges */}
      <div
        style={{
          position: 'relative',
          maxWidth: '1100px',
          margin: '0 auto',
          padding: '40px 20px',
          minHeight: '440px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Desktop Absolute Badges */}
        <div className="desktop-skills-container">
          {skills.map((skill) => (
            <motion.div
              key={skill.name}
              whileHover={{ scale: 1.08, rotate: 0 }}
              transition={{ duration: 0.25 }}
              style={{
                position: 'absolute',
                ...skill.position,
                transform: `rotate(${skill.rotate}deg)`,
                backgroundColor: '#ffffff',
                borderRadius: '18px',
                padding: '10px 18px',
                boxShadow: '0 12px 30px rgba(0, 0, 0, 0.08)',
                border: '1px solid rgba(0, 0, 0, 0.06)',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                zIndex: 4,
                cursor: 'pointer',
              }}
            >
              <img
                src={skill.icon}
                alt={skill.name}
                style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '6px',
                  objectFit: 'contain',
                }}
              />
              <span
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '14px',
                  fontWeight: 600,
                  color: '#111111',
                  whiteSpace: 'nowrap',
                }}
              >
                {skill.name}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Center Headline */}
        <h2
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 'clamp(26px, 3.8vw, 50px)',
            fontWeight: 400,
            letterSpacing: '-0.02em',
            lineHeight: 1.3,
            color: '#111111',
            textAlign: 'center',
            maxWidth: '820px',
            position: 'relative',
            zIndex: 3,
          }}
        >
          {"I’m passionate about AI, Deep Learning, and Model Training, and I love creating innovative, user-focused solutions that make technology more intelligent "}
          <span style={{ color: 'rgba(0, 0, 0, 0.35)' }}>
            and impactful.
          </span>
        </h2>
      </div>

      {/* Mobile Badges Grid (visible only on small screens) */}
      <div className="mobile-skills-grid">
        {skills.map((skill) => (
          <div
            key={skill.name}
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '16px',
              padding: '10px 16px',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.06)',
              border: '1px solid rgba(0, 0, 0, 0.06)',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <img
              src={skill.icon}
              alt={skill.name}
              style={{
                width: '24px',
                height: '24px',
                borderRadius: '6px',
                objectFit: 'contain',
              }}
            />
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '13px',
                fontWeight: 600,
                color: '#111111',
              }}
            >
              {skill.name}
            </span>
          </div>
        ))}
      </div>

      <style>{`
        .desktop-skills-container {
          display: block;
        }
        .mobile-skills-grid {
          display: none;
        }
        @media (max-width: 900px) {
          .desktop-skills-container {
            display: none;
          }
          .mobile-skills-grid {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 12px;
            margin-top: 36px;
          }
        }
      `}</style>
    </section>
  );
}
