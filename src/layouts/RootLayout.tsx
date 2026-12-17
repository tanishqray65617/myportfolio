import { useEffect, type ReactNode } from 'react';
import { destroySmoothScroll, initSmoothScroll } from '../animations/scroll';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface RootLayoutProps {
  children: ReactNode;
}

/**
 * Root structural shell.
 * Owns the single Lenis + GSAP ScrollTrigger lifecycle for the application.
 */
export function RootLayout({ children }: RootLayoutProps) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    initSmoothScroll(reducedMotion);
    return () => {
      destroySmoothScroll();
    };
  }, [reducedMotion]);

  return (
    <div className="relative min-h-dvh w-full bg-[var(--color-ink)] text-[var(--color-paper-ink)]">
      {children}
    </div>
  );
}
