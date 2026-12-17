import { setLenisLocked } from '../animations/scroll';

/**
 * Coordinates DOM scroll locking and Lenis pause/resume without layout shift.
 */
export function lockScroll(): void {
  if (typeof document === 'undefined') return;
  document.documentElement.classList.add('is-scroll-locked');
  setLenisLocked(true);
}

export function unlockScroll(): void {
  if (typeof document === 'undefined') return;
  document.documentElement.classList.remove('is-scroll-locked');
  setLenisLocked(false);
}
