import React, { lazy, Suspense, useState, useEffect } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'framer-motion';
import { prefersReducedMotion } from './utils/motion';
import Preloader from './components/Preloader';
import Header from './components/Header';
import AmbientBg from './components/AmbientBg';
import Hero from './components/Hero';
import RecentWork from './components/RecentWork';
import Hello from './components/Hello';
import Journey from './components/Journey';
import Quotes from './components/Quotes';
import Projects from './components/Projects';
import About from './components/About';
import Footer from './components/Footer';

const CertificatesPage = lazy(() => import('./components/CertificatesPage'));

// The intro animation plays once per browser session.
function shouldShowPreloader() {
  if (prefersReducedMotion()) return false;
  try {
    if (sessionStorage.getItem('introSeen')) return false;
    sessionStorage.setItem('introSeen', '1');
  } catch {
    // Storage can be blocked; show the intro.
  }
  return true;
}
const showPreloader = shouldShowPreloader();

export default function App() {
  // Page routing state ('home' | 'certificates')
  const [currentPage, setCurrentPage] = useState(() => {
    if (typeof window !== 'undefined') {
      const path = window.location.pathname.toLowerCase();
      const hash = window.location.hash.toLowerCase();
      if (path === '/certificates' || path.startsWith('/certificates') || hash === '#certificates') {
        return 'certificates';
      }
    }
    return 'home';
  });

  // Handle browser back/forward and hash changes
  useEffect(() => {
    const handleLocationChange = () => {
      const path = window.location.pathname.toLowerCase();
      const hash = window.location.hash.toLowerCase();
      if (path === '/certificates' || path.startsWith('/certificates') || hash === '#certificates') {
        setCurrentPage('certificates');
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else {
        setCurrentPage('home');
      }
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  // Synchronize document title with route
  useEffect(() => {
    if (currentPage === 'certificates') {
      document.title = 'Certificates & Honors — Hashil Patel';
    } else {
      document.title = 'Hashil Patel — AI & Machine Learning Student';
    }
  }, [currentPage]);

  const navigateTo = (page) => {
    if (page === 'certificates') {
      window.history.pushState(null, '', '/certificates');
      setCurrentPage('certificates');
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else {
      window.history.pushState(null, '', '/');
      setCurrentPage('home');
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  // Always start from top of website on reload / mount
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

    const handleBeforeUnload = () => {
      window.scrollTo(0, 0);
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, []);

  // Initialize Lenis Smooth Scrolling (matches Framer's Lenis integration)
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    });

    // Ensure Lenis starts at top immediately
    lenis.scrollTo(0, { immediate: true });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
    <div style={{ position: 'relative', width: '100%', minHeight: '100vh', overflow: 'hidden' }}>
      {/* Black Shutter Preloader */}
      {showPreloader && <Preloader />}

      {/* Background Lighting & Noise */}
      <AmbientBg />

      {currentPage === 'certificates' ? (
        <Suspense fallback={<div style={{ minHeight: '100vh' }} />}>
          <CertificatesPage onBack={() => navigateTo('home')} />
        </Suspense>
      ) : (
        <>
          {/* Floating Header & Navigation */}
          <Header onNavigate={navigateTo} />

          {/* Main Page Flow */}
          <main style={{ position: 'relative', zIndex: 2 }}>
            <Hero />
            <Projects />
            <Hello />
            <Journey />
            <RecentWork onNavigate={navigateTo} />
            <Quotes />
            <About />
          </main>

          {/* Thank You & Contact Footer */}
          <Footer />
        </>
      )}
    </div>
    </MotionConfig>
  );
}
