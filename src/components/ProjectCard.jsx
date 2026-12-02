import { motion } from 'framer-motion';
import { ArrowUpRight, FileText } from 'lucide-react';
import './ProjectCard.css';

export default function ProjectCard({ project, viewMode, onOpenCaseStudy }) {
  if (viewMode === 'list') {
    return (
      <motion.article
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="project-list-row"
      >
        <div className="project-list-row__top">
          <div className="project-list-row__thumb-wrap">
            <img
              src={project.previewImage}
              alt={`${project.title} — ${project.category} preview`}
              loading="lazy"
              className="project-list-row__thumb"
            />
          </div>

          <div className="project-list-row__id">
            <span className="label-micro accent-red">PROJECT {project.number}</span>
            <h3 className="project-list-row__title font-display">{project.title}</h3>
            <span className="label-micro project-list-row__cat">{project.category}</span>
          </div>

          <div className="project-list-row__actions">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-editorial btn-editorial-solid"
            >
              <span>VIEW PROJECT</span>
              <ArrowUpRight size={14} strokeWidth={1.75} />
            </a>
            <button
              type="button"
              onClick={() => onOpenCaseStudy(project)}
              className="btn-editorial btn-editorial-dark"
            >
              <FileText size={14} strokeWidth={1.6} />
              <span>CASE STUDY</span>
            </button>
          </div>
        </div>

        <div className="project-list-row__bottom">
          <p className="project-list-row__desc">{project.shortDescription || project.description}</p>
          <ul className="project-tags" aria-label="Technologies used">
            {project.stack.map((tech) => (
              <li key={tech} className="project-tag">
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="project-card"
    >
      <div
        className="project-card__media-wrap"
        data-cursor="view"
        onClick={() => onOpenCaseStudy(project)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpenCaseStudy(project);
          }
        }}
        aria-label={`Open ${project.title} case study`}
      >
        <img
          src={project.previewImage}
          alt={`${project.title} — ${project.category} preview`}
          loading="lazy"
          className="project-card__image"
        />
        <div className="project-card__overlay">
          <span className="project-card__view-pill">
            <span>EXPLORE CASE STUDY</span>
            <ArrowUpRight size={15} strokeWidth={1.75} />
          </span>
        </div>
      </div>

      <div className="project-card__body">
        <div className="project-card__header">
          <div className="project-card__meta">
            <span className="label-micro accent-red">PROJECT {project.number}</span>
            <span className="project-card__sep" aria-hidden="true">/</span>
            <span className="label-micro project-card__category">{project.category}</span>
          </div>
          <h3 className="project-card__title font-display">{project.title}</h3>
        </div>

        <div className="project-card__details">
          <p className="project-card__desc">{project.description}</p>

          <ul className="project-tags" aria-label="Technology stack">
            {project.stack.map((tech) => (
              <li key={tech} className="project-tag">
                {tech}
              </li>
            ))}
          </ul>

          <div className="project-card__cta">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-editorial btn-editorial-solid"
            >
              <span>VIEW PROJECT</span>
              <ArrowUpRight size={15} strokeWidth={1.75} />
            </a>

            <button
              type="button"
              onClick={() => onOpenCaseStudy(project)}
              className="btn-editorial btn-editorial-dark"
            >
              <span>CASE STUDY</span>
              <ArrowUpRight size={15} strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
