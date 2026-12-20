import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Manifesto from './components/Manifesto';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Portfolio from './components/Portfolio';
import Services from './components/Services';
import Process from './components/Process';
import Reviews from './components/Reviews';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import ProjectCart from './components/ProjectCart';

const THEME_KEY = 'theme';

/** Dark is the signature look; light stays one click away. */
const getInitialTheme = () => {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved === 'light') return false;
  return true;
};

/** Cards with the `glow` class get a spotlight that follows the pointer. */
const useGlow = () => {
  useEffect(() => {
    const onMove = (e) => {
      const el = e.target.closest?.('.glow');
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--gx', `${e.clientX - r.left}px`);
      el.style.setProperty('--gy', `${e.clientY - r.top}px`);
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    return () => document.removeEventListener('pointermove', onMove);
  }, []);
};

function App() {
  const [darkMode, setDarkMode] = useState(getInitialTheme);
  useGlow();

  useEffect(() => {
    localStorage.setItem(THEME_KEY, darkMode ? 'dark' : 'light');
    document.documentElement.classList.toggle('dark', darkMode);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', darkMode ? '#0a0b08' : '#f1efe7');
  }, [darkMode]);

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip-link">Skip to content</a>
      <Navbar darkMode={darkMode} toggleDarkMode={() => setDarkMode((d) => !d)} />
      <main id="main">
        <Hero />
        <Marquee />
        <Manifesto />
        <About />
        <Skills />
        <Experience />
        <Portfolio />
        <Services />
        <Process />
        <Reviews />
        <Blog />
        <Contact />
      </main>
      <Footer />
      <ProjectCart />
      <ScrollToTop />
    </MotionConfig>
  );
}

export default App;
