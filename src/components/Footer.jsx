import { ArrowUp } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';
import './Footer.css';

export default function Footer({ onNavigate }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand-col">
            <span className="footer__logo font-display">{PROFILE.brand}</span>
            <p className="label-micro footer__tagline">{PROFILE.tagline}.</p>
            <div className="availability-pill footer__availability">
              <span className="availability-dot" aria-hidden="true" />
              <span>{PROFILE.availability}</span>
            </div>
          </div>

          <nav className="footer__nav" aria-label="Footer navigation">
            <span className="label-micro footer__col-title">NAVIGATION</span>
            <ul className="footer__list">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="footer__link"
                  >
                    <span className="accent-red">{item.number} /</span> {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__connect">
            <span className="label-micro footer__col-title">CONNECT</span>
            <ul className="footer__list">
              <li>
                <a
                  href={PROFILE.contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="footer__link"
                >
                  LINKEDIN ↗
                </a>
              </li>
              <li>
                <a href={`mailto:${PROFILE.contact.email}`} className="footer__link">
                  EMAIL ↗
                </a>
              </li>
            </ul>
          </div>

          <div className="footer__top-btn-wrap">
            <button
              type="button"
              onClick={scrollToTop}
              className="btn-editorial btn-editorial-dark"
              aria-label="Back to top"
            >
              <span>BACK TO TOP</span>
              <ArrowUp size={15} strokeWidth={1.75} />
            </button>
          </div>
        </div>

        <div className="footer__bottom">
          <span className="label-micro">Copyright © 2026 {PROFILE.name}</span>
          <span className="label-micro">BUILT WITH REACT &amp; GSAP</span>
        </div>
      </div>
    </footer>
  );
}
