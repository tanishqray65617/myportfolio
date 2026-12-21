import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { UrusFeatures } from './UrusFeatures';
import './UrusMarketplace.css';

gsap.registerPlugin(ScrollTrigger);

const messages = [
  {
    speaker: 'Supplier',
    text: 'Hey, I have solar panels on my roof, but all the electricity I don’t use goes to waste.',
  },
  {
    speaker: 'Consumer',
    text: 'I don’t get enough electricity to run my atta chakki.',
  },
];

export function UrusMarketplace() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference) and (min-height: 620px)', () => {
      const track = root.current;
      if (!track) return;
      const sequence = gsap.timeline({
        scrollTrigger: { trigger: track, start: 'top top', end: 'bottom bottom', scrub: .55, invalidateOnRefresh: true },
      });
      track.querySelectorAll('.urus-message').forEach(message => {
        sequence.from(message, { opacity: 0, y: 10, duration: .22 });
        sequence.from(message.querySelectorAll('.urus-message__word'), {
          opacity: 0, duration: .09, stagger: .055, ease: 'none',
        }, '<.08');
        sequence.to({}, { duration: .24 });
      });
      sequence.from('.urus-conversation__closing', { opacity: 0, y: 12, duration: .55 });
      sequence.to({}, { duration: .4 });

      const anchor = track.querySelector<HTMLElement>('.urus-conversation__word-anchor');
      const word = track.querySelector<HTMLElement>('.urus-conversation__word');
      const slot = track.querySelector<HTMLElement>('.urus-features__title-slot');
      if (!anchor || !word || !slot) return;

      const scale = () => parseFloat(getComputedStyle(slot).fontSize) / parseFloat(getComputedStyle(word).fontSize);
      sequence
        .to('.urus-conversation__messages, .urus-conversation__bridge, .urus-conversation__surround', {
          opacity: 0, duration: .35,
        }, 'handoff')
        .to(word, {
          scale,
          x: () => slot.getBoundingClientRect().left - anchor.getBoundingClientRect().left,
          y: () => slot.getBoundingClientRect().top - anchor.getBoundingClientRect().top,
          transformOrigin: 'top left', duration: .95, ease: 'sine.inOut',
        }, 'handoff');

      const slides = track.querySelectorAll('.urus-feature');
      slides.forEach((slide, index) => {
        const fade = { duration: .48, ease: 'sine.inOut' };
        sequence.fromTo(slide, { autoAlpha: 0 }, { autoAlpha: 1, ...fade });
        sequence.to({}, { duration: .8 });
        if (index < slides.length - 1) sequence.to(slide, { autoAlpha: 0, ...fade });
      });
    });
    return () => motion.revert();
  }, { scope: root });

  return (
    <section ref={root} className="urus-conversation" aria-label="Why URUS exists">
      <div className="urus-conversation__stage">
        <ol role="list" className="urus-conversation__messages">
          {messages.map(({ speaker, text }) => (
            <li className="urus-message" key={speaker}>
              <span className="urus-message__speaker">{speaker}</span>
              <p>
                <span className="sr-only">{text}</span>
                <span aria-hidden="true">
                  {text.split(' ').map((word, index) => (
                    <span key={index} className="urus-message__word">{word}{' '}</span>
                  ))}
                </span>
              </p>
            </li>
          ))}
        </ol>
        <div className="urus-conversation__closing">
          <p className="urus-conversation__bridge">If only they had a marketplace to sell and buy that surplus.</p>
          <strong>
            <span className="urus-conversation__surround">That’s what </span>
            <span className="urus-conversation__word-anchor"><span className="urus-conversation__word">URUS</span></span>
            <span className="urus-conversation__surround"> is all about.</span>
          </strong>
        </div>
        <UrusFeatures />
      </div>
    </section>
  );
}
