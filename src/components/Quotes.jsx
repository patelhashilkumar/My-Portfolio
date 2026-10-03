import React from 'react';

export default function Quotes() {
  return (
    <section
      style={{
        padding: '100px 20px',
        maxWidth: '1360px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 2,
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 'clamp(40px, 6vw, 80px)',
          position: 'relative',
        }}
      >
        {/* Quote 1 */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '24px',
          }}
        >
          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(20px, 2.2vw, 30px)',
              fontWeight: 500,
              letterSpacing: '-0.02em',
              lineHeight: 1.45,
              color: '#111111',
            }}
          >
            {"I’m inspired by innovators who use AI to make life better, proving that technology should serve humanity, not replace it. My curiosity drives me to explore how intelligence emerges from data and algorithms, turning ideas into solutions that create real-world impact."}
          </p>
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '48px',
              fontWeight: 700,
              lineHeight: 1,
              color: 'rgba(0, 0, 0, 0.4)',
              userSelect: 'none',
            }}
          >
            "
          </div>
        </div>

        {/* Quote 2 */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '24px',
            borderLeft: '1px solid rgba(0, 0, 0, 0.15)',
            paddingLeft: 'clamp(24px, 4vw, 60px)',
          }}
        >
          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(20px, 2.2vw, 30px)',
              fontWeight: 500,
              letterSpacing: '-0.02em',
              lineHeight: 1.45,
              color: '#111111',
            }}
          >
            {"I believe innovation happens where creativity meets logic. For me, AI is more than algorithms—it’s a way to understand the world through data and design technology that connects people, solves problems, and shapes a smarter, more inclusive future."}
          </p>
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '48px',
              fontWeight: 700,
              lineHeight: 1,
              color: 'rgba(0, 0, 0, 0.4)',
              userSelect: 'none',
            }}
          >
            "
          </div>
        </div>
      </div>
    </section>
  );
}
