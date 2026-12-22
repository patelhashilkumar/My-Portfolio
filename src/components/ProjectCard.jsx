import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function ProjectCard({
  number,
  title,
  description,
  built,
  stack,
  link,
  live,
  borderColor,
  pocketColor,
  textColor = '#ffffff',
  bgImage,
  graphicImage,
}) {
  const [isHovered, setIsHovered] = useState(false);

  const primaryLink = live || link;

  return (
    <article className="project">
    <motion.a
      href={primaryLink}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial="rest"
      animate={isHovered ? 'hover' : 'rest'}
      style={{
        position: 'relative',
        display: 'block',
        width: '100%',
        maxWidth: '350px',
        height: '420px',
        borderRadius: '30px',
        border: `10px solid ${borderColor}`,
        overflow: 'hidden',
        boxShadow: isHovered
          ? '0 30px 60px -15px rgba(0, 0, 0, 0.35)'
          : '0 20px 45px -15px rgba(0, 0, 0, 0.18)',
        cursor: 'pointer',
        textDecoration: 'none',
        userSelect: 'none',
        transition: 'box-shadow 0.4s cubic-bezier(0.33, 1, 0.68, 1)',
        backgroundColor: borderColor,
        margin: '0 auto',
      }}
    >
      {/* 1. Background Image Texture */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          overflow: 'hidden',
          borderRadius: '20px',
          zIndex: 0,
        }}
      >
        <motion.img
          src={bgImage}
          alt=""
          variants={{
            rest: { scale: 1 },
            hover: { scale: 1.08 },
          }}
          transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
          }}
        />
      </div>

      {/* 2. Floating Artwork / PNG (Sits inside folder pocket, slides UP on hover) */}
      <motion.div
        variants={{
          rest: { y: 0 },
          hover: { y: -65 },
        }}
        transition={{ duration: 0.55, ease: [0.33, 1, 0.68, 1] }}
        style={{
          position: 'absolute',
          left: '50%',
          top: '110px',
          x: '-50%',
          width: '230px',
          height: '230px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      >
        <img
          src={graphicImage}
          alt={title}
          style={{
            maxWidth: '100%',
            maxHeight: '100%',
            objectFit: 'contain',
            filter: 'drop-shadow(0 15px 25px rgba(0, 0, 0, 0.3))',
            display: 'block',
          }}
        />
      </motion.div>

      {/* 3. Folder Pocket Foreground (FG) - Slides DOWN on hover */}
      <motion.div
        variants={{
          rest: { y: 0 },
          hover: { y: 80 },
        }}
        transition={{ duration: 0.55, ease: [0.33, 1, 0.68, 1] }}
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: '90px',
          bottom: 0,
          zIndex: 2,
          pointerEvents: 'none',
        }}
      >
        {/* Tab Notch (Top Left Curve of Folder) */}
        <svg
          width="150"
          height="32"
          viewBox="0 0 150 32"
          fill="none"
          style={{
            position: 'absolute',
            top: 0,
            left: 10,
            display: 'block',
            zIndex: 3,
          }}
        >
          <path
            fill={pocketColor}
            d="M20 0C8.954 0 0 8.954 0 20v12h150v-2h-25.95a20 20 0 0 1-13.324-5.085L88.528 5.085A20 20 0 0 0 75.203 0Z"
          />
        </svg>

        {/* Pocket Body */}
        <div
          style={{
            position: 'absolute',
            top: '30px',
            left: '10px',
            right: '10px',
            bottom: '10px',
            backgroundColor: pocketColor,
            borderTopRightRadius: '20px',
            borderBottomLeftRadius: '20px',
            borderBottomRightRadius: '20px',
            zIndex: 2,
          }}
        />

        {/* Large Number inside pocket */}
        <div
          style={{
            position: 'absolute',
            left: '30px',
            top: '52px',
            fontFamily: 'var(--font-sans)',
            fontSize: '56px',
            fontWeight: 500,
            letterSpacing: '-0.04em',
            color: textColor,
            lineHeight: 1,
            zIndex: 4,
          }}
        >
          {number}
        </div>

        {/* Diagonal Arrow Icon ↗ */}
        <div
          style={{
            position: 'absolute',
            right: '30px',
            top: '64px',
            width: '24px',
            height: '24px',
            color: textColor,
            zIndex: 4,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="7" y1="17" x2="17" y2="7" />
            <polyline points="7 7 17 7 17 17" />
          </svg>
        </div>
      </motion.div>

      {/* 4. Bottom Title & Description (Fixed at bottom of the card) */}
      <div
        style={{
          position: 'absolute',
          bottom: '26px',
          left: '30px',
          right: '30px',
          zIndex: 5,
          pointerEvents: 'none',
          display: 'flex',
          flexDirection: 'column',
          gap: '4px',
        }}
      >
        <h3
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '20px',
            fontWeight: 600,
            letterSpacing: '-0.02em',
            color: textColor,
            margin: 0,
            lineHeight: 1.25,
          }}
        >
          {title}
        </h3>
        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '13px',
            lineHeight: 1.45,
            color: textColor,
            opacity: 0.65,
            margin: 0,
          }}
        >
          {description}
        </p>
      </div>
    </motion.a>

      <div className="project-details">
        {built && <p>{built}</p>}
        {stack && (
          <ul aria-label={`Tools used in ${title}`}>
            {stack.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        )}
        <div className="project-links">
          {live && (
            <a href={live} target="_blank" rel="noopener noreferrer" aria-label={`${title} live site`}>
              Live site
            </a>
          )}
          {link && (
            <a href={link} target="_blank" rel="noopener noreferrer" aria-label={`${title} source code`}>
              Source code
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
