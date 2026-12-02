import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Download } from 'lucide-react';
import portraitImg from '../assets/asin-portrait.jpg';
import { PROFILE } from '../data/portfolioData';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef(null);
  const [cvStatus, setCvStatus] = useState('');

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.about__anim', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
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

  const handleDownloadCV = async () => {
    setCvStatus('');
    try {
      const res = await fetch(PROFILE.resumePath, { method: 'HEAD' });
      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || contentType.includes('text/html')) {
        setCvStatus(
          `Place "${PROFILE.resumeFileName}" in the public/ folder to enable direct PDF download.`
        );
        return;
      }
      const link = document.createElement('a');
      link.href = PROFILE.resumePath;
      link.download = PROFILE.resumeFileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch {
      setCvStatus(
        `Place "${PROFILE.resumeFileName}" in the public/ folder to enable direct PDF download.`
      );
    }
  };

  return (
    <section id="about" ref={sectionRef} className="section-dark about">
      <div className="container">
        <div className="about__header about__anim">
          <div className="about__header-top">
            <span className="label-micro about__eyebrow">03 / EXECUTIVE PROFILE</span>
            <div className="availability-pill about__status">
              <span className="availability-dot" aria-hidden="true" />
              <span>{PROFILE.availability}</span>
            </div>
          </div>
          <h2 className="section-heading">
            A LITTLE
            <br />
            ABOUT ME<span className="accent-red">.</span>
          </h2>
        </div>

        <div className="about__grid">
          <div className="about__portrait-col about__anim">
            <div className="about__portrait-frame">
              <img
                src={portraitImg}
                alt="Portrait of Asin M., Independent Web Developer"
                loading="lazy"
                className="about__portrait-img"
              />
            </div>
            <div className="about__portrait-caption">
              <span className="label-micro">ASIN M.</span>
              <span className="label-micro accent-red">WEB DEVELOPER</span>
            </div>
          </div>

          <div className="about__content-col">
            <div className="about__narrative about__anim">
              <h3 className="about__headline font-display">{PROFILE.aboutHeadline}</h3>
              <p className="about__statement">{PROFILE.aboutSummary}</p>
            </div>

            <div className="about__dossier about__anim">
              <div className="about__fact-row">
                <span className="label-micro about__fact-label">FULL NAME</span>
                <span className="about__fact-val">{PROFILE.name}</span>
              </div>
              <div className="about__fact-row">
                <span className="label-micro about__fact-label">DESIGNATION</span>
                <span className="about__fact-val">{PROFILE.role}</span>
              </div>
              <div className="about__fact-row">
                <span className="label-micro about__fact-label">CORE STACK</span>
                <span className="about__fact-val">
                  React.js, Node.js, Express.js, MySQL, Supabase
                </span>
              </div>
              <div className="about__fact-row">
                <span className="label-micro about__fact-label">EDUCATION</span>
                <span className="about__fact-val">{PROFILE.education.degree}</span>
              </div>
              <div className="about__fact-row">
                <span className="label-micro about__fact-label">INSTITUTION</span>
                <span className="about__fact-val">{PROFILE.education.college}</span>
              </div>
              <div className="about__fact-row">
                <span className="label-micro about__fact-label">LOCATION</span>
                <span className="about__fact-val">{PROFILE.education.location}</span>
              </div>
            </div>

            <div className="about__actions about__anim">
              <button
                type="button"
                onClick={handleDownloadCV}
                className="btn-editorial btn-editorial-solid"
              >
                <Download size={15} strokeWidth={1.75} />
                <span>DOWNLOAD CV</span>
              </button>

              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="btn-editorial btn-editorial-dark"
              >
                <span>LINKEDIN PROFILE</span>
                <ArrowUpRight size={15} strokeWidth={1.75} />
              </a>

              {cvStatus && (
                <p className="about__cv-note" role="status">
                  {cvStatus}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="about__pillars about__anim">
          {PROFILE.aboutPillars.map((pillar) => (
            <div key={pillar.index} className="about__pillar">
              <span className="label-micro accent-red">{pillar.index}</span>
              <h4 className="about__pillar-title font-display">{pillar.title}</h4>
              <p className="about__pillar-detail">{pillar.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
