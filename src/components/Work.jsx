import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LayoutGrid, List } from 'lucide-react';
import { PROJECTS, WORK_FILTERS } from '../data/portfolioData';
import ProjectCard from './ProjectCard';
import './Work.css';

export default function Work({ onOpenCaseStudy }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [viewMode, setViewMode] = useState('grid');

  const filteredProjects = PROJECTS.filter((project) =>
    project.filters.includes(activeFilter)
  );

  const countLabel = `${String(filteredProjects.length).padStart(2, '0')} ${
    filteredProjects.length === 1 ? 'PROJECT' : 'PROJECTS'
  }.`;

  return (
    <section id="work" className="section-dark work">
      <div className="container">
        <div className="work__header">
          <div>
            <span className="label-micro work__eyebrow">02 / PORTFOLIO SHOWCASE</span>
            <h2 className="section-heading">
              SELECTED
              <br />
              WORKS<span className="accent-red">.</span>
            </h2>
          </div>

          <div className="work__count-wrap">
            <span className="work__count font-display">{countLabel}</span>
          </div>
        </div>

        <div className="work__controls">
          <div className="work__filters" role="tablist" aria-label="Filter projects by category">
            {WORK_FILTERS.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(filter)}
                  className={`work__filter-btn ${isSelected ? 'is-active' : ''}`}
                >
                  <span>{filter}</span>
                  {isSelected && (
                    <motion.span
                      layoutId="work-filter-underline"
                      className="work__filter-line"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="work__view-toggle" role="group" aria-label="Presentation mode">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-pressed={viewMode === 'grid'}
              className={`work__view-btn ${viewMode === 'grid' ? 'is-active' : ''}`}
            >
              <LayoutGrid size={14} strokeWidth={1.6} />
              <span>GRID</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-pressed={viewMode === 'list'}
              className={`work__view-btn ${viewMode === 'list' ? 'is-active' : ''}`}
            >
              <List size={14} strokeWidth={1.6} />
              <span>LIST</span>
            </button>
          </div>
        </div>

        <div className="work__gallery">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeFilter}-${viewMode}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className={viewMode === 'grid' ? 'work__grid' : 'work__list'}
            >
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  viewMode={viewMode}
                  onOpenCaseStudy={onOpenCaseStudy}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
