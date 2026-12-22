import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { scrollBehavior } from '../utils/motion';

const navItems = [
  { name: 'Projects', id: 'work' },
  { name: 'Journey', id: 'process' },
  { name: 'Certificates', page: 'certificates' },
  { name: 'About', id: 'about-1' },
  { name: 'Contact', id: 'cta' },
];

export default function Header({ onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  // Close menu on ESC key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const scrollToSection = (id) => {
    setMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: scrollBehavior() });
    }
  };

  const goTo = (item) => {
    if (item.page) {
      setMenuOpen(false);
      onNavigate?.(item.page);
    } else {
      scrollToSection(item.id);
    }
  };

  const scrollToTop = () => {
    setMenuOpen(false);
    if (onNavigate) {
      onNavigate('home');
    }
    window.scrollTo({ top: 0, behavior: scrollBehavior() });
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -48 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.2, ease: [0.44, 0, 0.56, 1] }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '80px',
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 clamp(20px, 8.33vw, 120px)',
        pointerEvents: 'none',
      }}
    >
      {/* Brand Wordmark Button */}
      <button
        onClick={scrollToTop}
        style={{
          pointerEvents: 'auto',
          backgroundColor: 'rgb(28, 28, 28)',
          color: '#ffffff',
          borderRadius: '22px',
          padding: '10px 22px',
          fontFamily: 'var(--font-sans)',
          fontSize: '15px',
          fontWeight: 600,
          border: 'none',
          cursor: 'pointer',
          boxShadow: '0 4px 14px rgba(0, 0, 0, 0.15)',
          transition: 'all 0.2s ease',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = '#383838';
          e.currentTarget.style.transform = 'translateY(-1px)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = 'rgb(28, 28, 28)';
          e.currentTarget.style.transform = 'translateY(0)';
        }}
        aria-label="Scroll to top"
      >
        Hashil
      </button>

      {/* Inline links on wide screens */}
      <nav className="header-links" aria-label="Main">
        {navItems.map((item) => (
          <button key={item.name} type="button" onClick={() => goTo(item)}>
            {item.name}
          </button>
        ))}
      </nav>

      {/* Hamburger / Close Button on small screens */}
      <div className="header-menu" style={{ position: 'relative', pointerEvents: 'auto' }}>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close Menu' : 'Open Menu'}
          aria-expanded={menuOpen}
          style={{
            width: '48px',
            height: '48px',
            borderRadius: '48px',
            backgroundColor: 'rgb(26, 26, 26)',
            border: 'none',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: menuOpen ? '0px' : '6px',
            cursor: 'pointer',
            boxShadow: '0 4px 14px rgba(0, 0, 0, 0.15)',
            position: 'relative',
            zIndex: 101,
            transition: 'background-color 0.2s ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#3a3a3a')}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'rgb(26, 26, 26)')}
        >
          {menuOpen ? (
            <div style={{ position: 'relative', width: '18px', height: '18px' }}>
              <span
                style={{
                  position: 'absolute',
                  top: '8px',
                  left: 0,
                  width: '18px',
                  height: '2px',
                  backgroundColor: '#ffffff',
                  borderRadius: '1px',
                  transform: 'rotate(45deg)',
                  transition: 'transform 0.25s ease',
                }}
              />
              <span
                style={{
                  position: 'absolute',
                  top: '8px',
                  left: 0,
                  width: '18px',
                  height: '2px',
                  backgroundColor: '#ffffff',
                  borderRadius: '1px',
                  transform: 'rotate(-45deg)',
                  transition: 'transform 0.25s ease',
                }}
              />
            </div>
          ) : (
            <>
              <span
                style={{
                  width: '18px',
                  height: '2px',
                  backgroundColor: '#ffffff',
                  borderRadius: '1px',
                  transition: 'transform 0.25s ease',
                }}
              />
              <span
                style={{
                  width: '18px',
                  height: '2px',
                  backgroundColor: '#ffffff',
                  borderRadius: '1px',
                  transition: 'transform 0.25s ease',
                }}
              />
            </>
          )}
        </button>

        {/* Dropdown Menu Drawer */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ duration: 0.25, ease: [0.44, 0, 0.56, 1] }}
              style={{
                position: 'absolute',
                top: '58px',
                right: 0,
                width: '210px',
                backgroundColor: 'rgb(28, 28, 28)',
                borderRadius: '24px',
                padding: '24px 28px',
                boxShadow: '0 20px 50px rgba(0, 0, 0, 0.4)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                display: 'flex',
                flexDirection: 'column',
                gap: '18px',
                zIndex: 100,
              }}
            >
              <nav style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {navItems.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => goTo(item)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#ffffff',
                      textAlign: 'left',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '16px',
                      fontWeight: 500,
                      cursor: 'pointer',
                      padding: 0,
                      transition: 'color 0.2s ease, transform 0.2s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = 'rgba(255, 255, 255, 0.6)';
                      e.currentTarget.style.transform = 'translateX(3px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = '#ffffff';
                      e.currentTarget.style.transform = 'translateX(0)';
                    }}
                  >
                    {item.name}
                  </button>
                ))}
              </nav>

              {/* Social icons */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  paddingTop: '8px',
                  borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                }}
              >
                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/hashil-patel-b30641294/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#ffffff',
                    textDecoration: 'none',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.15)';
                    e.currentTarget.style.borderColor = '#ffffff';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.738-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </a>

                {/* GitHub */}
                <a
                  href="https://github.com/patelhashilkumar"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#ffffff',
                    textDecoration: 'none',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.15)';
                    e.currentTarget.style.borderColor = '#ffffff';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
