import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ABOUT_DATA } from '../data/portfolio';
import portrait from '../assets/about-portrait.webp';
import interlude from '../assets/about-interlude.png';
import './AboutSection.css';

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const section = root.current;
      if (!section) return;
      gsap.from('.about-editorial__title span', {
        yPercent: 105, duration: 1.1, ease: 'power3.out',
      });
      section.querySelectorAll('[data-about-copy]').forEach(block => {
        gsap.from(block, {
          clipPath: 'inset(0 0 100% 0)', y: 18, duration: .9, ease: 'power2.out',
          scrollTrigger: { trigger: block, start: 'top 89%', once: true },
        });
      });
      const story = section.querySelector('.about-editorial__story');
      gsap.timeline({
        scrollTrigger: { trigger: story, start: 'top 96%', end: 'top 28%', scrub: .7 },
      }).from('.about-editorial__portrait', {
        xPercent: 13, y: 55,
        clipPath: 'inset(7% 3% 0 round 25% 25% 0 0)', ease: 'sine.out',
      }, 0).from('.about-editorial__portrait img', { scale: 1.08, ease: 'none' }, 0);

      const interludeTrack = section.querySelector('.about-editorial__interlude');
      const page = section.closest('main');
      if (!interludeTrack || !page) return;

      const palette = getComputedStyle(page);
      const charcoal = palette.getPropertyValue('--color-void').trim();
      const linen = palette.getPropertyValue('--color-linen').trim();
      const ink = palette.getPropertyValue('--color-paper-ink').trim();

      gsap.timeline({
        scrollTrigger: { trigger: interludeTrack, start: 'top 96%', end: 'bottom bottom', scrub: .75 },
      })
        .fromTo('.about-editorial__interlude-image', {
          clipPath: 'inset(0% 10% 0% round 9vw)', yPercent: 36,
        }, {
          clipPath: 'inset(0% 0% 0% round 0vw)', yPercent: 0,
          duration: 1.15, ease: 'sine.out',
        }, 0)
        .fromTo(page, { '--about-background': charcoal },
          { '--about-background': linen, duration: .72, ease: 'sine.inOut' }, .38)
        .set(page, { '--about-foreground': ink }, .76);
    });
    return () => media.revert();
  }, { scope: root });

  return (
    <section id="about" ref={root} className="about-editorial" aria-labelledby="about-title">
      <div className="about-editorial__dark">
      <header className="about-editorial__opening">
        <h1 id="about-title" className="about-editorial__title"><span>About</span></h1>
        <div className="about-editorial__approach">
          <h2 className="about-editorial__label">What I think</h2>
          <p data-about-copy>
            I take life one opportunity at a time. When I need to rest, I do, and then I begin again.
            I hope to stay curious enough to keep learning my whole life.
          </p>
        </div>
      </header>
      <div className="about-editorial__story">
        <figure className="about-editorial__portrait">
          <img src={portrait} alt="Portrait of Tanishq Ray" loading="lazy" />
        </figure>
      </div>
      <div className="about-editorial__bio">
        <h2 className="about-editorial__label" data-about-copy>Hi, I’m Tanishq.</h2>
        <div>
          {ABOUT_DATA.bio.map(paragraph => <p key={paragraph} data-about-copy>{paragraph}</p>)}
        </div>
      </div>
      </div>
      <div className="about-editorial__interlude">
        <figure className="about-editorial__interlude-stage">
          <img className="about-editorial__interlude-image" src={interlude}
            alt="Warm light from a floor lamp beside a plant and curtains" width={735} height={410} loading="lazy" />
        </figure>
      </div>
    </section>
  );
}
