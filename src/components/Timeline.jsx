import React from 'react';

const timelineItems = [
  {
    role: 'Summer Training',
    location: 'Punjab',
    period: '2025',
  },
  {
    role: 'Cipher Schools Certification',
    location: 'Remote',
    period: '2024 → 2025',
  },
  {
    role: 'College',
    location: 'Punjab',
    period: '2023 → current',
  },
  {
    role: 'Class 12th',
    location: 'Gujarat',
    period: '2022 → 2023',
  },
];

export default function Timeline() {
  return (
    <div id="experience" style={{ marginTop: '48px', width: '100%' }}>
      {timelineItems.map((item, index) => (
        <div
          key={item.role + index}
          style={{
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr',
            alignItems: 'center',
            padding: '20px 8px',
            borderTop: '1px solid rgba(0, 0, 0, 0.1)',
            cursor: 'default',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateX(6px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateX(0)';
          }}
        >
          {/* Role / School */}
          <div
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(15px, 1.4vw, 17px)',
              fontWeight: 600,
              color: '#111111',
            }}
          >
            {item.role}
          </div>

          {/* Location */}
          <div
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '15px',
              color: 'rgba(0, 0, 0, 0.6)',
            }}
          >
            {item.location}
          </div>

          {/* Date */}
          <div
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '15px',
              color: 'rgba(0, 0, 0, 0.75)',
              textAlign: 'right',
              whiteSpace: 'nowrap',
            }}
          >
            {item.period}
          </div>
        </div>
      ))}
      <div style={{ borderTop: '1px solid rgba(0, 0, 0, 0.1)' }} />
    </div>
  );
}
