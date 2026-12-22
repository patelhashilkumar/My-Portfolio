import React from 'react';
import ProjectCard from './ProjectCard';

const projects = [
  {
    number: '01',
    title: 'Drone Sim',
    description: 'Autonomous flight simulation finding optimal Energy, Time, and Distance.',
    built: 'A 3D route planner for several drones, using RRT* search and B-spline smoothing, with a live Three.js dashboard and k-means and DBSCAN clustering of flight paths.',
    stack: ['Python', 'FastAPI', 'scikit-learn', 'Three.js', 'WebSockets'],
    link: 'https://github.com/patelhashilkumar/drone-sim',
    live: 'https://drone-sim-901y.onrender.com/',
    borderColor: 'rgb(1, 0, 38)',
    pocketColor: 'rgb(4, 0, 74)',
    textColor: '#ffffff',
    bgImage: '/assets/projects/drone-sim-bg.webp',
    graphicImage: '/assets/projects/arrow-art.webp',
  },
  {
    number: '02',
    title: 'Flo Studios',
    description: 'Creative studio platform crafting interactive modern web experiences.',
    built: 'A studio marketing site with a 3D scene, enquiry and job application forms, and pages pre-rendered for search engines.',
    stack: ['React', 'Three.js', 'GSAP', 'Supabase', 'Vercel'],
    link: 'https://github.com/patelhashilkumar/flo-studios',
    live: 'https://webisste.vercel.app',
    borderColor: 'rgb(193, 207, 222)',
    pocketColor: 'rgb(228, 231, 237)',
    textColor: 'rgb(18, 18, 18)',
    bgImage: '/assets/projects/flo-studios-bg.webp',
    graphicImage: '/assets/projects/flo-studios-art.webp',
  },
  {
    number: '03',
    title: 'MindWell',
    description: 'AI-driven mental wellness companion designed for cognitive mindful care.',
    link: null,
    live: 'https://studio--studio-639994847-66f7a.us-central1.hosted.app/login',
    borderColor: 'rgb(2, 4, 5)',
    pocketColor: 'rgb(16, 27, 33)',
    textColor: '#ffffff',
    bgImage: '/assets/projects/mindwell-bg.webp',
    graphicImage: '/assets/projects/mindwell-art.webp',
  },
  {
    number: '04',
    title: 'SignLanguage',
    description: 'Webcam app that turns sign language gestures into text.',
    built: 'A Flask web app that tracks hands with MediaPipe, then sends the frame to Gemini to interpret the sign.',
    stack: ['Python', 'Flask', 'OpenCV', 'MediaPipe', 'Gemini'],
    link: 'https://github.com/patelhashilkumar/SignLanguage',
    live: null,
    borderColor: 'rgb(18, 12, 32)',
    pocketColor: 'rgb(28, 20, 48)',
    textColor: '#ffffff',
    bgImage: '/assets/projects/sign-language-bg.webp',
    graphicImage: '/assets/projects/arrow-art.webp',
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
          gap: '56px clamp(20px, 2.5vw, 32px)',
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
            built={proj.built}
            stack={proj.stack}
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
