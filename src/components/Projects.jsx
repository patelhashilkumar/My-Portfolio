import React from 'react';
import ProjectCard from './ProjectCard';

const projects = [
  {
    number: '01',
    title: 'Drone Sim',
    description: 'Autonomous flight simulation finding optimal Energy, Time, and Distance.',
    link: 'https://github.com/patelhashilkumar/drone-sim',
    live: 'https://drone-sim-901y.onrender.com/',
    borderColor: 'rgb(1, 0, 38)',
    pocketColor: 'rgb(4, 0, 74)',
    textColor: '#ffffff',
    bgImage: 'https://framerusercontent.com/images/TwnkNQFLEWNpmIu3nEzVRCas.jpg?width=1632&height=2020',
    graphicImage: 'https://framerusercontent.com/images/IEOBUuCEauHSXD3htblRUSpMTA.png?width=489&height=409',
  },
  {
    number: '02',
    title: 'Flo Studios',
    description: 'Creative studio platform crafting interactive modern web experiences.',
    link: 'https://github.com/patelhashilkumar/flo-studios',
    live: 'https://webisste.vercel.app',
    borderColor: 'rgb(193, 207, 222)',
    pocketColor: 'rgb(228, 231, 237)',
    textColor: 'rgb(18, 18, 18)',
    bgImage: 'https://framerusercontent.com/images/P6uKOhwaryAj0oyu6cfF4jOg5wI.jpg?width=1632&height=2020',
    graphicImage: 'https://framerusercontent.com/images/gJjCI4eGnogbGVLXSSbvyN1E.png?width=986&height=986',
  },
  {
    number: '03',
    title: 'MindWell',
    description: 'AI-driven mental wellness companion designed for cognitive mindful care.',
    link: 'https://studio--studio-639994847-66f7a.us-central1.hosted.app/login',
    live: 'https://studio--studio-639994847-66f7a.us-central1.hosted.app/login',
    borderColor: 'rgb(2, 4, 5)',
    pocketColor: 'rgb(16, 27, 33)',
    textColor: '#ffffff',
    bgImage: 'https://framerusercontent.com/images/1SHK7I3Fjkd0j1mUG6Xn4FBHCCc.jpg?width=1632&height=2020',
    graphicImage: 'https://framerusercontent.com/images/fccWkurPA6PVKME92PhC1om4LF4.png?width=715&height=734',
  },
  {
    number: '04',
    title: 'SignLanguage',
    description: 'Computer vision neural system for real-time sign & gesture translation.',
    link: 'https://github.com/patelhashilkumar/SignLanguage',
    live: null,
    borderColor: 'rgb(18, 12, 32)',
    pocketColor: 'rgb(28, 20, 48)',
    textColor: '#ffffff',
    bgImage: 'https://framerusercontent.com/images/SqHYZ17IogFcBVDNWujdLhEYp6M.jpg?width=1632&height=2020',
    graphicImage: 'https://framerusercontent.com/images/IEOBUuCEauHSXD3htblRUSpMTA.png?width=489&height=409',
  },
];

export default function Projects() {
  return (
    <section
      id="work"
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
      <div style={{ marginBottom: '24px', textAlign: 'center' }}>
        <div className="section-tag">Featured Work</div>
      </div>

      {/* Main Heading */}
      <h2
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(36px, 5.5vw, 76px)',
          fontWeight: 500,
          letterSpacing: '-0.02em',
          lineHeight: 1.1,
          color: '#111111',
          textAlign: 'center',
          marginBottom: '64px',
        }}
      >
        Recent Projects
      </h2>

      {/* Responsive Folder Cards Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
          gap: 'clamp(20px, 2.5vw, 32px)',
          justifyContent: 'center',
          alignItems: 'stretch',
        }}
      >
        {projects.map((proj) => (
          <ProjectCard
            key={proj.number}
            number={proj.number}
            title={proj.title}
            description={proj.description}
            link={proj.link}
            live={proj.live}
            borderColor={proj.borderColor}
            pocketColor={proj.pocketColor}
            textColor={proj.textColor}
            bgImage={proj.bgImage}
            graphicImage={proj.graphicImage}
          />
        ))}
      </div>
    </section>
  );
}
