import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const certificatesData = [
  {
    id: 'health-summit-hackathon',
    title: 'Hackathon Participation - Dynamic Coalition on Digital Health',
    issuer: 'IGF Internet Governance Forum & Global Digital Health Summit',
    badge: 'Hackathon Contender',
    date: 'September 19–21, 2025',
    category: 'Hackathons & Summits',
    credentialId: 'GDHS-CYBORG-2025',
    verifyUrl: 'https://healthsummit.global',
    image: '/assets/cert-health-hackathon.webp',
    description:
      'Awarded to Patel Hashil Kumar as a proud member of team Cyborg Syndicate for participating in the prestigious Hackathon at the Global Digital Health Summit, Expo & Innovation Awards 2025, held at the Jio World Convention Centre, Mumbai.',
    highlights: [
      'Dynamic Coalition on Digital Health (UN IGF Secretariat Recognized)',
      'Built innovative healthcare technology solutions in team Cyborg Syndicate',
      'Presented at Jio World Convention Centre, Mumbai',
    ],
  },
  {
    id: 'infosys-genai',
    title: 'Build Generative AI Apps and Solutions with No-Code Tools',
    issuer: 'Infosys Springboard',
    badge: 'AI Specialization',
    date: 'August 31, 2025 (Issued: Sept 29, 2025)',
    category: 'AI & Machine Learning',
    credentialId: 'Infosys Springboard Verified',
    verifyUrl: 'https://verify.onwingspan.com',
    image: '/assets/cert-infosys-genai.webp',
    description:
      'Awarded by Infosys Limited for successfully completing advanced training in building generative AI applications, prompt engineering workflows, and no-code LLM solution architecture.',
    highlights: [
      'Mastered generative AI applications & LLM workflow orchestration',
      'Issued by Satheesha B. Nanjappa, Senior VP & Head of Education at Infosys',
      'Directly verifiable with QR code on Infosys Wingspan platform',
    ],
  },
  {
    id: 'cpd-health-summit',
    title: 'Global Digital Health Summit 2025 (Accredited 24 CPD Hours)',
    issuer: 'The CPD Standards Office, United Kingdom',
    badge: '24 CPD Hours Accredited',
    date: 'September 19–21, 2025',
    category: 'Hackathons & Summits',
    credentialId: 'CPD Provider #50526 (2024–2026)',
    verifyUrl: 'https://www.cpdstandards.com',
    image: '/assets/cert-cpd-health-summit.webp',
    description:
      'Official Certificate of Participation accredited with 24 CPD (Continuing Professional Development) hours from The CPD Standards Office, UK. Signed by global healthcare leaders from Harvard Medical School, Google, McKinsey, and the Global Digital Health Summit.',
    highlights: [
      'Accredited with 24 CPD hours by The CPD Standards Office, UK',
      'Signed by Dr. Joseph C. Kvedar (Harvard) & Mr. Bakul Patel (Google)',
      'Rigorous evaluation on digital health architectures & innovations',
    ],
  },
  {
    id: 'coursera-software-dev',
    title: 'Software Development Processes and Methodologies',
    issuer: 'University of Minnesota (Coursera)',
    badge: 'University Credential',
    date: 'May 14, 2024',
    category: 'Software Engineering',
    credentialId: 'GM7RMWYMNDMC',
    verifyUrl: 'https://coursera.org/verify/GM7RMWYMNDMC',
    image: '/assets/cert-coursera-software.webp',
    description:
      'Authorized by the University of Minnesota College of Science and Engineering. Deep dive into Agile, Scrum, Lean, Waterfall, extreme programming, and modern software engineering processes.',
    highlights: [
      'University of Minnesota College of Science & Engineering',
      'Course taught by Praveen Mittal & Dr. Kevin Wendt',
      'Online cryptographically verified credential ID: GM7RMWYMNDMC',
    ],
  },
  {
    id: 'cipherschools-dsa',
    title: 'Data Structures & Algorithms Using C++',
    issuer: 'CipherSchools & Lovely Professional University',
    badge: 'Core Computer Science',
    date: 'August 2024 – November 2024',
    category: 'Software Engineering',
    credentialId: 'CS2024-10207',
    verifyUrl: 'https://www.cipherschools.com',
    image: '/assets/cert-cipherschools-dsa.webp',
    description:
      'Comprehensive 4-month intensive training program covering Data Structures & Algorithms using modern C++, analyzing algorithmic complexity, dynamic programming, tree traversals, and graphs.',
    highlights: [
      'Completed through Lovely Professional University & CipherSchools',
      'Mastered algorithmic problem solving, trees, graphs, and dynamic programming',
      'Authorized Certificate ID: CS2024-10207',
    ],
  },
  {
    id: 'udemy-genai',
    title: 'Master Generative AI & Generative AI Tools (ChatGPT & More)',
    issuer: 'Udemy',
    badge: 'Applied AI Certification',
    date: 'September 1, 2025 (14 Total Hours)',
    category: 'AI & Machine Learning',
    credentialId: 'UC-124b9199-3915-4aea-873a-82eb5c92aee3',
    verifyUrl: 'https://ude.my/UC-124b9199-3915-4aea-873a-82eb5c92aee3',
    image: '/assets/cert-udemy-genai.webp',
    description:
      'Completed an intensive 14-hour deep curriculum covering generative AI systems, advanced prompt engineering, custom autonomous tools, and multimodal LLM integration.',
    highlights: [
      '14 total hours of rigorous coursework by Saad A.',
      'Hands-on with next-generation LLMs, embeddings, and prompt design',
      'Publicly verifiable certificate ID: UC-124b9199-3915-4aea-873a-82eb5c92aee3',
    ],
  },
];

