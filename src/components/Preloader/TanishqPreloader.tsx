import { useGSAP } from '@gsap/react';
import { useId, useRef } from 'react';
import { createPreloaderTimeline } from '../../animations/preloaderTimeline';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { LETTERS, Q_FOCUS, Q_OPENING } from './preloaderWordmark';
import './Preloader.css';

const WIDTH = 1088;
const HEIGHT = 612;
const MASK_EXTENT = 4096;

export function TanishqPreloader({ replay = false }: { replay?: boolean }) {
  const svg = useRef<SVGSVGElement>(null);
  const apertureId = useId();
  const reducedMotion = useReducedMotion();

  useGSAP(() => {
    if (!svg.current || reducedMotion || (!replay && (window.location.hash || window.scrollY >= 64))) return;
    createPreloaderTimeline(svg.current, { width: WIDTH, height: HEIGHT, focus: Q_FOCUS });
  }, { scope: svg, dependencies: [reducedMotion, replay], revertOnUpdate: true });

  return (
    <svg
      ref={svg}
      className="opening"
      viewBox={`${-WIDTH / 2} ${-HEIGHT / 2} ${WIDTH} ${HEIGHT}`}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <mask id={apertureId} maskUnits="userSpaceOnUse" x={-MASK_EXTENT} y={-MASK_EXTENT} width={MASK_EXTENT * 2} height={MASK_EXTENT * 2}>
          <rect x={-MASK_EXTENT} y={-MASK_EXTENT} width={MASK_EXTENT * 2} height={MASK_EXTENT * 2} fill="white" />
          <g data-opening-camera>
            <path data-opening-aperture d={Q_OPENING} fill="black" opacity="0" />
          </g>
        </mask>
      </defs>

      <g mask={`url(#${apertureId})`}>
        <rect className="opening__paper" x={-MASK_EXTENT} y={-MASK_EXTENT} width={MASK_EXTENT * 2} height={MASK_EXTENT * 2} />
        <g data-opening-camera>
          {LETTERS.map(({ name, center, path }) => (
            <g key={name} data-opening-recede={name === 'Q' ? undefined : center}>
              <g data-opening-letter>
                <path data-opening-glyph d={path} fillRule="evenodd" />
                {name === 'Q' && (
                  <path data-opening-rim d={Q_OPENING} fill="none" stroke="var(--color-void)" strokeWidth="1.5" opacity="0" />
                )}
              </g>
            </g>
          ))}
        </g>
      </g>
    </svg>
  );
}
