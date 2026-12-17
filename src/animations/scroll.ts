import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

let lenisInstance: Lenis | null = null;
let tickerCallback: ((time: number) => void) | null = null;
let isScrollLocked = false;

export const SCROLL_TRAVEL = {
  duration: 1.75,
  easing: (time: number) => 0.5 - 0.5 * Math.cos(Math.PI * time),
};

/**
 * Initializes a single Lenis smooth-scroll instance synchronized with
 * GSAP ScrollTrigger and gsap.ticker. Safe against duplicate loops.
 */
export function initSmoothScroll(reducedMotion: boolean): Lenis | null {
  if (typeof window === 'undefined') return null;

  if (lenisInstance) {
    return lenisInstance;
  }

  if (reducedMotion) {
    ScrollTrigger.refresh();
    return null;
  }

  const lenis = new Lenis({
    lerp: 0.058,
    smoothWheel: true,
    wheelMultiplier: 1.04,
    syncTouch: true,
    syncTouchLerp: 0.075,
    touchInertiaExponent: 1.5,
  });

  lenis.on('scroll', ScrollTrigger.update);

  const onTick = (time: number) => {
    lenis.raf(time * 1000);
  };

  gsap.ticker.add(onTick);
  gsap.ticker.lagSmoothing(0);

  if (isScrollLocked) {
    lenis.stop();
  }

  lenisInstance = lenis;
  tickerCallback = onTick;

  ScrollTrigger.refresh();
  return lenis;
}

export function destroySmoothScroll(): void {
  if (tickerCallback) {
    gsap.ticker.remove(tickerCallback);
    tickerCallback = null;
  }

  if (lenisInstance) {
    lenisInstance.off('scroll', ScrollTrigger.update);
    lenisInstance.destroy();
    lenisInstance = null;
  }
}

export function getLenisInstance(): Lenis | null {
  return lenisInstance;
}

export function setLenisLocked(locked: boolean): void {
  isScrollLocked = locked;
  if (!lenisInstance) return;

  if (locked) {
    lenisInstance.stop();
  } else {
    lenisInstance.start();
    ScrollTrigger.refresh();
  }
}
