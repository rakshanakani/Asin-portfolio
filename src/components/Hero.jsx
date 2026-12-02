import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import './Hero.css';

export default function Hero({ onExploreWork }) {
  const heroRef = useRef(null);
  const spotlightRef = useRef(null);
  const silhouetteRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (prefersReducedMotion) return;

      gsap.from('.hero__reveal', {
        y: 64,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: 'power4.out',
        clearProps: 'transform',
      });

      gsap.from('.hero__meta-item', {
        y: 16,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        delay: 0.15,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const handleMouseMove = (e) => {
      const rect = heroEl.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const normX = x / rect.width - 0.5;
      const normY = y / rect.height - 0.5;

      if (spotlightRef.current) {
        spotlightRef.current.style.setProperty('--mx', `${x}px`);
        spotlightRef.current.style.setProperty('--my', `${y}px`);
      }

      if (silhouetteRef.current) {
        gsap.to(silhouetteRef.current, {
          x: normX * 26,
          y: normY * 20,
          duration: 0.8,
          ease: 'power2.out',
        });
      }
    };

    heroEl.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => heroEl.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="home" ref={heroRef} className="hero">
      <div className="hero__grid-bg" aria-hidden="true" />
      <div ref={spotlightRef} className="hero__spotlight" aria-hidden="true" />

      {/* Abstract Architectural Silhouette Composition */}
      <div ref={silhouetteRef} className="hero__silhouette" aria-hidden="true">
        <div className="hero__silhouette-ring" />
        <div className="hero__silhouette-monolith" />
        <div className="hero__silhouette-accent" />
      </div>

      <div className="hero__inner container">
        <div className="hero__top-bar">
          <span className="label-micro hero__meta-item">{PROFILE.tagline}</span>
          <span className="label-micro hero__meta-item hero__year">{PROFILE.portfolioLabel}</span>
        </div>

        <div className="hero__headline-wrap">
          <h1 className="hero__headline font-display">
            <span className="hero__line">
              <span className="hero__reveal">DIGITAL</span>
            </span>
            <span className="hero__line">
              <span className="hero__reveal">THINKER.</span>
            </span>
            <span className="hero__line">
              <span className="hero__reveal accent-red">WEB BUILDER.</span>
            </span>
          </h1>
        </div>

        <div className="hero__bottom-grid">
          <div className="hero__bio hero__meta-item">
            <div className="availability-pill hero__availability">
              <span className="availability-dot" aria-hidden="true" />
              <span>{PROFILE.availability}</span>
            </div>
            <p className="hero__description">{PROFILE.heroDescription}</p>
            <div className="hero__actions">
              <button
                type="button"
                onClick={onExploreWork}
                className="btn-editorial btn-editorial-solid"
              >
                <span>SELECTED WORKS</span>
                <ArrowUpRight size={15} strokeWidth={1.75} />
              </button>
              <a
                href="#contact"
                className="btn-editorial btn-editorial-dark"
              >
                <span>GET IN TOUCH</span>
              </a>
            </div>
          </div>

          <a href="#work" className="hero__scroll hero__meta-item" aria-label="Scroll to Selected Works">
            <span className="label-micro">SCROLL TO EXPLORE</span>
            <span className="hero__scroll-line">
              <ArrowDown size={14} strokeWidth={1.5} />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
