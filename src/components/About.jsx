import React from 'react';
import Timeline from './Timeline';

export default function About() {
  return (
    <section
      id="about-1"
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
      <div style={{ marginBottom: '24px' }}>
        <div className="section-tag">Our Projects</div>
      </div>

      {/* Heading */}
      <h2
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(36px, 5.5vw, 76px)',
          fontWeight: 500,
          letterSpacing: '-0.02em',
          lineHeight: 1.1,
          color: '#111111',
          textAlign: 'center',
          marginBottom: '72px',
        }}
      >
        <span>Pushing boundaries </span>
        <span style={{ color: 'rgba(0, 0, 0, 0.35)' }}>since 2023</span>
      </h2>

      {/* Main 2-Column Content */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 460px), 1fr))',
          gap: 'clamp(40px, 6vw, 80px)',
          alignItems: 'start',
        }}
      >
        {/* Left Column: Photo & Name & Links */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {/* Portrait Photo */}
          <div
            style={{
              width: '100%',
              aspectRatio: '1 / 1.28',
              maxHeight: '560px',
              borderRadius: '36px',
              overflow: 'hidden',
              backgroundColor: '#222',
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.16)',
              marginBottom: '24px',
            }}
          >
            <img
              src="/assets/7i7TI6lOHbKlp4MTZFAXmmw28NU.jpg"
              alt="Patel Hashil Kumar"
              style={{
                width: '100%',
                height: '100%',
                display: 'block',
                objectFit: 'cover',
                objectPosition: 'center 36%',
              }}
            />
          </div>

          {/* Name & Socials footer row */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 8px',
            }}
          >
            <div>
              <h3
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '18px',
                  fontWeight: 700,
                  color: '#111111',
                }}
              >
                Patel Hashil Kumar
              </h3>
              <p
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '14px',
                  color: 'rgba(0, 0, 0, 0.6)',
                  marginTop: '2px',
                }}
              >
                AI Developer
              </p>
            </div>

            {/* Social Links */}
            <div style={{ display: 'flex', gap: '10px' }}>
              {/* Exact Phosphor LinkedIn Icon */}
              <a
                href="https://www.linkedin.com/in/hashil-patel-b30641294/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                style={{
                  color: 'rgba(0, 0, 0, 0.6)',
                  padding: '6px',
                  transition: 'color 0.2s ease',
                  display: 'flex',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#000000')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(0, 0, 0, 0.6)')}
              >
                <svg viewBox="0 0 256 256" width="20" height="20" fill="currentColor">
                  <path d="M216,24H40A16,16,0,0,0,24,40V216a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V40A16,16,0,0,0,216,24Zm0,192H40V40H216V216ZM96,112v64a8,8,0,0,1-16,0V112a8,8,0,0,1,16,0Zm88,28v36a8,8,0,0,1-16,0V140a20,20,0,0,0-40,0v36a8,8,0,0,1-16,0V112a8,8,0,0,1,15.79-1.78A36,36,0,0,1,184,140ZM100,84A12,12,0,1,1,88,72,12,12,0,0,1,100,84Z" />
                </svg>
              </a>

              {/* Exact Phosphor GitHub Icon */}
              <a
                href="https://github.com/patelhashilkumar"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                style={{
                  color: 'rgba(0, 0, 0, 0.6)',
                  padding: '6px',
                  transition: 'color 0.2s ease',
                  display: 'flex',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#000000')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(0, 0, 0, 0.6)')}
              >
                <svg viewBox="0 0 256 256" width="20" height="20" fill="currentColor">
                  <path d="M208.31,75.68A59.78,59.78,0,0,0,202.93,28,8,8,0,0,0,196,24a59.75,59.75,0,0,0-48,24H124A59.75,59.75,0,0,0,76,24a8,8,0,0,0-6.93,4,59.78,59.78,0,0,0-5.38,47.68A58.14,58.14,0,0,0,56,104v8a56.06,56.06,0,0,0,48.44,55.47A39.8,39.8,0,0,0,96,192v8H72a24,24,0,0,1-24-24A40,40,0,0,0,8,136a8,8,0,0,0,0,16,24,24,0,0,1,24,24,40,40,0,0,0,40,40H96v16a8,8,0,0,0,16,0V192a24,24,0,0,1,48,0v40a8,8,0,0,0,16,0V192a39.8,39.8,0,0,0-8.44-24.53A56.06,56.06,0,0,0,216,112v-8A58.14,58.14,0,0,0,208.31,75.68ZM200,112a40,40,0,0,1-40,40H112a40,40,0,0,1-40-40v-8a41.74,41.74,0,0,1,6.9-22.48A8,8,0,0,0,80,73.83a43.81,43.81,0,0,1,.79-33.58,43.88,43.88,0,0,1,32.32,20.06A8,8,0,0,0,119.82,64h32.35a8,8,0,0,0,6.74-3.69,43.87,43.87,0,0,1,32.32-20.06A43.81,43.81,0,0,1,192,73.83a8.09,8.09,0,0,0,1,7.65A41.72,41.72,0,0,1,200,104Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Bio Paragraph & Timeline */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {/* Bio text container with smiley badge */}
          <div style={{ position: 'relative' }}>
            {/* Exact Orange Smiley SVG */}
            <div
              style={{
                position: 'absolute',
                top: '-8px',
                right: '0px',
              }}
            >
              <svg viewBox="0 0 256 256" width="22" height="22" fill="#ff3700" xmlns="http://www.w3.org/2000/svg">
                <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216ZM80,108a12,12,0,1,1,12,12A12,12,0,0,1,80,108Zm96,0a12,12,0,1,1-12-12A12,12,0,0,1,176,108Zm-1.07,48c-10.29,17.79-27.4,28-46.93,28s-36.63-10.2-46.92-28a8,8,0,1,1,13.84-8c7.47,12.91,19.21,20,33.08,20s25.61-7.1,33.07-20a8,8,0,0,1,13.86,8Z" />
              </svg>
            </div>

            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(16px, 1.6vw, 19px)',
                lineHeight: 1.65,
                color: '#1a1a1a',
                paddingRight: '32px',
              }}
            >
              {
                'Hashil is a tech-driven student passionate about AI, operating systems, and system-level problem solving. He builds practical solutions like Project MindWell and explores advanced ideas through his research in swarm intelligence. Based in India, he blends creativity with engineering — and spends his time experimenting with code, learning new tools, and designing smarter systems.'
              }
            </p>
          </div>

          {/* Education & Experience Timeline */}
          <Timeline />
        </div>
      </div>
    </section>
  );
}
