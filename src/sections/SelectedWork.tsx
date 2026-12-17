import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WorkPortrait } from '../components/WorkPortrait';
import { getLenisInstance } from '../animations/scroll';
import { PROJECTS_DATA as projects } from '../data/portfolio';
import { ARCHIVE, projectPath } from '../data/siteRoutes';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './SelectedWork.css';

const count = projects.length;
const number = (n: number) => String(n + 1).padStart(2, '0');

// Temporary monochrome project marks, in archive order.
const marks = [
  <path key="M20 " d="M20 70 50 20H80L50 70H80" stroke="currentColor" strokeWidth="12" fill="none"/>,
  <path key="M12 " d="M12 18H42V41H58V18H88V82H58V59H42V82H12Z"/>,
  Array.from({length:9}, (_,i) => <ellipse key={i} cx="50" cy="50" rx="39" ry="14" transform={`rotate(${i*20} 50 50)`} fill="none" stroke="currentColor" strokeWidth="2"/>),
  <path key="M14 " d="M14 15H43V64H57V15H86V52A36 36 0 0 1 14 52Z"/>,
  [20,38,56,74].map(y => <path key={y} d={`M8 ${y}q21 -15 42 0t42 0`} stroke="currentColor" strokeWidth="9" fill="none"/>),
  <path key="M50 " d="M50 3 61 39 97 50 61 61 50 97 39 61 3 50 39 39Z"/>,
  [0,1,2].map(i => <path key={i} transform={`translate(0 ${i*18})`} d="M5 30 50 8 95 30 50 52Z" stroke="currentColor" strokeWidth="4" fill="none"/>),
  <path key="M85 " d="M85 25A42 42 0 1 0 85 75L62 59A15 15 0 1 1 62 41Z"/>,
];

export function SelectedWork() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const startX = useRef(0);

  useGSAP(() => {
    if (reduced) return;
    const update = (trigger: ScrollTrigger) => setActive(Math.round(trigger.progress * (count - 1)));
    ScrollTrigger.create({
      trigger: root.current, start: 'top top', end: 'bottom bottom',
      onUpdate: update, onRefresh: update,
    });
  }, { scope: root, dependencies: [reduced], revertOnUpdate: true });

  function select(index: number) {
    const next = Math.max(0, Math.min(count - 1, index));
    const section = root.current!;
    if (reduced) return setActive(next);
    const target = window.scrollY + section.getBoundingClientRect().top
      + (section.offsetHeight - innerHeight) * next / (count - 1);
    const lenis = getLenisInstance();
    if (lenis) lenis.scrollTo(target, { duration: .85 });
    else window.scrollTo(0, target);
  }

  return (
    <section id="selected-work" ref={root} aria-labelledby="work-title" tabIndex={-1}
      onKeyDown={event => {
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
          event.preventDefault();
          select(active + (event.key === 'ArrowRight' ? 1 : -1));
        }
      }}>
      <div className="showcase">
        <WorkPortrait />
        <div className="showcase__info">
          <header><h2 id="work-title">Selected work</h2><a href={ARCHIVE.path}>All work ↗</a></header>
          <div className="showcase__stack">
            {projects.map((item, i) => (
              <div key={item.id} className="showcase__slide" inert={active !== i}>
                <p>{item.summary}</p>
                <ul aria-label="Tech stack">{item.tech.map(t => <li key={t}>{t}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
        <div className="showcase__titles" aria-live="polite">
          {projects.map((item, i) => (
            <h3 key={item.id} className="showcase__slide" inert={active !== i}>
              <a href={projectPath(item.id)}>{item.title}</a>
            </h3>
          ))}
        </div>
        <div className="showcase__controls">
          <button onClick={() => select(active-1)} disabled={!active} aria-label="Previous project">←</button>
          <span>{number(active)} / {number(count-1)}</span>
          <button onClick={() => select(active+1)} disabled={active === count-1} aria-label="Next project">→</button>
        </div>
        <div className="showcase__rail" role="group" aria-label="Choose a project"
          onPointerDown={e => { startX.current = e.clientX; }}
          onPointerUp={e => {
            const delta = e.clientX - startX.current;
            if (Math.abs(delta) > 40) select(active - Math.sign(delta));
          }}>
          <div style={{transform: `translateX(${-active * 100}%)`}}>
            {Array.from({length:count+8}, (_, slot) => {
              const i = (slot - 4 + count) % count;
              const clone = slot < 4 || slot >= count+4;
              return <button key={slot} aria-label={projects[i].title} aria-hidden={clone}
                aria-pressed={!clone && i===active} tabIndex={!clone && i===active ? 0 : -1}
                onClick={e => { if (!e.detail || Math.abs(startX.current-e.clientX)<40) select(i); }}
                data-mark={i}>
                <svg viewBox="0 0 100 100" aria-hidden="true">{marks[i]}</svg>
              </button>;
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
