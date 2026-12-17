import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef, type MouseEvent } from 'react';
import { getLenisInstance, SCROLL_TRAVEL } from '../../animations/scroll';
import { ARCHIVE } from '../../data/siteRoutes';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { SignalForm } from './SignalForm';
import { TanishqRayWordmark } from './TanishqRayWordmark';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

export function Hero({ replayKey }: { replayKey: number }) {
  const stageRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(() => {
    const stage = stageRef.current;
    const depth = stage?.querySelector('[data-hero-depth]');
    const image = stage?.querySelector('[data-hero-image]');
    const name = stage?.querySelector('[data-hero-name]');
    if (!stage || !depth || !image || !name || reducedMotion) return;

    const scroll = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: stage,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.75,
      },
    });
    scroll.to(depth, { yPercent: 20, scale: 1.15 }, 0);
    const wordmark = name.parentElement;
    if (wordmark) scroll.to(wordmark, { yPercent: -21 }, 0);

    const aperture = document.querySelector<SVGPathElement>('.opening [data-opening-aperture]');
    if (!aperture) return;

    const arrival = gsap.timeline({ paused: true, defaults: { immediateRender: false, ease: 'sine.out' } })
      .fromTo(image, { scale: 1.18, opacity: 0.64 }, { scale: 1, opacity: 1, duration: 1.95 }, 0)
      .fromTo(name, { y: 24, opacity: 0.65 }, { y: 0, opacity: 1, duration: 1.55 }, 0.16);

    const handoff = () => {
      // The existing aperture controls the cue, including debug replays.
      if (!(Number(aperture.style.opacity) > 0.025)) return;
      arrival.play();
      observer.disconnect();
    };
    const observer = new MutationObserver(handoff);
    observer.observe(aperture, { attributes: true, attributeFilter: ['style'] });
    handoff();

    return () => observer.disconnect();
  }, { scope: stageRef, dependencies: [reducedMotion, replayKey], revertOnUpdate: true });

  function scrollToWork(event: MouseEvent<HTMLAnchorElement>) {
    if (event.detail === 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const lenis = getLenisInstance();
    const target = document.getElementById('selected-work');
    if (!lenis || !target || reducedMotion) return;

    event.preventDefault();
    if (window.location.hash !== event.currentTarget.hash) {
      window.history.pushState(null, '', event.currentTarget.hash);
    }
    target.focus({ preventScroll: true });
    lenis.scrollTo(target, SCROLL_TRAVEL);
  }

  return (
    <section className="intro" ref={stageRef} aria-label="Introduction">
      <div className="intro__stage">
        <div className="intro__art" data-hero-depth>
          <div data-hero-image><SignalForm /></div>
        </div>
        <div className="intro__title">
          <TanishqRayWordmark />
        </div>
      </div>
      <div className="intro__footer">
        <a className="intro__link" href="#selected-work" onClick={scrollToWork}>
          Selected work <span aria-hidden="true">↓</span>
        </a>
        <p>I build software where applied AI, automation, and the web meet.</p>
        <a className="intro__link intro__archive" href={ARCHIVE.path}>
          Work archive <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}
