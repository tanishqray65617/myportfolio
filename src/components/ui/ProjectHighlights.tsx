import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import type { ProjectItem } from '../../data/portfolio';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useHorizontalSwipe } from '../../hooks/useHorizontalSwipe';
import './ProjectHighlights.css';

export function ProjectHighlights({ project }: { project: ProjectItem }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const root = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const slides = [
    { label: 'Overview', text: project.summary },
    { label: 'Technologies', text: project.id === 'enroute' ? [...project.tech, 'Firebase Realtime Database'].join(' · ') : project.tech.join(' · ') },
    { label: project.id === 'enroute' ? 'GPS sources' : 'Project context', text: project.id === 'enroute' ? 'Dedicated bus GPS devices or Android phone beacons send location updates to Firebase Realtime Database, which feeds the student live map.' : project.context },
    { label: 'Timeline', text: project.id === 'enroute' ? 'Campus bus hardware compatibility was being tested at the time of announcement.' : project.period },
  ].filter(slide => slide.text);
  const move = (delta: number) => setActive(index => (index + delta + slides.length) % slides.length);

  const swipe = useHorizontalSwipe(move);
  const count = slides.length;

  useEffect(() => {
    if (paused || reducedMotion || count < 2) return;
    const timer = window.setTimeout(() => setActive(index => (index + 1) % count), 7000);
    return () => window.clearTimeout(timer);
  }, [active, count, paused, reducedMotion]);

  useGSAP(() => {
    if (reducedMotion || !root.current) return;
    gsap.from('[data-highlight-current]', {
      opacity: 0, y: 10, filter: 'blur(5px)', duration: 0.44, ease: 'power2.out',
    });
  }, { scope: root, dependencies: [active, reducedMotion], revertOnUpdate: true });

  return (
    <section ref={root} className="project-highlights" aria-label="Project highlights" {...swipe}
      onKeyDown={event => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        move(event.key === 'ArrowLeft' ? -1 : 1);
      }}>
      <h2 className="project-highlights__heading">Project highlights</h2>
      <span className="project-highlights__number" aria-hidden="true">0{active + 1}</span>
      <div className="project-highlights__slides" aria-live={paused || reducedMotion ? "polite" : "off"} aria-atomic="true">
        {slides.map((slide, index) => (
          <div key={slide.label} data-highlight-current={index === active ? '' : undefined}
            inert={index !== active} className="project-highlights__slide">
            <span className="project-highlights__label">{slide.label}</span>
            <p>{slide.text}</p>
          </div>
        ))}
      </div>
      <div className="project-highlights__bottom">
        <div className="project-highlights__links">
          {project.liveUrl && <a className="page-link" href={project.liveUrl}>Live site ↗</a>}
          {project.githubUrl && <a className="page-link" href={project.githubUrl}>Source code ↗</a>}
        </div>
        {count > 1 && <div className="project-highlights__controls">
          {slides.map((slide, index) => (
            <button key={slide.label} type="button" aria-label={slide.label}
              aria-pressed={index === active} onClick={() => setActive(index)}>{index + 1}</button>
          ))}
          {!reducedMotion && <button type="button" className="project-highlights__pause"
            onClick={() => setPaused(value => !value)}>{paused ? 'Play' : 'Pause'}</button>}
        </div>}
      </div>
    </section>
  );
}
