import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useId, useRef } from 'react';
import { ABOUT } from '../data/siteRoutes';
import { useReducedMotion } from '../hooks/useReducedMotion';
import handwriting from '../assets/home-handwriting.svg';
import './HomeStatement.css';

gsap.registerPlugin(ScrollTrigger);

const STATEMENT_LINES = [
  'Design is my passion.',
  'Helping people is what drives me.',
  'Building AI-driven systems,',
  'moving products forward,',
  'from first sketch to shipped interfaces.',
] as const;

const NOTE_STROKES = [
  'M0 21 Q31 -10 65 12 M65 0 L67 13 L52 18',
  'M47 53 Q36 83 59 61 L62 51 Q51 82 74 61 L74 52 Q65 80 86 66 L87 54',
  'M89 39 Q110 31 99 26 Q92 23 90 28',
  'M90 69 L98 44 M88 58 L105 55 L108 43 L105 66 Q126 42 125 60 Q124 69 140 67',
  'M191 67 L200 43 L194 74 Q211 46 209 68 Q210 78 217 74',
  'M225 62 Q246 52 231 51 Q219 59 228 72 Q242 78 249 48 L246 68 Q251 80 256 71',
  'M255 64 L256 89 Q257 49 272 53 Q285 65 261 69',
  'M326 60 Q315 56 319 69 Q325 81 338 51 L326 82 Q320 109 332 98 Q343 83 329 75',
  'M395 82 Q403 34 417 55 L421 84 M398 66 L423 66',
  'M435 62 L450 59 L445 80 M434 80 L452 80',
  'M506 67 l0 2 M503 81 l0 3 M536 61 Q542 68 533 79',
];

export function HomeStatement() {
  const sectionRef = useRef<HTMLElement>(null);
  const maskId = useId();
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (!sectionRef.current) return;
      const section = sectionRef.current;
      const words = [...section.querySelectorAll<HTMLElement>('.home-statement__word')];
      const copy = section.querySelector('.home-statement__copy');

      const strokes = sectionRef.current.querySelectorAll('[data-note-stroke]');
      if (reducedMotion) return;

      const styles = getComputedStyle(sectionRef.current);
      const ink = styles.getPropertyValue('--color-paper-ink').trim();
      const muted = styles.getPropertyValue('--color-ink-muted').trim();
      const systemsIndex = words.findIndex(word => word.textContent === 'systems,');
      const wordDelay = 0.085;
      const wordDuration = 0.34;

      gsap.set(words, { color: muted });
      gsap.set(strokes, { strokeDashoffset: 1 });

      const reveal = gsap.timeline();
      reveal.to(words, {
        color: ink,
        stagger: wordDelay,
        duration: wordDuration,
        ease: 'sine.inOut',
      });
      reveal.to(strokes, {
        strokeDashoffset: 0,
        stagger: 0.055,
        duration: 0.22,
        ease: 'none',
      }, systemsIndex * wordDelay + wordDuration * 0.75);

      // Leave normal scrolling available when zoom or a short screen makes the copy taller than the viewport.
      const fitsViewport = () => section.offsetHeight <= window.innerHeight + 1;
      let trigger: ScrollTrigger | undefined;
      let pinned: boolean | undefined;
      const syncPin = () => {
        const shouldPin = fitsViewport();
        if (pinned === shouldPin) return;
        trigger?.kill(true, true);
        pinned = shouldPin;
        trigger = ScrollTrigger.create({
          animation: reveal,
          trigger: shouldPin ? section : copy,
          start: shouldPin ? 'top top' : 'top 78%',
          end: shouldPin ? () => '+=' + Math.round(window.innerHeight * 1.45) : 'bottom 45%',
          pin: shouldPin,
          scrub: 0.65,
          invalidateOnRefresh: true,
        });
        ScrollTrigger.refresh();
      };

      syncPin();
      const observer = new ResizeObserver(syncPin);
      observer.observe(section);
      window.addEventListener('resize', syncPin);
      return () => {
        observer.disconnect();
        window.removeEventListener('resize', syncPin);
        trigger?.kill(true, true);
      };
    },
    { scope: sectionRef, dependencies: [reducedMotion], revertOnUpdate: true }
  );

  return (
    <section
      ref={sectionRef}
      className="home-statement"
      aria-label="About Tanishq"
    >
      <div className="home-statement__inner">
        <p className="home-statement__copy">
          {STATEMENT_LINES.map((line, lineIndex) => (
            <span key={line} className="home-statement__line">
              {line.split(' ').map((word, wordIndex, arr) => (
                <span key={`${lineIndex}-${wordIndex}`} className={word === 'systems,' ? 'home-statement__annotated' : undefined}>
                  <span className="home-statement__word">
                    {word}
                  </span>
                  {word === 'systems,' && (
                    <span className="home-statement__note" data-statement-note>
                      <svg viewBox="0 0 539 102" role="img" aria-label="with help of AI :)">
                        <defs>
                          <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="539" height="102">
                            {NOTE_STROKES.map(stroke => (
                              <path key={stroke} data-note-stroke d={stroke} pathLength={1}
                                fill="none" stroke="white" strokeWidth={16}
                                strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 1" />
                            ))}
                          </mask>
                        </defs>
                        <image href={handwriting} width="539" height="102"
                          mask={reducedMotion ? undefined : `url(#${maskId})`} />
                      </svg>
                    </span>
                  )}
                  {wordIndex < arr.length - 1 ? ' ' : ''}
                </span>
              ))}

            </span>
          ))}
        </p>

        <a className="page-link home-statement__link" href={ABOUT.path}>
          About me <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}
