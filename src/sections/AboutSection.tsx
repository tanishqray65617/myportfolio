import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { EASE_EDITORIAL } from '../animations/easings';
import { ABOUT_DATA } from '../data/portfolio';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;
      const items = sectionRef.current.querySelectorAll<HTMLElement>('[data-about-reveal]');
      gsap.fromTo(
        items,
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.08,
          ease: EASE_EDITORIAL,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-label="About me"
      className="border-t border-white/12 bg-[#0C0C0C] px-[var(--gutter)] py-[clamp(5rem,12vh,9rem)] text-[#E8E8E8]"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-3">
          <span
            data-about-reveal
            className="block font-[var(--font-mono)] text-[var(--text-micro)] uppercase tracking-[0.2em] text-[#E8E8E8]/50"
          >
            01 / About
          </span>
        </div>

        <div className="lg:col-span-9">
          <h2
            data-about-reveal
            className="m-0 max-w-4xl font-[var(--font-grotesk)] font-normal leading-[1.12] tracking-[-0.03em] text-[#E8E8E8]"
            style={{ fontSize: 'clamp(1.75rem, 3.6vw, 3.25rem)' }}
          >
            {ABOUT_DATA.headline}
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {ABOUT_DATA.bio.map((paragraph, index) => (
              <p
                key={`bio-${index}`}
                data-about-reveal
                className="m-0 font-[var(--font-grotesk)] text-[var(--text-body)] leading-[1.65] text-[#E8E8E8]/75"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div
            data-about-reveal
            className="mt-12 grid grid-cols-1 gap-6 border-t border-white/12 pt-8 sm:grid-cols-2"
          >
            {ABOUT_DATA.education.map((edu) => (
              <div key={edu.institution} className="flex flex-col gap-1">
                <span className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.16em] text-[#E8E8E8]/45">
                  {edu.period} · {edu.metric}
                </span>
                <span className="font-[var(--font-grotesk)] text-base font-medium text-[#E8E8E8]">
                  {edu.institution}
                </span>
                <span className="font-[var(--font-grotesk)] text-sm text-[#E8E8E8]/65">
                  {edu.degree}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
