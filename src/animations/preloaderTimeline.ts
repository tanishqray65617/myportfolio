import gsap from 'gsap';

interface PreloaderGeometry {
  width: number;
  height: number;
  focus: { x: number; y: number; inscribedRadius: number };
}

export function createPreloaderTimeline(root: SVGSVGElement, { width, height, focus }: PreloaderGeometry) {
  const letters = root.querySelectorAll('[data-opening-letter]');
  const glyphs = root.querySelectorAll('[data-opening-glyph]');
  const receding = root.querySelectorAll('[data-opening-recede]');
  const camera = root.querySelectorAll('[data-opening-camera]');
  const apertureEdges = root.querySelectorAll('[data-opening-aperture], [data-opening-rim]');

  const viewportFit = () => Math.min(root.clientWidth / width, root.clientHeight / height);
  let finalScale = 2;

  gsap.set(root, { visibility: 'visible' });
  gsap.set(camera, { svgOrigin: `${focus.x} ${focus.y}`, y: root.clientHeight * 0.038 / viewportFit(), scale: 1 });
  gsap.set(letters, { clipPath: 'inset(100% -2px -2px -2px)' });
  gsap.set(glyphs, { y: 28 });

  gsap.timeline()
    .to(letters, { clipPath: 'inset(-2px -2px -2px -2px)', duration: 0.72, stagger: 0.065, ease: 'power2.inOut' }, 0.08)
    .to(glyphs, { y: 0, duration: 0.72, stagger: 0.065, ease: 'power2.out' }, 0.08)
    .addLabel('drift', 1.62)
    .to(camera, { x: -focus.x, y: -focus.y, duration: 1.03, ease: 'sine.inOut' }, 'drift')
    .to(receding, {
      x: (_, element) => (focus.x - Number(element.getAttribute('data-opening-recede'))) * 0.17,
      opacity: 0,
      duration: 0.58,
      stagger: 0.049,
      ease: 'sine.inOut',
    }, 'drift+=0.12')
    .addLabel('enter', 'drift+=0.74')
    .to(apertureEdges, { opacity: 1, duration: 0.6, ease: 'sine.inOut' }, 'enter')
    .to(camera, {
      scale: () => {
        const halfDiagonal = Math.hypot(root.clientWidth, root.clientHeight) / 2;
        finalScale = 1.06 * halfDiagonal / (focus.inscribedRadius * viewportFit());
        return finalScale;
      },
      duration: 1.43,
      ease: (time) => {
        const travel = (1 - Math.cos(time * Math.PI)) / 2;
        return (finalScale ** travel - 1) / (finalScale - 1);
      },
    }, 'enter')
    .set(root, { visibility: 'hidden' });
}
