import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

const defaultMilestones = [
  {
    year: '2022',
    label: 'First spark',
    title: 'Class 12th\nArmy Public School',
    description: 'Completed higher secondary education at Army Public School, Ahmedabad Cantt — discovering a passion for computing, mathematics, and problem solving.',
    image: '/assets/7AyxBJhk3DiziD9hYny2RKdaPTg.png',
    linkLabel: 'Explore chapter',
    link: '#about-1',
  },
  {
    year: '2023',
    label: 'A new direction',
    title: 'B.Tech in AI & ML\nLovely Professional University',
    description: 'Commenced B.Tech in Artificial Intelligence & Machine Learning, diving deep into core algorithms, data science, and system design.',
    image: '/assets/7zaG4szpQ6aiue4doL5y9D9M.webp',
    linkLabel: 'Explore chapter',
    link: '#about-1',
  },
  {
    year: '2024',
    label: 'The turning point',
    title: 'Cipher Schools\nCertification',
    description: 'Completed advanced AI & Machine Learning certification through Cipher Schools, mastering practical deep learning, neural networks, and model training pipelines.',
    image: '/assets/FteQc3hpAd4m4LlGeNLB7k6Wo9k.png',
    linkLabel: 'Explore chapter',
    link: '#about-1',
  },
  {
    year: '2025',
    label: 'Beyond borders',
    title: 'Summer Training\nPunjab',
    description: 'Hands-on summer training in Punjab, applying machine learning concepts to real-world datasets and engineering intelligent software solutions.',
    image: '/assets/7zaG4szpQ6aiue4doL5y9D9M.webp',
    linkLabel: 'Explore chapter',
    link: '#about-1',
  },
  {
    year: '2026',
    label: 'What comes next',
    title: 'Building the Future\nAI Developer',
    description: 'Actively building AI-driven systems, experimenting with swarm intelligence, and crafting practical intelligent products that create real-world impact.',
    image: '/assets/FteQc3hpAd4m4LlGeNLB7k6Wo9k.png',
    linkLabel: 'Explore chapter',
    link: '#about-1',
  },
];

const palette = {
  accent: 'rgb(113, 59, 74)', // #713B4A
  line: 'rgb(222, 214, 208)', // #DED6D0
  muted: 'rgb(134, 122, 120)', // #867A78
  ticket: '#FFFFFF',
  ticketText: 'rgb(51, 41, 44)', // #33292C
  bg: '#FFFFFF',
};

const spring = {
  type: 'spring',
  stiffness: 260,
  damping: 27,
  mass: 0.7,
};

