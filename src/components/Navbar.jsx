import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';
import './Navbar.css';

export default function Navbar({ activeSection, onNavigate, isCaseStudyOpen, onCloseCaseStudy }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    if (isCaseStudyOpen && onCloseCaseStudy) {
      onCloseCaseStudy();
      setTimeout(() => onNavigate(id), 80);
    } else {
      onNavigate(id);
    }
  };

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="navbar__inner container">
          <button
            type="button"
            className="navbar__logo font-display"
            onClick={() => handleNavClick('home')}
            aria-label="Asin M. Home"
          >
            {PROFILE.brand}
          </button>

          <nav className="navbar__menu" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id && !isCaseStudyOpen;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`navbar__link ${isActive ? 'is-active' : ''}`}
                >
                  <span className="navbar__num">{item.number} /</span>
                  <span className="navbar__label">{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      className="navbar__indicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="navbar__right">
            <div className="availability-pill navbar__availability">
              <span className="availability-dot" aria-hidden="true" />
              <span>OPEN TO WORK</span>
            </div>

            <button
              type="button"
              className="navbar__toggle"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mobile-menu__inner container">
              <div className="mobile-menu__meta">
                <span className="label-micro">{PROFILE.tagline}</span>
                <div className="availability-pill">
                  <span className="availability-dot" aria-hidden="true" />
                  <span>{PROFILE.availability}</span>
                </div>
              </div>

              <ul className="mobile-menu__list">
                {NAV_ITEMS.map((item, idx) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12 + idx * 0.05, duration: 0.4 }}
                  >
                    <button
                      type="button"
                      className={`mobile-menu__link font-display ${
                        activeSection === item.id ? 'is-active' : ''
                      }`}
                      onClick={() => handleNavClick(item.id)}
                    >
                      <span className="mobile-menu__num">{item.number} /</span>
                      <span>{item.label}</span>
                    </button>
                  </motion.li>
                ))}
              </ul>

              <div className="mobile-menu__footer">
                <a href={`mailto:${PROFILE.contact.email}`} className="label-micro">
                  {PROFILE.contact.email}
                </a>
                <a
                  href={PROFILE.contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="label-micro"
                >
                  LINKEDIN ↗
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
