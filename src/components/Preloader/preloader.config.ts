export interface PreloaderPreviewItem {
  id: string;
  /** Replaceable image URL or data URI for project/research/photography preview */
  src: string;
  alt: string;
  caption: string;
}

/**
 * Configurable preview sequence displayed near the centre of the viewport
 * during the loading counter progression. Replace `src` with real project
 * or photography assets as they become available.
 */
export const PRELOADER_PREVIEWS: PreloaderPreviewItem[] = [
  {
    id: 'preview-01',
    src: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><rect width="400" height="500" fill="%23141414"/><rect x="32" y="32" width="336" height="436" fill="none" stroke="%23E8E8E8" stroke-opacity="0.18" stroke-width="1"/><line x1="32" y1="250" x2="368" y2="250" stroke="%23E8E8E8" stroke-opacity="0.12" stroke-width="1"/><text x="48" y="72" fill="%23E8E8E8" fill-opacity="0.55" font-family="monospace" font-size="14" letter-spacing="3">01 / RESEARCH</text></svg>',
    alt: 'Research preview placeholder 01',
    caption: '01 / Neural Systems',
  },
  {
    id: 'preview-02',
    src: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><rect width="400" height="500" fill="%23181818"/><circle cx="200" cy="250" r="110" fill="none" stroke="%23E8E8E8" stroke-opacity="0.22" stroke-width="1"/><line x1="200" y1="60" x2="200" y2="440" stroke="%23E8E8E8" stroke-opacity="0.12" stroke-width="1"/><text x="48" y="72" fill="%23E8E8E8" fill-opacity="0.55" font-family="monospace" font-size="14" letter-spacing="3">02 / ENGINEERING</text></svg>',
    alt: 'Creative engineering preview placeholder 02',
    caption: '02 / Creative Code',
  },
  {
    id: 'preview-03',
    src: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><rect width="400" height="500" fill="%23121212"/><rect x="70" y="95" width="260" height="310" fill="%231D1D1D" stroke="%23E8E8E8" stroke-opacity="0.2" stroke-width="1"/><text x="48" y="72" fill="%23E8E8E8" fill-opacity="0.55" font-family="monospace" font-size="14" letter-spacing="3">03 / DATA</text></svg>',
    alt: 'Data science preview placeholder 03',
    caption: '03 / Applied AI',
  },
  {
    id: 'preview-04',
    src: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><rect width="400" height="500" fill="%23161616"/><path d="M40 420 L360 80" stroke="%23E8E8E8" stroke-opacity="0.2" stroke-width="1"/><rect x="32" y="32" width="336" height="436" fill="none" stroke="%23E8E8E8" stroke-opacity="0.14" stroke-width="1"/><text x="48" y="72" fill="%23E8E8E8" fill-opacity="0.55" font-family="monospace" font-size="14" letter-spacing="3">04 / ARCHIVE</text></svg>',
    alt: 'Archive preview placeholder 04',
    caption: '04 / Experiments',
  },
];
