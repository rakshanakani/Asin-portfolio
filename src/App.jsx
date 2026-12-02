import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Work from './components/Work';
import CaseStudy from './components/CaseStudy';
import About from './components/About';
import Skills from './components/Skills';
import Process from './components/Process';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { NAV_ITEMS } from './data/portfolioData';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (selectedProject) return;

    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-38% 0px -48% 0px',
        threshold: 0.01,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [selectedProject]);

  const navigateToSection = (id) => {
    setSelectedProject(null);
    setActiveSection(id);
    requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  };

  return (
    <>
      <CustomCursor />
      <Navbar
        activeSection={activeSection}
        onNavigate={navigateToSection}
        isCaseStudyOpen={Boolean(selectedProject)}
        onCloseCaseStudy={() => setSelectedProject(null)}
      />

      <main>
        <AnimatePresence mode="wait">
          {selectedProject ? (
            <CaseStudy
              key={selectedProject.id}
              project={selectedProject}
              onClose={() => setSelectedProject(null)}
            />
          ) : (
            <div key="portfolio-home">
              <Hero onExploreWork={() => navigateToSection('work')} />
              <Work onOpenCaseStudy={(proj) => setSelectedProject(proj)} />
              <About />
              <Skills />
              <Process />
              <Education />
              <Contact />
            </div>
          )}
        </AnimatePresence>
      </main>

      <Footer onNavigate={navigateToSection} />
    </>
  );
}
