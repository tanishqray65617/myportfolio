import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef } from 'react';
import './SignalForm.css';

const RINGS = 240;
const POINTS_PER_RING = 112;

function drawSignal(canvas: HTMLCanvasElement, size: number) {
  const context = canvas.getContext('2d');
  if (!context || size === 0) return;

  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(size * ratio);
  canvas.height = canvas.width;
  context.scale(ratio, ratio);

  const center = size * 0.5;
  const scale = size * 0.35;
  const tilt = 0.68;
  const angle = -0.39;
  const tones = Array.from({ length: 14 }, () => new Path2D());
  const baseDot = Math.max(0.66, size / 675);

  for (let ring = 0; ring < RINGS; ring++) {
    const u = (ring / RINGS) * 2 * Math.PI;
    const cosU = Math.cos(u);
    const sinU = Math.sin(u);
    const spine = 0.89 + 0.12 * Math.sin(3 * u) + 0.07 * Math.cos(2 * u);
    const tube = 0.37 + 0.1 * Math.cos(3 * u + 0.6);

    for (let point = 0; point < POINTS_PER_RING; point++) {
      const v = ((point + (ring % 2) * 0.5) / POINTS_PER_RING) * 2 * Math.PI;
      const fold = 1 + 0.21 * Math.cos(3 * v - 4 * u) + 0.08 * Math.sin(8 * v + 7 * u);
      const radius = spine + tube * Math.cos(v) * fold;
      const x = radius * cosU * 0.87;
      const y = radius * sinU;
      const z = tube * Math.sin(v) * fold + 0.27 * Math.sin(2 * u - 0.55);
      const vertical = y * Math.cos(tilt) - z * Math.sin(tilt);
      const depth = y * Math.sin(tilt) + z * Math.cos(tilt);
      const perspective = 3.6 / (3.6 - depth);
      const px = center + scale * perspective * (x * Math.cos(angle) - vertical * Math.sin(angle));
      const py = center + scale * perspective * (x * Math.sin(angle) + vertical * Math.cos(angle));

      const light = Math.max(0, -0.45 * cosU * Math.cos(v) - 0.35 * sinU * Math.cos(v) + 0.76 * Math.sin(v));
      const grain = ((ring * 13 + point * 19) % 29) / 29;
      const brightness = Math.min(13, Math.floor(2.5 + 10 * light + 1.1 * depth + 1.4 * grain));
      const dot = baseDot * perspective * (0.52 + grain * 0.85);
      tones[brightness].rect(px, py, dot, dot);
    }
  }

  tones.forEach((path, index) => {
    const value = 46 + index * 15;
    context.fillStyle = `rgb(${value} ${value} ${value})`;
    context.fill(path);
  });
}

export function SignalForm() {
  const frame = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useGSAP(() => {
    const surface = canvas.current;
    const area = frame.current;
    if (!surface || !area) return;

    const observer = new ResizeObserver(([entry]) => drawSignal(surface, entry.contentRect.width));
    observer.observe(surface);

    const media = gsap.matchMedia();
    media.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const turnX = gsap.quickTo(surface, 'rotationX', { duration: 0.65, ease: 'power3.out' });
      const turnY = gsap.quickTo(surface, 'rotationY', { duration: 0.65, ease: 'power3.out' });

      const move = (event: PointerEvent) => {
        const bounds = area.getBoundingClientRect();
        turnX(((event.clientY - bounds.top) / bounds.height - 0.5) * -17);
        turnY(((event.clientX - bounds.left) / bounds.width - 0.5) * 22);
      };

      const reset = () => {
        turnX(0);
        turnY(0);
      };

      area.addEventListener('pointermove', move);
      area.addEventListener('pointerleave', reset);

      return () => {
        area.removeEventListener('pointermove', move);
        area.removeEventListener('pointerleave', reset);
      };
    });

    return () => {
      media.revert();
      observer.disconnect();
    };
  }, { scope: frame });

  return (
    <div ref={frame} className="signal-form" aria-hidden="true">
      <canvas ref={canvas} className="signal-form__canvas" />
      <span className="signal-form__corner signal-form__corner--top" />
      <span className="signal-form__corner signal-form__corner--bottom" />
    </div>
  );
}
