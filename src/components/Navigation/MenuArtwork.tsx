import { PRIMARY_MENU } from '../../data/siteRoutes';

const profiles = [
  { lobe: 2, fold: 0.18, tilt: -0.5 },
  { lobe: 3, fold: 0.23, tilt: 0.6 },
  { lobe: 1, fold: 0.33, tilt: -0.7 },
  { lobe: 4, fold: 0.14, tilt: 0.24 },
  { lobe: 2, fold: 0.28, tilt: 0.84 },
];

const drawings = profiles.map(({ lobe, fold, tilt }) => (
  Array.from({ length: 22 }, (_, ring) => {
    const spread = ring / 21;
    const radius = 39 + spread * 111;
    const points = Array.from({ length: 120 }, (_, step) => {
      const angle = (step / 120) * Math.PI * 2;
      const contour = radius * (1 + fold * Math.cos(lobe * angle + spread * 1.9));
      const x = Math.cos(angle) * contour;
      const y = Math.sin(angle) * contour * (0.61 + spread * 0.25);
      const px = 200 + x * Math.cos(tilt) - y * Math.sin(tilt);
      const py = 200 + x * Math.sin(tilt) + y * Math.cos(tilt);
      return `${px.toFixed(1)} ${py.toFixed(1)}`;
    });
    return `M${points.join('L')}Z`;
  }).join(' ')
));

export function MenuArtwork({ activePath }: { activePath: string }) {
  return (
    <svg className="site-menu__art" viewBox="0 0 400 400" aria-hidden="true" focusable="false">
      {PRIMARY_MENU.map(({ path }, index) => (
        <path key={path} className={activePath === path ? 'is-active' : ''} d={drawings[index]} />
      ))}
    </svg>
  );
}
