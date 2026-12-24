import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useCallback, useEffect, useRef, useState } from 'react';
import { createFooterAnimations } from '../../animations/footerTimeline';
import { getLenisInstance, SCROLL_TRAVEL } from '../../animations/scroll';
import { ABOUT, ARCHIVE, COMMUNITY, CONTACT } from '../../data/siteRoutes';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { DEFAULT_FOOTER_CONFIG, type FooterConfig } from './footer.config';

import './Footer.css';

export interface FooterProps {
  config?: FooterConfig;
}

const REFERENCE_FONT_SIZE = 100;
const FOOTER_NAV = [ABOUT, ARCHIVE, COMMUNITY, CONTACT];

/**
 * Full-screen monochromatic brutalist footer.
 * Features asymmetrical contact/social composition, an edge-to-edge TANISHQ wordmark
 * with GSAP ScrollTrigger staggered baseline reveal, and Lenis back-to-top control.
 */
export function Footer({ config = DEFAULT_FOOTER_CONFIG }: FooterProps) {
  const transitionRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);
  const wordmarkTrackRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLSpanElement>(null);
  const reducedMotion = useReducedMotion();
  const [wordmarkFontSize, setWordmarkFontSize] = useState<number>(120);

  const letters = config.wordmark.split('');

  // Dynamically calculate exact font size so TANISHQ occupies ~97.5% of viewport width
  useEffect(() => {
    let rafId = 0;

    const computeSize = () => {
      const track = wordmarkTrackRef.current;
      const measure = measureRef.current;
      if (!track || !measure) return;

      const availableWidth = track.clientWidth;
      const naturalWidth = measure.getBoundingClientRect().width;
      if (availableWidth <= 0 || naturalWidth <= 0) return;

      const nextSize = (availableWidth / naturalWidth) * REFERENCE_FONT_SIZE * 0.995;
      setWordmarkFontSize(nextSize);

      rafId = window.requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    };

    computeSize();

    if (typeof document !== 'undefined' && 'fonts' in document) {
      document.fonts.ready.then(computeSize).catch(() => {});
    }

    const observer = new ResizeObserver(computeSize);
    if (wordmarkTrackRef.current) {
      observer.observe(wordmarkTrackRef.current);
    }

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(rafId);
    };
  }, [config.wordmark]);

  useGSAP(
    () => {
      if (!footerRef.current) return;
      if (!reducedMotion) {
        gsap.to('[data-footer-cta-content]', {
          scale: 0.78,
          ease: 'sine.inOut',
          scrollTrigger: {
            trigger: transitionRef.current,
            start: 'top top',
            end: () => '+=' + Math.round(window.innerHeight * 0.84),
            scrub: 0.8,
          },
        });

        gsap.fromTo(footerRef.current, { y: '2svh' }, {
          y: 0,
          ease: 'sine.inOut',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: 0.85,
          },
        });
      }
      return createFooterAnimations({
        root: footerRef.current,
        reducedMotion,
      });
    },
    { scope: transitionRef, dependencies: [reducedMotion], revertOnUpdate: true }
  );

  const handleBackToTop = useCallback(() => {
    const lenis = getLenisInstance();
    if (lenis && !reducedMotion) {
      lenis.scrollTo(0, SCROLL_TRAVEL);
      return;
    }
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  }, [reducedMotion]);

  return (
    <footer ref={transitionRef} className="footer-transition" aria-label="Site footer">
      <div className="footer-transition__cta">
        <div data-footer-cta-content className="flex flex-col items-start" >
          <h2
            className="m-0 font-[var(--font-grotesk)] font-normal leading-[1.06] tracking-[-0.035em] text-[var(--color-ink)]"
            style={{ fontSize: 'clamp(2.15rem, 4.5vw, 4.15rem)' }}
          >
            {config.headingLines.map((line, index) => (
              <span key={`heading-${index}`} className="block overflow-hidden">
                <span className="block will-change-transform">
                  {line}
                </span>
              </span>
            ))}
          </h2>

          <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8">
            {config.actions.map((action) => (
              <a
                key={action.label}
                href={action.href}
                target={action.external ? '_blank' : undefined}
                rel={action.external ? 'noopener noreferrer' : undefined}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-hairline-strong)] px-4 py-2 font-[var(--font-grotesk)] text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--color-ink)] transition-colors duration-200 hover:border-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-[var(--color-void)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-ink)]"
              >
                <span>{action.label}</span>
                <span aria-hidden="true" className="text-[12px] leading-none">
                  ↗
                </span>
              </a>
            ))}
          </div>
        </div>

      </div>
    <div
      ref={footerRef}
      className="footer-transition__panel relative flex flex-col justify-between overflow-x-clip text-[var(--color-ink)] select-none"
    >
      {/* Upper asymmetrical contact & social region */}
      <div className="mx-auto flex w-full flex-col justify-between gap-12 px-[var(--gutter)] pt-[clamp(3.25rem,8vh,6.5rem)] md:flex-row md:items-end">
        <nav aria-label="Footer navigation">
          <ul className="m-0 flex list-none flex-col gap-1 p-0">
            {FOOTER_NAV.map((item) => (
              <li key={item.path}>
                <a href={item.path} className="inline-block text-sm text-[var(--color-ink-secondary)] hover:underline">{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right: Vertically stacked social links */}
        <nav
          aria-label="Social links"
          className="flex flex-col items-start md:items-start md:pr-[clamp(1.5rem,7vw,7rem)]"
        >
          <ul className="m-0 flex list-none flex-col gap-1 p-0">
            {config.socials.map((social) => (
              <li key={social.label}>
                <a
                  data-footer-social
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block font-[var(--font-grotesk)] text-[14px] leading-[1.55] tracking-[-0.01em] text-[var(--color-ink-secondary)] transition-colors duration-200 hover:text-[var(--color-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-ink)]"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Generous negative space + bottom wordmark & metadata */}
      <div className="mt-[clamp(3rem,9vh,8rem)] flex w-full flex-col">
        {/* Edge-to-edge TANISHQ wordmark (97.5% viewport width via 1.25vw margins) */}
        <div
          data-footer-wordmark-stage
          className="relative w-full px-[1.25vw]"
        >
          {/* Off-screen reference span at fixed 100px for distortion-free width fitting */}
          <span
            ref={measureRef}
            aria-hidden="true"
            className="pointer-events-none invisible absolute left-0 top-0 whitespace-nowrap font-[var(--font-wordmark)] font-black uppercase leading-none tracking-[-0.045em]"
            style={{ fontSize: `${REFERENCE_FONT_SIZE}px` }}
          >
            {config.wordmark}
          </span>

          {/* Fixed horizontal clipping boundary */}
          <div
            ref={wordmarkTrackRef}
            className="w-full overflow-hidden pb-[0.06em]"
          >
            <div
              aria-label={config.wordmark}
              role="heading"
              aria-level={2}
              className="flex w-full items-baseline justify-center whitespace-nowrap font-[var(--font-wordmark)] font-black uppercase leading-[0.82] tracking-[-0.045em] text-[var(--color-ink)]"
              style={{ fontSize: `${wordmarkFontSize}px` }}
            >
              {letters.map((char, index) => (
                <span
                  key={`${char}-${index}`}
                  data-footer-letter
                  className="inline-block will-change-transform"
                >
                  {char}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Thin metadata row immediately underneath the giant wordmark */}
        <div
          data-footer-meta
          className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-[1.25vw] pb-[clamp(0.9rem,2vh,1.5rem)] pt-3 font-[var(--font-grotesk)] text-[10px] tracking-[0.01em] text-[var(--color-ink-secondary)] sm:text-[11px]"
        >
          <span>{config.copyright}</span>
          <span className="text-[var(--color-ink-secondary)]">{config.credit}</span>
          <button
            type="button"
            onClick={handleBackToTop}
            className="cursor-pointer border-0 bg-transparent p-0 font-inherit text-[var(--color-ink-secondary)] transition-colors duration-200 hover:text-[var(--color-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-ink)]"
          >
            {config.backToTopLabel} ↑
          </button>
        </div>
      </div>
    </div>
    </footer>
  );
}
