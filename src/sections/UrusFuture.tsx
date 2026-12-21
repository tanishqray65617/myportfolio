import overview from '../assets/urus/wireless-150427.png';
import experiments from '../assets/urus/wireless-150432.png';
import outlook from '../assets/urus/wireless-150439.png';
import './UrusFuture.css';

const clippings = [
  { image: overview, width: 393, height: 751, caption: 'The promise of wireless electricity', alt: 'Hindi newspaper clipping introducing wireless electricity and possible everyday uses' },
  { image: experiments, width: 440, height: 752, caption: 'Five experiments in wireless transmission', alt: 'Hindi newspaper clipping illustrating five wireless power experiments, from short-range transfer to long-distance demonstrations' },
  { image: outlook, width: 412, height: 752, caption: 'What it could mean for India', alt: 'Hindi newspaper clipping outlining projected uses, costs, safety questions, and opportunities for India' },
];

export function UrusFuture() {
  return (
    <section className="urus-future" aria-labelledby="urus-future-title">
      <h2 id="urus-future-title">Not just a prototype, a move towards the future!</h2>
      <p>These newspaper clippings look beyond today’s energy marketplace at experiments and open questions in wireless electricity.</p>
      <div className="urus-future__clippings">
        {clippings.map(({ image, width, height, caption, alt }) => (
          <figure key={image}>
            <img src={image} width={width} height={height} alt={alt} loading="lazy" />
            <figcaption>{caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