const categories = [
  'All Certificates',
  'AI & Machine Learning',
  'Hackathons & Summits',
  'Software Engineering',
];

// Some links open the certificate or a checker; the rest only reach the issuer's site.
const verifyLabel = (url) => (/verify|ude\.my/.test(url) ? 'Verify' : 'Issuer site');

export default function CertificatesPage({ onBack }) {
  const [selectedCategory, setSelectedCategory] = useState('All Certificates');
  const [activeModalIndex, setActiveModalIndex] = useState(null);

  // Close modal on ESC key and handle arrow navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveModalIndex(null);
      } else if (e.key === 'ArrowRight' && activeModalIndex !== null) {
        setActiveModalIndex((prev) => (prev + 1) % certificatesData.length);
      } else if (e.key === 'ArrowLeft' && activeModalIndex !== null) {
        setActiveModalIndex((prev) => (prev - 1 + certificatesData.length) % certificatesData.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModalIndex]);

  const filteredCertificates =
    selectedCategory === 'All Certificates'
      ? certificatesData
      : certificatesData.filter((c) => c.category === selectedCategory);

  const activeCert = activeModalIndex !== null ? certificatesData[activeModalIndex] : null;

  return (
    <div
      style={{
        position: 'relative',
        minHeight: '100vh',
        backgroundColor: 'var(--bg-primary, #d9d9d9)',
        color: '#111111',
        fontFamily: 'var(--font-sans)',
        paddingBottom: '120px',
      }}
    >
      {/* Sticky Top Bar */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 90,
          backdropFilter: 'blur(16px)',
          backgroundColor: 'rgba(217, 217, 217, 0.85)',
          borderBottom: '1px solid rgba(0, 0, 0, 0.08)',
          padding: '16px clamp(20px, 8.33vw, 120px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <button
          onClick={onBack}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            backgroundColor: 'rgb(28, 28, 28)',
            color: '#ffffff',
            border: 'none',
            borderRadius: '24px',
            padding: '10px 18px',
            whiteSpace: 'nowrap',
            fontFamily: 'var(--font-sans)',
            fontSize: '14px',
            fontWeight: 600,
            cursor: 'pointer',
            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.15)',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#383838';
            e.currentTarget.style.transform = 'translateX(-3px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'rgb(28, 28, 28)';
            e.currentTarget.style.transform = 'translateX(0)';
          }}
        >
          <svg width="18" height="18" viewBox="0 0 256 256" fill="currentColor">
            <path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z" />
          </svg>
          Back
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <span
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '14px',
              fontWeight: 600,
              color: 'rgba(0, 0, 0, 0.6)',
              display: 'none',
            }}
            className="header-pill-subtitle"
          >
            Patel Hashil Kumar
          </span>
          <a
            href="https://www.linkedin.com/in/hashil-patel-b30641294/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: '#ffffff',
              color: '#000000',
              border: '1px solid rgba(0, 0, 0, 0.12)',
              borderRadius: '24px',
              padding: '10px 16px',
              whiteSpace: 'nowrap',
              fontFamily: 'var(--font-sans)',
              fontSize: '13px',
              fontWeight: 600,
              textDecoration: 'none',
              transition: 'all 0.2s ease',
              boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#f3f4f6';
              e.currentTarget.style.borderColor = '#000000';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#ffffff';
              e.currentTarget.style.borderColor = 'rgba(0, 0, 0, 0.12)';
            }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="#0A66C2">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.738-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
            LinkedIn
          </a>
        </div>
      </motion.nav>

      {/* Main Content Area */}
      <div
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          padding: '60px clamp(20px, 8.33vw, 120px) 0',
        }}
      >
        {/* Header Hero */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '56px' }}
        >
          {/* Pill Badge */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: 'rgba(0, 0, 0, 0.05)',
              border: '1px solid rgba(0, 0, 0, 0.08)',
              padding: '6px 16px',
              borderRadius: '20px',
              fontSize: '13px',
              fontWeight: 600,
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              color: 'rgba(0, 0, 0, 0.7)',
              marginBottom: '20px',
            }}
          >
            <span
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: '#22c55e',
                boxShadow: '0 0 8px rgba(34, 197, 94, 0.6)',
              }}
            />
            Courses, training & hackathons
          </div>

          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(36px, 5.5vw, 68px)',
              fontWeight: 500,
              letterSpacing: '-0.025em',
              lineHeight: 1.1,
              color: '#111111',
              marginBottom: '20px',
            }}
          >
            Certificates & Honors
          </h1>

          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(16px, 1.8vw, 20px)',
              color: 'rgba(0, 0, 0, 0.62)',
              maxWidth: '720px',
              margin: '0 auto 36px',
              lineHeight: 1.6,
            }}
          >
            Courses, training, and hackathons completed by <strong style={{ color: '#000000' }}>Patel Hashil Kumar</strong>.
          </p>

          {/* Quick Metrics Bar */}
          <div
            style={{
              display: 'inline-flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: 'clamp(2px, 2vw, 28px)',
              padding: '16px clamp(8px, 3vw, 28px)',
              backgroundColor: '#ffffff',
              borderRadius: '24px',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.04)',
              border: '1px solid rgba(0, 0, 0, 0.06)',
            }}
          >
            <div style={{ textAlign: 'center', padding: '0 clamp(6px, 2vw, 12px)' }}>
              <div style={{ fontSize: '24px', fontWeight: 700, color: '#111111' }}>6</div>
              <div style={{ fontSize: '12px', color: 'rgba(0,0,0,0.5)', fontWeight: 500 }}>
                Certificates
              </div>
            </div>
            <div
              style={{
                width: '1px',
                backgroundColor: 'rgba(0,0,0,0.1)',
                margin: '4px 0',
              }}
            />
            <div style={{ textAlign: 'center', padding: '0 clamp(6px, 2vw, 12px)' }}>
              <div style={{ fontSize: '24px', fontWeight: 700, color: '#111111' }}>24</div>
              <div style={{ fontSize: '12px', color: 'rgba(0,0,0,0.5)', fontWeight: 500 }}>
                CPD Hours (UK)
              </div>
            </div>
            <div
              style={{
                width: '1px',
                backgroundColor: 'rgba(0,0,0,0.1)',
                margin: '4px 0',
              }}
            />
            <div style={{ textAlign: 'center', padding: '0 clamp(6px, 2vw, 12px)' }}>
              <div style={{ fontSize: '24px', fontWeight: 700, color: '#111111' }}>3</div>
              <div style={{ fontSize: '12px', color: 'rgba(0,0,0,0.5)', fontWeight: 500 }}>
                Verify online
              </div>
            </div>
          </div>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '10px',
            marginBottom: '48px',
          }}
        >
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  padding: '10px 20px',
                  borderRadius: '30px',
                  fontSize: '14px',
                  fontWeight: 600,
                  fontFamily: 'var(--font-sans)',
                  cursor: 'pointer',
                  border: isSelected ? '1px solid #111111' : '1px solid rgba(0, 0, 0, 0.08)',
                  backgroundColor: isSelected ? '#111111' : '#ffffff',
                  color: isSelected ? '#ffffff' : 'rgba(0, 0, 0, 0.7)',
                  boxShadow: isSelected
                    ? '0 6px 16px rgba(0, 0, 0, 0.15)'
                    : '0 2px 6px rgba(0, 0, 0, 0.03)',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  if (!isSelected) {
                    e.currentTarget.style.backgroundColor = '#f4f4f4';
                    e.currentTarget.style.color = '#000000';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isSelected) {
                    e.currentTarget.style.backgroundColor = '#ffffff';
                    e.currentTarget.style.color = 'rgba(0, 0, 0, 0.7)';
                  }
                }}
              >
                {cat}
              </button>
            );
          })}
        </motion.div>

        {/* Certificates Grid */}
        <motion.div
          layout
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 380px), 1fr))',
            gap: 'clamp(24px, 3vw, 36px)',
          }}
        >
          <AnimatePresence mode="popLayout">
            {filteredCertificates.map((cert) => {
              const originalIndex = certificatesData.findIndex((c) => c.id === cert.id);
              return (
                <motion.div
                  key={cert.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35 }}
                  style={{
                    backgroundColor: '#161616',
                    borderRadius: '28px',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    boxShadow: '0 16px 40px rgba(0, 0, 0, 0.12)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = '0 24px 50px rgba(0, 0, 0, 0.22)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 16px 40px rgba(0, 0, 0, 0.12)';
                  }}
                >
                  {/* Certificate Image Frame */}
                  <div
                    onClick={() => setActiveModalIndex(originalIndex)}
                    style={{
                      position: 'relative',
                      width: '100%',
                      paddingTop: '68%',
                      backgroundColor: '#0a0a0a',
                      cursor: 'pointer',
                      overflow: 'hidden',
                    }}
                  >
                    <img
                      src={cert.image}
                      alt={cert.title}
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain',
                        padding: '12px',
                        transition: 'transform 0.35s ease',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.03)')}
                      onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                      loading="lazy"
                    />

                    {/* Quick Expand Overlay Hint */}
                    <div
                      style={{
                        position: 'absolute',
                        bottom: '12px',
                        right: '12px',
                        backgroundColor: 'rgba(0, 0, 0, 0.75)',
                        backdropFilter: 'blur(8px)',
                        color: '#ffffff',
                        padding: '6px 12px',
                        borderRadius: '16px',
                        fontSize: '12px',
                        fontWeight: 600,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        pointerEvents: 'none',
                        border: '1px solid rgba(255, 255, 255, 0.15)',
                      }}
                    >
                      <svg width="14" height="14" viewBox="0 0 256 256" fill="currentColor">
                        <path d="M216,48V88a8,8,0,0,1-16,0V67.31L141.66,125.66a8,8,0,0,1-11.32-11.32L188.69,56H168a8,8,0,0,1,0-16h48A8,8,0,0,1,216,48ZM125.66,130.34a8,8,0,0,0-11.32,0L56,188.69V168a8,8,0,0,0-16,0v48a8,8,0,0,0,8,8H96a8,8,0,0,0,0-16H75.31l58.35-58.34A8,8,0,0,0,125.66,130.34Z" />
                      </svg>
                      Enlarge
                    </div>

                    {/* Category pill top left */}
                    <div
                      style={{
                        position: 'absolute',
                        top: '12px',
                        left: '12px',
                        backgroundColor: 'rgba(255, 255, 255, 0.92)',
                        color: '#111111',
                        padding: '4px 10px',
                        borderRadius: '12px',
                        fontSize: '11px',
                        fontWeight: 700,
                        letterSpacing: '0.02em',
                        pointerEvents: 'none',
                      }}
                    >
                      {cert.badge}
                    </div>
                  </div>

                  {/* Certificate Info Body */}
                  <div
                    style={{
                      padding: '24px',
                      display: 'flex',
                      flexDirection: 'column',
                      flexGrow: 1,
                      justifyContent: 'space-between',
                      gap: '18px',
                    }}
                  >
                    <div>
                      {/* Issuer & Date */}
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '12px',
                          marginBottom: '10px',
                        }}
                      >
                        <span
                          style={{
                            fontSize: '13px',
                            fontWeight: 600,
                            color: '#9ca3af',
                            textTransform: 'uppercase',
                            letterSpacing: '0.03em',
                          }}
                        >
                          {cert.issuer}
                        </span>
                        <span
                          style={{
                            fontSize: '12px',
                            color: '#6b7280',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {cert.date}
                        </span>
                      </div>

                      {/* Title */}
                      <h3
                        style={{
                          fontFamily: 'var(--font-sans)',
                          fontSize: '19px',
                          fontWeight: 600,
                          lineHeight: 1.35,
                          color: '#ffffff',
                          marginBottom: '12px',
                        }}
                      >
                        {cert.title}
                      </h3>

                      <p
                        style={{
                          fontSize: '14px',
                          color: 'rgba(255, 255, 255, 0.65)',
                          lineHeight: 1.55,
                          marginBottom: '16px',
                        }}
                      >
                        {cert.description}
                      </p>

                      {/* Highlights */}
                      <ul
                        style={{
                          listStyle: 'none',
                          padding: 0,
                          margin: 0,
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '6px',
                        }}
                      >
                        {cert.highlights.map((h, i) => (
                          <li
                            key={i}
                            style={{
                              display: 'flex',
                              alignItems: 'flex-start',
                              gap: '8px',
                              fontSize: '12.5px',
                              color: 'rgba(255, 255, 255, 0.8)',
                              lineHeight: 1.4,
                            }}
                          >
                            <span style={{ color: '#22c55e', fontSize: '13px', lineHeight: 1 }}>
                              ✓
                            </span>
                            {h}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Footer Actions */}
                    <div
                      style={{
                        paddingTop: '16px',
                        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '12px',
                      }}
                    >
                      <button
                        onClick={() => setActiveModalIndex(originalIndex)}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: '#ffffff',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          fontSize: '13px',
                          fontWeight: 600,
                          cursor: 'pointer',
                          padding: 0,
                          transition: 'opacity 0.2s ease',
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.7')}
                        onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
                      >
                        <svg width="16" height="16" viewBox="0 0 256 256" fill="currentColor">
                          <path d="M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.35c18.83-18.82,27.3-37.6,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231,128,133.33,133.33,0,0,1,207.93,158.75C185.67,180.81,158.78,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z" />
                        </svg>
                        View Full Size
                      </button>

                      {cert.verifyUrl && (
                        <a
                          href={cert.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                            backgroundColor: 'rgba(255, 255, 255, 0.1)',
                            color: '#ffffff',
                            padding: '6px 12px',
                            borderRadius: '16px',
                            fontSize: '12px',
                            fontWeight: 600,
                            textDecoration: 'none',
                            transition: 'all 0.2s ease',
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = '#ffffff';
                            e.currentTarget.style.color = '#000000';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
                            e.currentTarget.style.color = '#ffffff';
                          }}
                        >
                          {verifyLabel(cert.verifyUrl)}
                          <svg width="12" height="12" viewBox="0 0 256 256" fill="currentColor">
                            <path d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z" />
                          </svg>
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Bottom Callout */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{
            marginTop: '80px',
            padding: '48px clamp(24px, 4vw, 56px)',
            backgroundColor: '#ffffff',
            borderRadius: '32px',
            textAlign: 'center',
            boxShadow: '0 16px 40px rgba(0, 0, 0, 0.04)',
            border: '1px solid rgba(0, 0, 0, 0.08)',
          }}
        >
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(28px, 3.5vw, 42px)',
              fontWeight: 500,
              letterSpacing: '-0.02em',
              marginBottom: '14px',
              color: '#111111',
            }}
          >
            Want to collaborate on your next vision?
          </h2>
          <p
            style={{
              fontSize: '16px',
              color: 'rgba(0, 0, 0, 0.6)',
              maxWidth: '540px',
              margin: '0 auto 28px',
              lineHeight: 1.6,
            }}
          >
            Always open to discussing AI systems, web development, research, and high-impact
            engineering projects.
          </p>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '14px',
            }}
          >
            <button
              onClick={onBack}
              style={{
                backgroundColor: 'rgb(28, 28, 28)',
                color: '#ffffff',
                border: 'none',
                borderRadius: '24px',
                padding: '12px 28px',
                fontFamily: 'var(--font-sans)',
                fontSize: '15px',
                fontWeight: 600,
                cursor: 'pointer',
                boxShadow: '0 4px 14px rgba(0, 0, 0, 0.15)',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#383838')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'rgb(28, 28, 28)')}
            >
              Return to Portfolio
            </button>
            <a
              href="https://www.linkedin.com/in/hashil-patel-b30641294/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                backgroundColor: '#ffffff',
                color: '#111111',
                border: '1px solid rgba(0, 0, 0, 0.15)',
                borderRadius: '24px',
                padding: '12px 28px',
                fontFamily: 'var(--font-sans)',
                fontSize: '15px',
                fontWeight: 600,
                textDecoration: 'none',
                transition: 'all 0.2s ease',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#f3f4f6')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#ffffff')}
            >
              Message on LinkedIn
            </a>
          </div>
        </motion.div>
      </div>

      {/* Interactive Fullscreen Lightbox / Modal */}
      <AnimatePresence>
        {activeModalIndex !== null && activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setActiveModalIndex(null)}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              backgroundColor: 'rgba(0, 0, 0, 0.88)',
              backdropFilter: 'blur(16px)',
              zIndex: 9999,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 'clamp(16px, 3vw, 40px)',
              cursor: 'zoom-out',
            }}
          >
            {/* Modal Dialog Container */}
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                position: 'relative',
                maxWidth: '1080px',
                width: '100%',
                maxHeight: '90vh',
                backgroundColor: '#1a1a1a',
                borderRadius: '28px',
                overflow: 'hidden',
                boxShadow: '0 30px 90px rgba(0, 0, 0, 0.6)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                display: 'flex',
                flexDirection: 'column',
                cursor: 'default',
              }}
            >
              {/* Modal Top Bar */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '16px 24px',
                  backgroundColor: '#141414',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: '12px',
                      color: 'rgba(255, 255, 255, 0.5)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.04em',
                    }}
                  >
                    {activeCert.issuer} • {activeCert.date}
                  </div>
                  <div
                    style={{
                      fontSize: '16px',
                      fontWeight: 600,
                      color: '#ffffff',
                    }}
                  >
                    {activeCert.title}
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  {activeCert.verifyUrl && (
                    <a
                      href={activeCert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        backgroundColor: '#ffffff',
                        color: '#000000',
                        padding: '6px 14px',
                        borderRadius: '16px',
                        fontSize: '12px',
                        fontWeight: 600,
                        textDecoration: 'none',
                      }}
                    >
                      {verifyLabel(activeCert.verifyUrl)}
                      <svg width="12" height="12" viewBox="0 0 256 256" fill="currentColor">
                        <path d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z" />
                      </svg>
                    </a>
                  )}

                  <button
                    onClick={() => setActiveModalIndex(null)}
                    aria-label="Close Preview"
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                      border: 'none',
                      color: '#ffffff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      fontSize: '18px',
                      transition: 'background-color 0.2s ease',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.2)')}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)')}
                  >
                    ✕
                  </button>
                </div>
              </div>

              {/* High Res Certificate Image */}
              <div
                style={{
                  position: 'relative',
                  flexGrow: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#0d0d0d',
                  padding: '24px',
                  overflowY: 'auto',
                  maxHeight: 'calc(90vh - 120px)',
                }}
              >
                <img
                  src={activeCert.image}
                  alt={activeCert.title}
                  style={{
                    maxWidth: '100%',
                    maxHeight: '70vh',
                    objectFit: 'contain',
                    borderRadius: '8px',
                    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.5)',
                  }}
                />

                {/* Left arrow */}
                <button
                  onClick={() =>
                    setActiveModalIndex(
                      (prev) => (prev - 1 + certificatesData.length) % certificatesData.length
                    )
                  }
                  aria-label="Previous Certificate"
                  style={{
                    position: 'absolute',
                    left: '16px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: '44px',
                    height: '44px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(0, 0, 0, 0.6)',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.9)')}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.6)')}
                >
                  <svg width="20" height="20" viewBox="0 0 256 256" fill="currentColor">
                    <path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z" />
                  </svg>
                </button>

                {/* Right arrow */}
                <button
                  onClick={() =>
                    setActiveModalIndex((prev) => (prev + 1) % certificatesData.length)
                  }
                  aria-label="Next Certificate"
                  style={{
                    position: 'absolute',
                    right: '16px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: '44px',
                    height: '44px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(0, 0, 0, 0.6)',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.9)')}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.6)')}
                >
                  <svg width="20" height="20" viewBox="0 0 256 256" fill="currentColor">
                    <path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z" />
                  </svg>
                </button>
              </div>

              {/* Bottom strip */}
              <div
                style={{
                  padding: '12px 24px',
                  backgroundColor: '#141414',
                  borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: '13px',
                  color: 'rgba(255, 255, 255, 0.6)',
                }}
              >
                <span>
                  Certificate {activeModalIndex + 1} of {certificatesData.length}
                </span>
                <span>Press Esc to close • Use ← / → keys to browse</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