export default function Journey() {
  const [active, setActive] = useState(1); // Default to 2020 like screenshot
  const [containerWidth, setContainerWidth] = useState(1120);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const update = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.clientWidth || 1120);
      }
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, []);

  const items = defaultMilestones;
  const S = items.length;
  const Fe = 28;
  const R = Math.max(1, containerWidth - Fe * 2);
  const stationWidth = 180;
  const isOverflow = R < S * stationWidth;
  const B = isOverflow ? stationWidth : R / Math.max(S, 1);
  const V = B * Math.max(S, 1);
  const H = (active + 0.5) * B;

  const lift = 62;
  const spread = 145;
  const lineWidth = 1.5;
  const echoes = 2;
  const Be = lift + 28; // 90
  const U = Math.min(B * 0.82, spread);

  const cardWidth = Math.min(R, 330);
  const Ke = Math.min(Math.max(H - cardWidth / 2, 0), Math.max(0, R - cardWidth));

  const Ze = (e = 0) => {
    const t = Be + e * 4;
    const n = 28 + e * 1.6;
    const r = H;
    return `M 0 ${t} H ${r - U} C ${r - U * 0.42} ${t}, ${r - U * 0.48} ${n}, ${r} ${n} C ${r + U * 0.48} ${n}, ${r + U * 0.42} ${t}, ${r + U} ${t} H ${V}`;
  };

  const renderCardContent = (item) => (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
      {/* Photo */}
      <div
        style={{
          position: 'relative',
          overflow: 'hidden',
          height: '166px',
          margin: '6px 6px 0',
          borderRadius: '13px',
          backgroundColor: palette.line,
        }}
      >
        <img
          src={item.image}
          alt={item.title}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
          }}
        />
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(26,19,18,0.04), transparent 50%, rgba(26,19,18,0.2))',
            pointerEvents: 'none',
          }}
        />
        {/* Year Pill */}
        <span
          style={{
            position: 'absolute',
            left: 13,
            top: 13,
            borderRadius: 30,
            padding: '6px 10px',
            background: 'rgba(255, 252, 247, 0.92)',
            color: '#493A37',
            fontFamily: 'var(--font-sans)',
            fontWeight: 500,
            fontSize: '10px',
            letterSpacing: '0.06em',
            lineHeight: '1.4em',
            userSelect: 'none',
          }}
        >
          {item.year}
        </span>
      </div>

      {/* Card Info */}
      <div style={{ display: 'flex', flexDirection: 'column', padding: '22px' }}>
        <div
          style={{
            color: palette.accent,
            fontFamily: 'var(--font-sans)',
            fontWeight: 500,
            fontSize: '10px',
            letterSpacing: '0.10em',
            lineHeight: '1.4em',
            textTransform: 'uppercase',
          }}
        >
          {item.label}
        </div>

        <h3
          style={{
            fontFamily: 'var(--font-sans)',
            fontWeight: 500,
            fontSize: '22px',
            letterSpacing: '-0.04em',
            lineHeight: '1.16em',
            margin: '11px 0 0',
            color: palette.ticketText,
            whiteSpace: 'pre-wrap',
          }}
        >
          {item.title}
        </h3>

        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontWeight: 400,
            fontSize: '13px',
            letterSpacing: '-0.015em',
            lineHeight: '1.55em',
            margin: '10px 0 0',
            color: palette.ticketText,
            opacity: 0.72,
            whiteSpace: 'pre-wrap',
          }}
        >
          {item.description}
        </p>

        <a
          href={item.link || '#'}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            marginTop: 'auto',
            paddingTop: 17,
            fontFamily: 'var(--font-sans)',
            fontWeight: 500,
            fontSize: '13px',
            letterSpacing: '-0.015em',
            lineHeight: '1.55em',
            color: palette.accent,
            textDecoration: 'none',
            cursor: 'pointer',
          }}
        >
          {item.linkLabel || 'Explore chapter'}
          <span style={{ display: 'inline-flex', transform: 'rotate(-35deg)' }}>
            <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
              <path
                d="M4 10h12m-5-5 5 5-5 5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </a>
      </div>
    </div>
  );

  return (
    <section
      id="process"
      style={{
        padding: '60px 20px 80px',
        maxWidth: '1240px',
        margin: '40px auto',
        position: 'relative',
        zIndex: 2,
        scrollMarginTop: '80px',
        backgroundColor: palette.bg,
        borderRadius: '36px',
        border: '1px solid rgba(0, 0, 0, 0.06)',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.04)',
      }}
    >
      {/* Tag */}
      <div style={{ marginBottom: '40px', textAlign: 'center' }}>
        <div
          className="section-tag"
          style={{
            color: palette.accent,
            fontFamily: 'var(--font-sans)',
          }}
        >
          My Journey
        </div>
      </div>

      {/* Main Contour Timeline Container */}
      <div
        ref={containerRef}
        role="region"
        aria-label="Contour Timeline"
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '1120px',
          margin: '0 auto',
          userSelect: 'none',
          boxSizing: 'border-box',
        }}
      >
        {/* Floating Card Area (ABOVE the rail) */}
        <div style={{ position: 'relative', width: '100%', minHeight: '430px', paddingTop: '8px' }}>
          {/* Measurement Grid to give container intrinsic height */}
          <div
            aria-hidden="true"
            style={{
              display: 'grid',
              visibility: 'hidden',
              pointerEvents: 'none',
            }}
          >
            {items.map((item, idx) => (
              <div
                key={idx}
                style={{
                  width: cardWidth,
                  gridArea: '1 / 1',
                  alignSelf: 'start',
                  borderRadius: '18px',
                  border: `1px solid ${palette.line}`,
                  background: palette.ticket,
                  paddingTop: 1,
                }}
              >
                {renderCardContent(item)}
              </div>
            ))}
          </div>

          {/* Active Card (Smoothly slides horizontally) */}
          <motion.div
            initial={false}
            animate={{ x: Ke, opacity: 1, y: 0 }}
            transition={spring}
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              width: cardWidth,
              borderRadius: '18px',
              background: palette.ticket,
              color: palette.ticketText,
              border: `1px solid ${palette.line}`,
              boxShadow: '0 25px 50px -23px rgba(55, 32, 35, 0.25), 0 5px 12px -6px rgba(55, 32, 35, 0.10)',
              overflow: 'hidden',
              zIndex: 10,
            }}
          >
            {renderCardContent(items[active])}
          </motion.div>
        </div>

        {/* Rail with SVG curve, echo lines, apex circle, and year stations */}
        <div
          data-rail="true"
          style={{
            position: 'relative',
            height: Be - 22 + 108 + 8, // 184px
            overflowX: isOverflow ? 'auto' : 'hidden',
            overflowY: 'hidden',
            scrollbarWidth: 'none',
            touchAction: 'auto',
            userSelect: 'none',
            width: '100%',
          }}
        >
          <div style={{ position: 'relative', width: V, height: '100%' }}>
            {/* Curved Path & Apex Elements */}
            <svg
              aria-hidden="true"
              width={V}
              height={Be + 32}
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                pointerEvents: 'none',
                overflow: 'visible',
              }}
            >
              {/* Echo Lines */}
              {Array.from({ length: echoes }, (_, t) => (
                <motion.path
                  key={t}
                  animate={{ d: Ze(t + 1) }}
                  transition={spring}
                  fill="none"
                  stroke={palette.line}
                  strokeWidth={Math.max(0.6, lineWidth * 0.55)}
                  opacity={0.7 - t * 0.08}
                />
              ))}

              {/* Main Accent Contour Line */}
              <motion.path
                animate={{ d: Ze(0) }}
                transition={spring}
                fill="none"
                stroke={palette.accent}
                strokeWidth={lineWidth}
              />

              {/* Vertical Stem connecting card bottom to apex */}
              <motion.path
                animate={{ d: `M ${H} 0 V 28` }}
                transition={spring}
                stroke={palette.accent}
                strokeWidth={lineWidth}
                fill="none"
              />

              {/* Apex Outer Ring */}
              <motion.circle
                animate={{ cx: H, cy: 28 }}
                transition={spring}
                r="13"
                fill={palette.ticket}
                stroke={palette.line}
                strokeWidth="1"
              />

              {/* Apex Inner Dot */}
              <motion.circle
                animate={{ cx: H, cy: 28 }}
                transition={spring}
                r="5"
                fill={palette.accent}
              />
            </svg>

            {/* Milestones / Stations */}
            <div style={{ position: 'relative', width: '100%', height: '100%' }}>
              {items.map((item, idx) => {
                const isSelected = idx === active;
                return (
                  <button
                    key={item.year}
                    onClick={() => setActive(idx)}
                    onMouseEnter={() => setActive(idx)}
                    onFocus={() => setActive(idx)}
                    type="button"
                    style={{
                      position: 'absolute',
                      left: idx * B + 7,
                      top: Be - 22,
                      width: B - 14,
                      minHeight: 44,
                      padding: '22px 4px 15px',
                      boxSizing: 'border-box',
                      appearance: 'none',
                      border: 0,
                      background: 'transparent',
                      color: isSelected ? palette.accent : palette.muted,
                      cursor: 'pointer',
                      textAlign: 'center',
                      textDecoration: 'none',
                      userSelect: 'none',
                    }}
                  >
                    {/* Small baseline dot for inactive stations */}
                    <motion.span
                      aria-hidden="true"
                      animate={{
                        opacity: isSelected ? 0 : 1,
                        scale: isSelected ? 0 : 1,
                      }}
                      transition={spring}
                      style={{
                        position: 'absolute',
                        top: 19,
                        left: 'calc(50% - 3px)',
                        width: 6,
                        height: 6,
                        borderRadius: '50%',
                        background: palette.accent,
                      }}
                    />

                    {/* Year text */}
                    <motion.span
                      animate={{
                        y: isSelected ? 3 : 0,
                        scale: isSelected ? 1.16 : 1,
                      }}
                      transition={spring}
                      style={{
                        display: 'inline-block',
                        padding: '7px 9px',
                        marginTop: 9,
                        fontFamily: 'var(--font-sans)',
                        fontWeight: 500,
                        fontSize: '34px',
                        letterSpacing: '-0.05em',
                        lineHeight: '1.2em',
                        maxWidth: '100%',
                      }}
                    >
                      {item.year}
                    </motion.span>

                    {/* Sub-label under year */}
                    <span
                      style={{
                        display: 'block',
                        marginTop: 7,
                        padding: '0 5px',
                        fontFamily: 'var(--font-sans)',
                        fontWeight: 500,
                        fontSize: '10px',
                        letterSpacing: '0.045em',
                        lineHeight: '1.4em',
                        color: isSelected ? palette.accent : palette.muted,
                      }}
                    >
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
