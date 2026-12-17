import { useEffect, useState } from 'react';
import { waitForEssentialFonts } from '../fonts';
import { MOTION } from '../styles/theme';

export interface PageReadinessState {
  progress: number;
  isReady: boolean;
}

/**
 * Tracks actual readiness of essential fonts and document load state,
 * with a hard timeout fallback so visitors can never become trapped.
 */
export function usePageReadiness(): PageReadinessState {
  const [progress, setProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let currentProgress = 0;
    let rafId = 0;
    let targetProgress = 20;

    const startTime = performance.now();

    const waitForDocumentLoad = (): Promise<void> =>
      new Promise((resolve) => {
        if (document.readyState === 'complete') {
          resolve();
          return;
        }
        const onLoad = () => {
          window.removeEventListener('load', onLoad);
          resolve();
        };
        window.addEventListener('load', onLoad, { once: true });
      });

    const tick = () => {
      if (cancelled) return;
      // Smoothly interpolate toward targetProgress without artificial stalls
      const delta = targetProgress - currentProgress;
      if (Math.abs(delta) < 0.4) {
        currentProgress = targetProgress;
      } else {
        currentProgress += delta * 0.18;
      }

      const rounded = Math.min(100, Math.round(currentProgress));
      setProgress(rounded);

      if (rounded >= 100 && targetProgress >= 100) {
        setIsReady(true);
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    // Track real resource milestones
    waitForEssentialFonts().then(() => {
      if (!cancelled) {
        targetProgress = Math.max(targetProgress, 65);
      }
    });

    waitForDocumentLoad().then(() => {
      if (!cancelled) {
        targetProgress = Math.max(targetProgress, 85);
      }
    });

    Promise.all([waitForEssentialFonts(), waitForDocumentLoad()]).then(() => {
      if (cancelled) return;
      // Ensure at least a brief frame so 0 -> 100 feels legible, never an artificial multi-second stall
      const elapsed = performance.now() - startTime;
      const minReadableMs = 260;
      const delay = Math.max(0, minReadableMs - elapsed);
      window.setTimeout(() => {
        if (!cancelled) {
          targetProgress = 100;
        }
      }, delay);
    });

    // Hard timeout fallback — guarantees preloader can never get stuck
    const fallbackTimer = window.setTimeout(() => {
      if (!cancelled) {
        targetProgress = 100;
        setProgress(100);
        setIsReady(true);
      }
    }, MOTION.preloaderTimeoutMs);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  return { progress, isReady };
}
