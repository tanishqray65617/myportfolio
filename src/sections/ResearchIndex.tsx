import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef, useState } from 'react';
import { RESEARCH_DATA } from '../data/portfolio';
import { articlePath, WRITING } from '../data/siteRoutes';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { ClearSpeakPromo } from './ClearSpeakCaseStudy';
import './ResearchIndex.css';

gsap.registerPlugin(ScrollTrigger);

const entries = [
  { name: 'Marrow', id: 'marrow-research' },
  { name: 'ClearSpeak', id: 'clearspeak' },
] as const;

function ResearchVisual({ id }: { id: typeof entries[number]['id'] }) {
  if (id === 'clearspeak') return <ClearSpeakPromo preview />;

  return (
    <svg viewBox="0 0 640 360" role="img" aria-label="Illustrated forearm radiograph with a marked region">
        <defs>
          <pattern id="marrow-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M32 0H0V32" fill="none" stroke="#c6d8d0" opacity=".12" />
          </pattern>
        </defs>
        <rect width="640" height="360" fill="#1b2524" />
        <rect width="640" height="360" fill="url(#marrow-grid)" />
        <g transform="rotate(-16 315 180)" fill="#adc4b9" fillOpacity=".55" stroke="#e3ebe1" strokeWidth="2">
          <path d="M259 30Q224 40 237 78Q254 146 241 231L229 292Q223 321 252 331Q287 338 286 304L277 236Q273 147 289 78Q301 36 259 30Z" />
          <path d="M329 36Q310 40 316 70Q331 152 315 248L303 301Q299 328 325 325Q344 322 343 296Q341 230 353 166L369 69Q376 37 329 36Z" />
          <path d="m244 212 17-10 17 4" fill="none" stroke="#273634" strokeWidth="4" />
        </g>
        <g data-research-label fill="none" stroke="#d9f7e5">
          <circle cx="266" cy="224" r="26" strokeDasharray="4 5" />
          <path d="M289 213 365 175h31" />
          <text x="405" y="180" fill="#d9f7e5" stroke="none">Region of interest</text>
        </g>
        <line data-research-scan x1="0" x2="640" y1="0" y2="0" stroke="#ddffea" strokeWidth="2" opacity="0" />
    </svg>
  );
}

export function ResearchIndex() {
  const [active, setActive] = useState(0);
  const hasSelected = useRef(false);
  const scope = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const entry = entries[active];
  const item = RESEARCH_DATA.find(note => note.id === entry.id)!;

  useGSAP(() => {
    if (reducedMotion) return;
    const visual = scope.current!.querySelector('.research-index__visual');
    const preview = scope.current!.querySelector('#research-preview');
    const title = scope.current!.querySelector('button[aria-pressed="true"] span');
    if (hasSelected.current) {
      gsap.fromTo(preview, { filter: 'blur(14px)', opacity: 0.48, y: 5 }, {
        filter: 'blur(0px)', opacity: 1, y: 0,
        duration: 0.52, ease: 'power2.out', clearProps: 'filter,opacity,transform',
      });
      gsap.fromTo(title, { scale: 0.96 }, {
        keyframes: [
          { scaleX: 1.08, scaleY: 1.16, duration: 0.19, ease: 'power2.out' },
          { scaleX: 1, scaleY: 1, duration: 0.32, ease: 'power2.inOut' },
        ],
        clearProps: 'transform',
      });
    }
    const motion = gsap.timeline({
      scrollTrigger: { trigger: visual, start: 'top 88%', once: true },
    });
    motion.from(visual, { clipPath: 'inset(0 0 9% 0)', opacity: 0.4, duration: 0.36, ease: 'power2.out' });

    if (active === 0) {
      motion.fromTo('[data-research-scan]', { y: 0, opacity: 1 }, {
        y: 360, duration: 1.05, ease: 'sine.inOut',
      }, 0.2).to('[data-research-scan]', { opacity: 0, duration: 0.18 });
    }
    if (active === 0) motion.from('[data-research-label]', { opacity: 0, duration: 0.35 }, 0.85);
  }, { scope, dependencies: [active, reducedMotion], revertOnUpdate: true });

  return (
    <section id="research" aria-labelledby="research-heading" className="research-index" ref={scope}>
      <header className="research-index__header">
        <h2 id="research-heading">Research notes</h2>
        <a className="page-link" href={WRITING.path}>All writing ↗</a>
      </header>
      <div className="research-index__layout">
        <ul className="research-index__entries" aria-label="Research entries">
          {entries.map((note, index) => (
            <li key={note.id}>
              <button type="button" aria-pressed={index === active} aria-controls="research-preview"
                onClick={() => {
                  if (index === active) return;
                  hasSelected.current = true;
                  setActive(index);
                }}>
                <span>{note.name}</span>
              </button>
              <a href={articlePath(note.id)} aria-label={`Read ${note.name}`}>↗</a>
            </li>
          ))}
        </ul>
        <article id="research-preview" aria-label={entry.name}>
          <div className="research-index__visual" key={item.id}><ResearchVisual id={entry.id} /></div>
          <div className="research-index__captions">
            {entries.map((note, index) => {
              const details = RESEARCH_DATA.find(research => research.id === note.id)!;
              return (
                <div className="research-index__caption" key={note.id}
                  data-current={index === active} inert={index !== active}>
                  <div>
                    <div className="research-index__domain">{details.domain}</div>
                    <p>{details.summary}</p>
                  </div>
                  <a className="page-link" href={articlePath(note.id)}>Read note ↗</a>
                </div>
              );
            })}
          </div>
        </article>
      </div>
    </section>
  );
}
