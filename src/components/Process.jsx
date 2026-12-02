import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROCESS_STEPS } from '../data/portfolioData';
import './Process.css';

gsap.registerPlugin(ScrollTrigger);

export default function Process() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.process__step', {
        y: 34,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="process" ref={sectionRef} className="section-secondary process">
      <div className="container">
        <div className="process__header">
          <div>
            <span className="label-micro process__eyebrow">DEVELOPMENT APPROACH</span>
            <h2 className="section-heading">
              HOW I
              <br />
              BUILD<span className="accent-red">.</span>
            </h2>
          </div>

          <p className="process__note">
            A structured four-stage workflow guiding every application from initial concept to live deployment.
          </p>
        </div>

        <div className="process__timeline">
          {PROCESS_STEPS.map((step) => (
            <article key={step.number} className="process__step">
              <div className="process__step-top">
                <span className="process__num font-display">{step.number}</span>
                <span className="process__dash" aria-hidden="true" />
              </div>

              <h3 className="process__title font-display">
                {step.number} – {step.title}
              </h3>

              <p className="process__desc">{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
