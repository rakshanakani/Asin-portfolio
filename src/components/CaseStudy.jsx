import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, ExternalLink } from 'lucide-react';
import './CaseStudy.css';

export default function CaseStudy({ project, onClose }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const { caseStudy } = project;

  return (
    <motion.article
      className="case-study"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 24 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="container">
        <div className="case-study__topbar">
          <button
            type="button"
            onClick={onClose}
            className="btn-editorial btn-editorial-dark"
          >
            <ArrowLeft size={15} strokeWidth={1.75} />
            <span>BACK TO WORK</span>
          </button>

          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-editorial btn-editorial-solid"
          >
            <span>VISIT LIVE WEBSITE</span>
            <ArrowUpRight size={15} strokeWidth={1.75} />
          </a>
        </div>

        <header className="case-study__hero">
          <div className="case-study__meta">
            <span className="label-micro accent-red">PROJECT {project.number}</span>
            <span className="label-micro case-study__cat">{project.category}</span>
          </div>

          <h1 className="case-study__title font-display">
            {project.title}
            <span className="accent-red">.</span>
          </h1>

          <p className="case-study__lead">{project.description}</p>
        </header>

        <div className="case-study__visual">
          <img
            src={project.previewImage}
            alt={`${project.title} full application preview`}
            className="case-study__img"
          />
        </div>

        <div className="case-study__grid">
          <section className="case-study__block">
            <span className="label-micro accent-red">01 / PROJECT OVERVIEW</span>
            <h2 className="case-study__subhead font-display">The Concept & Architecture</h2>
            <p className="case-study__text">{caseStudy.overview}</p>
          </section>

          <section className="case-study__block">
            <span className="label-micro accent-red">02 / PROJECT OBJECTIVES</span>
            <h2 className="case-study__subhead font-display">Core Goals</h2>
            <ul className="case-study__objectives">
              {caseStudy.objectives.map((obj, idx) => (
                <li key={idx} className="case-study__objective-item">
                  <span className="label-micro accent-red">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="case-study__block">
            <span className="label-micro accent-red">03 / DESIGN & FRONTEND</span>
            <h2 className="case-study__subhead font-display">Responsive Interface</h2>
            <p className="case-study__text">{caseStudy.designAndFrontend}</p>
          </section>

          <section className="case-study__block">
            <span className="label-micro accent-red">04 / BACKEND IMPLEMENTATION</span>
            <h2 className="case-study__subhead font-display">Server Logic & APIs</h2>
            <p className="case-study__text">{caseStudy.backendImplementation}</p>
          </section>

          <section className="case-study__block">
            <span className="label-micro accent-red">05 / DATABASE INTEGRATION</span>
            <h2 className="case-study__subhead font-display">Structured Data Layer</h2>
            <p className="case-study__text">{caseStudy.databaseIntegration}</p>
          </section>

          <section className="case-study__block">
            <span className="label-micro accent-red">06 / TECHNOLOGIES USED</span>
            <h2 className="case-study__subhead font-display">Technical Stack</h2>
            <div className="case-study__tech-list">
              {caseStudy.technologies.map((tech) => (
                <div key={tech.name} className="case-study__tech-row">
                  <span className="case-study__tech-name font-display">{tech.name}</span>
                  <span className="case-study__tech-role">{tech.role}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="case-study__footer-cta">
          <div>
            <span className="label-micro case-study__cat">LIVE DEPLOYMENT</span>
            <h2 className="case-study__footer-title font-display">
              EXPERIENCE {project.title} LIVE.
            </h2>
          </div>

          <div className="case-study__footer-actions">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-editorial btn-editorial-solid"
            >
              <span>OPEN MENSWEARVIBE.VERCEL.APP</span>
              <ExternalLink size={15} strokeWidth={1.75} />
            </a>
            <button
              type="button"
              onClick={onClose}
              className="btn-editorial btn-editorial-dark"
            >
              <span>RETURN TO PORTFOLIO</span>
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
