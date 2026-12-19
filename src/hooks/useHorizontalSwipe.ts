import { useRef, type TouchEvent } from 'react';

export function useHorizontalSwipe(move: (direction: number) => void) {
  const start = useRef<{ x: number; y: number } | null>(null);
  return {
    onTouchStart(event: TouchEvent<HTMLElement>) {
      const touch = event.touches[0];
      start.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
    },
    onTouchEnd(event: TouchEvent<HTMLElement>) {
      const origin = start.current;
      start.current = null;
      if (!origin) return;
      const touch = event.changedTouches[0];
      const x = touch.clientX - origin.x;
      const y = touch.clientY - origin.y;
      if (Math.abs(x) > 35 && Math.abs(x) > Math.abs(y) * 1.3) move(x < 0 ? 1 : -1);
    },
    onTouchCancel() { start.current = null; },
  };
}
