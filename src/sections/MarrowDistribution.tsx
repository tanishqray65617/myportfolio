const labels = [
  { label: 'Frontal', count: 2503 },
  { label: 'Leg', count: 2273 },
  { label: 'Hand', count: 1538 },
  { label: 'Lateral', count: 1492 },
  { label: 'Fractured', count: 717 },
  { label: 'Oblique', count: 418 },
  { label: 'Mixed', count: 398 },
  { label: 'Multiscan', count: 396 },
  { label: 'Shoulder', count: 349 },
  { label: 'Hip', count: 338 },
  { label: 'Hardware', count: 99 },
];

const axisMax = 3000;
const ticks = [0, 500, 1000, 1500, 2000, 2500, 3000];
const formatCount = new Intl.NumberFormat('en-US');

export function MarrowDistribution() {
  return (
    <figure className="marrow-distribution">
      <figcaption>
        <h3>Label distribution in FracAtlas</h3>
        <p>Number of images per label. An image can have more than one label.</p>
      </figcaption>
      <ul role="list">
        {labels.map(({ label, count }) => (
          <li key={label}>
            <span>{label}</span>
            <span className="marrow-distribution__track">
              <span className="marrow-distribution__bar" aria-hidden="true" style={{ width: `${count / axisMax * 100}%` }} />
              <span className="marrow-distribution__count">{formatCount.format(count)}</span>
            </span>
          </li>
        ))}
      </ul>
      <div className="marrow-distribution__axis" aria-hidden="true">
        {ticks.map((tick) => <span key={tick}>{formatCount.format(tick)}</span>)}
      </div>
    </figure>
  );
}
