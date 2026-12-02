import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import './Education.css';

gsap.registerPlugin(ScrollTrigger);

export default function Education() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.education__anim', {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="education" ref={sectionRef} className="section-dark education">
      <div className="container">
        <div className="education__header education__anim">
          <span className="label-micro education__eyebrow">ACADEMIC FOUNDATION</span>
          <h2 className="section-heading">
            EDUCATION &
            <br />
            LEARNING<span className="accent-red">.</span>
          </h2>
        </div>

        <div className="education__timeline education__anim">
          <div className="education__node">
            <span className="education__dot" aria-hidden="true" />
            <div className="education__card">
              <div className="education__meta">
                <GraduationCap size={16} strokeWidth={1.6} className="accent-red" aria-hidden="true" />
                <span className="label-micro accent-red">UNDERGRADUATE DEGREE</span>
              </div>

              <h3 className="education__degree font-display">
                {PROFILE.education.degree}
              </h3>

              <p className="education__institution">
                {PROFILE.education.college},
                <br />
                {PROFILE.education.location}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
