
import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Footer from './components/Footer';
import SectionDivider from './components/SectionDivider';

const App: React.FC = () => {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal-obs');
    revealElements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative selection:bg-black selection:text-white bg-white">
      <Navbar />
      <main>
        <Hero />
        
        <SectionDivider number="01" />
        <div className="reveal-obs"><About /></div>
        
        <SectionDivider number="02" />
        <div className="reveal-obs"><Skills /></div>
        
        <SectionDivider number="03" />
        <div className="reveal-obs"><Experience /></div>
        
        <SectionDivider number="04" />
        <div className="reveal-obs"><Projects /></div>
        
        <SectionDivider number="05" />
      </main>
      <Footer />
    </div>
  );
};

export default App;
