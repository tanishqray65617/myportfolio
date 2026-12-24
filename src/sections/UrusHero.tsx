import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import wind from '../assets/urus/wind.png';
import solarArray from '../assets/urus/solar-array.png';
import solarPanel from '../assets/urus/solar-panel.png';
import battery from '../assets/urus/battery.png';
import './UrusHero.css';

gsap.registerPlugin(ScrollTrigger);

const cutouts = [
  { name: 'wind', src: wind, x: 40, y: 6, rotation: -9 },
  { name: 'array', src: solarArray, x: -75, y: 35, rotation: 11 },
  { name: 'panel', src: solarPanel, x: 64, y: -50, rotation: -14 },
  { name: 'battery', src: battery, x: -68, y: -37, rotation: 9 },
];

export function UrusHero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const sequence = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: .65 },
      });
      cutouts.forEach(({ name, x, y, rotation }) => {
        sequence.from('.urus-cutout--' + name, {
          xPercent: x, yPercent: y, rotation, scale: 1.13, duration: 1.25, ease: 'sine.inOut',
        }, .12);
      });
      sequence.to('.urus-hero__letter', {
        '--urus-reveal': 1, duration: .01, stagger: .24,
      }, 1.38);
      sequence.to('.urus-hero__details', {
        '--urus-reveal': 1, duration: .35, ease: 'sine.out',
      }, 2.25);
      sequence.to({}, { duration: .45 });
    });
    return () => media.revert();
  }, { scope: root });

  return (
    <section ref={root} className="urus-hero-track" aria-labelledby="urus-title">
      <div className="urus-hero">
        <div className="urus-art" aria-hidden="true">
          {cutouts.map(({ name, src }) => <img key={name} className={'urus-cutout urus-cutout--' + name} src={src} alt="" />)}
        </div>
        <div className="urus-hero__copy">
          <h1 id="urus-title" aria-label="URUS">
            {['U', 'R', 'U', 'S'].map((letter, index) => <span key={index} className="urus-hero__letter" aria-hidden="true">{letter}</span>)}
          </h1>
          <div className="urus-hero__details">
            <p className="urus-hero__subtitle">A peer-to-peer marketplace for renewable energy.</p>
            <p className="page-meta">TechNext Hackathon · Track 2 Winner</p>
          </div>
        </div>
      </div>
    </section>
  );
}
