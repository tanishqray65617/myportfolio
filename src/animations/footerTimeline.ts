import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EASE_EDITORIAL } from './easings';

gsap.registerPlugin(ScrollTrigger);

export interface FooterTimelineOptions {
  root: HTMLElement;
  reducedMotion: boolean;
}

interface LetterMotionSpec {
  yPercent: number;
  at: number;
  duration: number;
  ease: string;
}

/**
 * Uneven, individually timed vertical rising choreography for T-A-N-I-S-H-Q.
 * Produces an organic staggered ascent from behind a fixed horizontal clip boundary
 * before settling onto a unified baseline.
 */
const LETTER_MOTION_SPECS: LetterMotionSpec[] = [
  { yPercent: 118, at: 0.0, duration: 0.72, ease: 'power3.out' }, // T
  { yPercent: 136, at: 0.14, duration: 0.76, ease: 'power2.out' }, // A
  { yPercent: 112, at: 0.05, duration: 0.7, ease: 'power3.out' }, // N
  { yPercent: 146, at: 0.22, duration: 0.74, ease: 'power2.out' }, // I
  { yPercent: 122, at: 0.09, duration: 0.76, ease: 'power3.out' }, // S
  { yPercent: 130, at: 0.18, duration: 0.72, ease: 'power2.out' }, // H
  { yPercent: 115, at: 0.03, duration: 0.78, ease: 'power3.out' }, // Q
];

/**
 * Initializes ScrollTrigger-driven animations for the footer.
 * Returns a cleanup function that kills all created timelines and triggers.
 */
export function createFooterAnimations({
  root,
  reducedMotion,
}: FooterTimelineOptions): () => void {
  const headingLines = root.querySelectorAll<HTMLElement>('[data-footer-heading-line]');
  const actionItems = root.querySelectorAll<HTMLElement>('[data-footer-action]');
  const socialItems = root.querySelectorAll<HTMLElement>('[data-footer-social]');
  const wordmarkStage = root.querySelector<HTMLElement>('[data-footer-wordmark-stage]');
  const letters = root.querySelectorAll<HTMLElement>('[data-footer-letter]');
  const metaRow = root.querySelector<HTMLElement>('[data-footer-meta]');

  if (reducedMotion) {
    gsap.set([headingLines, actionItems, socialItems, letters, metaRow], {
      yPercent: 0,
      y: 0,
      opacity: 1,
    });
    return () => {};
  }

  // Initial states
  gsap.set(headingLines, { yPercent: 112, opacity: 0.001 });
  gsap.set(actionItems, { y: 14, opacity: 0 });
  gsap.set(socialItems, { y: 12, opacity: 0 });
  if (metaRow) {
    gsap.set(metaRow, { opacity: 0, y: 8 });
  }

  letters.forEach((letter, index) => {
    const spec = LETTER_MOTION_SPECS[index % LETTER_MOTION_SPECS.length];
    gsap.set(letter, { yPercent: spec.yPercent });
  });

  // 1. Upper contact heading, pill buttons, and social links reveal
  const upperTl = gsap.timeline({
    scrollTrigger: {
      trigger: root,
      start: 'top 76%',
      end: 'top 35%',
      toggleActions: 'play none none reverse',
    },
  });

  upperTl
    .to(headingLines, {
      yPercent: 0,
      opacity: 1,
      duration: 0.85,
      stagger: 0.09,
      ease: EASE_EDITORIAL,
    })
    .to(
      actionItems,
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
      },
      '-=0.52'
    )
    .to(
      socialItems,
      {
        y: 0,
        opacity: 1,
        duration: 0.55,
        stagger: 0.06,
        ease: 'power3.out',
      },
      '-=0.48'
    );

  // 2. Scrubbed wordmark rise from fixed horizontal clipping boundary + metadata
  const wordmarkTl = gsap.timeline({
    scrollTrigger: {
      trigger: wordmarkStage ?? root,
      start: 'top 92%',
      end: 'bottom 98%',
      scrub: 0.8,
    },
  });

  letters.forEach((letter, index) => {
    const spec = LETTER_MOTION_SPECS[index % LETTER_MOTION_SPECS.length];
    wordmarkTl.to(
      letter,
      {
        yPercent: 0,
        duration: spec.duration,
        ease: spec.ease,
      },
      spec.at
    );
  });

  if (metaRow) {
    wordmarkTl.to(
      metaRow,
      {
        opacity: 1,
        y: 0,
        duration: 0.35,
        ease: 'power2.out',
      },
      0.68
    );
  }

  return () => {
    upperTl.scrollTrigger?.kill();
    upperTl.kill();
    wordmarkTl.scrollTrigger?.kill();
    wordmarkTl.kill();
  };
}
