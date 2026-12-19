import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../hooks/useReducedMotion';
import cover from '../assets/marrow/cover.png';
import contrast from '../assets/marrow/ankle-comparison.png';
import focus from '../assets/marrow/gradcam-comparison.png';

gsap.registerPlugin(ScrollTrigger);

const chapters = [
  ['Marrow', 'Can one X-ray tell us where we are looking and what might be wrong?'],
  ['A closer look', 'CLAHE adjusts local contrast. Compare the bone edges in the same ankle before and after enhancement.'],
  ['Where the model looks', 'Grad-CAM shows how attention shifts across layers. The colors indicate model activity, not confirmed fracture boundaries.'],
];

export function MarrowStory({ subtitle }: { subtitle: string }) {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useGSAP(() => {
    if (reduced || !root.current) return;
    const panels = root.current.querySelectorAll('figure');
    const [intro, ankle, elbow] = panels;
    const timeline = gsap.timeline({
      defaults: { ease: 'sine.inOut' },
      scrollTrigger: {
        trigger: root.current, start: 'top top', end: 'bottom bottom',
        scrub: .65,
      },
    });

    // Keep the same physical frame from the corner detail through the close-up.
    timeline
      .from('.marrow-cover', { scale: 1.075, transformOrigin: '65% 50%', duration: 1.55 }, 0)
      .fromTo(ankle, {
        xPercent: 66, yPercent: 22, rotation: 7, scale: .23, autoAlpha: 0,
      }, {
        xPercent: 36, yPercent: 18, rotation: 3, scale: .32, autoAlpha: 1,
        duration: .72, ease: 'power2.out',
      }, 1)
      .to(ankle, { xPercent: 0, yPercent: 0, rotation: 0, scale: 1, duration: 1.35 }, 1.95)
      .to(intro, { rotationX: 28, yPercent: -65, scale: .83, autoAlpha: 0, duration: 1.28 }, 2.08)
      .fromTo(elbow, {
        xPercent: -66, yPercent: 27, rotation: -7, scale: .25, autoAlpha: 0,
      }, {
        xPercent: -36, yPercent: 18, rotation: -3, scale: .32, autoAlpha: 1,
        duration: .75, ease: 'power2.out',
      }, 4.35)
      .to(elbow, { xPercent: 0, yPercent: 0, rotation: 0, scale: 1, duration: 1.4 }, 5.28)
      .to(ankle, { rotationX: 24, yPercent: -70, scale: .86, autoAlpha: 0, duration: 1.32 }, 5.36)
      .fromTo('.marrow-focus', { filter: 'grayscale(100%)' }, { filter: 'grayscale(0%)', duration: 1.38 }, 6.65)
      .to(elbow, { scale: .955, yPercent: -3, duration: .8 }, 8.3);

    panels.forEach((panel, index) => {
      const start = [.08, 3.08, 6.45][index];
      const caption = panel.querySelector('figcaption');
      if (index) {
        timeline.from(panel.querySelector('h2'), { autoAlpha: 0, yPercent: 32, duration: .48 }, start - .28);
      }
      timeline.from(caption, { autoAlpha: 0, y: 14, duration: .26 }, start)
        .from(panel.querySelectorAll('figcaption span'), {
          opacity: 0, duration: .025, stagger: { amount: [.83, 1.12, 1.46][index] }, ease: 'none',
        }, start);
      if (index < 2) {
        timeline.to(caption, { autoAlpha: 0, y: -8, duration: .34 }, [1.04, 5.1][index]);
      }
    });
  }, { scope: root, dependencies: [reduced], revertOnUpdate: true });

  return (
    <div ref={root} className="marrow-story">
      <div className="marrow-stage">
        {chapters.map(([title, caption], index) => (
          <figure key={title} className={index === 1 ? "marrow-contrast" : undefined}>
            <div className="marrow-art">
              {index === 0 && <img className="marrow-cover" src={cover} alt="Marrow anatomical illustration of the rib cage and spine" />}
              {index === 1 && <img src={contrast} alt="Ankle radiograph before CLAHE on the left and after CLAHE on the right" />}
              {index === 2 && <img className="marrow-focus" src={focus} alt="Grad-CAM comparison showing the anatomical region of interest on the left and later-layer attention on the right" />}
            </div>
            {index === 0 && (
              <div className="marrow-cover-copy">
                <h1>{title}</h1>
                <p>{subtitle}</p>
              </div>
            )}
            {index > 0 && <h2>{title}</h2>}
            <figcaption><span aria-hidden="true">0{index + 1} / </span>
              <b className="sr-only">{caption}</b>
              {Array.from(caption, (letter, i) => <span key={i} aria-hidden="true">{letter}</span>)}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
