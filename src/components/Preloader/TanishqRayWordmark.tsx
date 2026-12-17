import { LETTERS } from './preloaderWordmark';

export function TanishqRayWordmark() {
  return (
    <h1 className="intro__wordmark" aria-label="Tanishq Ray" data-hero-name>
      <svg viewBox="-502 -117 1004 235" aria-hidden="true" focusable="false">
        {LETTERS.map(({ name, path }) => <path key={name} d={path} fillRule="evenodd" />)}
      </svg>
      <span aria-hidden="true">Ray</span>
    </h1>
  );
}
