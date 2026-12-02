import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Plus } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolioData';
import './Skills.css';

gsap.registerPlugin(ScrollTrigger);

export default function Skills() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.skills__row', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="section-dark skills">
      <div className="container">
        <div className="skills__header">
          <span className="label-micro skills__eyebrow">04 / TECHNICAL STACK</span>
          <h2 className="section-heading">
            TOOLS &
            <br />
            TECHNOLOGIES<span className="accent-red">.</span>
          </h2>
        </div>

        <div className="skills__table">
          {SKILL_GROUPS.map((group) => (
            <div key={group.category} className="skills__row">
              <div className="skills__cat-col">
                <span className="label-micro accent-red">{group.index}</span>
                <h3 className="skills__category font-display">{group.category}</h3>
              </div>

              <ul className="skills__items" aria-label={group.category}>
                {group.items.map((item) => (
                  <li key={item} className="skills__item">
                    <Plus size={14} strokeWidth={1.75} className="skills__icon" aria-hidden="true" />
                    <span className="skills__name font-display">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
