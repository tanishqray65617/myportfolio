import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useId, useRef } from 'react';
import { HANDWRITING, HANDWRITING_VIEWBOX } from '../assets/experienceHandwriting';
import { EXPERIENCE_DATA } from '../data/portfolio';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './ExperienceSection.css';

gsap.registerPlugin(ScrollTrigger);

const DESKTOP = '(min-width: 56rem)';

export function ExperienceSection() {
  const section = useRef<HTMLElement>(null);
  const note = useRef<SVGSVGElement>(null);
  const maskId = useId();
  const reducedMotion = useReducedMotion();

  useGSAP(() => {
    const root = section.current;
    const artwork = note.current;
    if (!root || !artwork || reducedMotion) return;

    const pen = artwork.querySelectorAll<SVGPathElement>('[data-pen-stroke]');
    const ink = artwork.querySelector('[data-note-ink]');
    const finish = artwork.querySelector('[data-note-finish]');
    if (!ink || !finish || !pen.length) return;

    const media = gsap.matchMedia();
    media.add({ desktop: DESKTOP, narrow: `not all and ${DESKTOP}` }, ({ conditions }) => {
      const desktop = conditions?.desktop === true;
      gsap.set(ink, { attr: { mask: `url(#${maskId})` } });
      gsap.set(pen, { attr: { 'stroke-dashoffset': 1 } });

      const write = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: desktop ? root : artwork,
          start: desktop ? 'top 18%' : 'top 88%',
          end: desktop ? 'top -62%' : 'top 29%',
          scrub: 0.55,
        },
      });

      pen.forEach((stroke) => {
        write.to(stroke, {
          attr: { 'stroke-dashoffset': 0 },
          duration: Math.max(0.14, stroke.getTotalLength() / 190),
        }, '+=0.035');
      });
      write.to(finish, { opacity: 1, duration: 0.22 });
    });

    return () => media.revert();
  }, { scope: section, dependencies: [maskId, reducedMotion], revertOnUpdate: true });

  return (
    <section id="experience" className="experience" ref={section} aria-labelledby="experience-title">
      <header className="experience__intro">
        <h2 id="experience-title">Experience</h2>
        <svg
          ref={note}
          className="experience__note"
          viewBox={HANDWRITING_VIEWBOX}
          role="img"
          aria-label="And yes, I love exploring new projects."
        >
          <defs>
            <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="922" height="423">
              <g fill="none" stroke="white" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round">
                {HANDWRITING.map(({ pen }) => <path key={pen} d={pen} pathLength="1" strokeDasharray="1" data-pen-stroke />)}
              </g>
              <rect width="100%" height="100%" fill="white" opacity="0" data-note-finish />
            </mask>
          </defs>
          <g fill="currentColor" fillRule="evenodd" data-note-ink>
            {HANDWRITING.map(({ ink }) => <path key={ink} d={ink} />)}
          </g>
        </svg>
      </header>

      <ol className="experience__roles">
        {EXPERIENCE_DATA.map((item) => (
          <li key={item.id} className="experience__role">
            <article>
              <div className="experience__meta">
                <span>{item.dates}</span>
                <span>{item.type}</span>
              </div>
              <h3>{item.role}</h3>
              <p className="experience__organization">{item.organization} <span aria-hidden="true">/</span> {item.location}</p>
              <p className="experience__summary">{item.summary}</p>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
