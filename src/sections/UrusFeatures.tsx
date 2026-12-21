import listing from '../assets/urus/listing.png';
import marketplace from '../assets/urus/marketplace.png';
import purchase from '../assets/urus/purchase.png';
import analytics from '../assets/urus/analytics.png';
import './UrusFeatures.css';

const features = [
  {
    title: 'List surplus generation',
    text: 'Producers list their unused renewable energy, specify how many kilowatt-hours they can sell, and set their price.',
    image: listing,
    alt: 'Producer form for listing surplus energy and setting a price per kilowatt-hour',
  },
  {
    title: 'Plan how energy could reach buyers',
    text: 'The prototype uses government plans to inform supply estimates and compares road-route distances to explore potential transmission corridors.',
    image: marketplace,
    alt: 'Marketplace map with a route between a producer and a buyer',
  },
  {
    title: 'Buy the energy you need',
    text: 'Buyers choose how much energy to purchase, review the calculated price, and confirm the order.',
    image: purchase,
    alt: 'Purchase form displaying an energy quantity, unit price, and calculated total',
  },
  {
    title: 'Read supply and demand',
    text: 'The dashboard compares production across energy sources and shows how much energy buyers are requesting.',
    image: analytics,
    alt: 'URUS dashboard showing renewable energy production and demand charts',
  },
];

export function UrusFeatures() {
  return (
    <section className="urus-features" aria-labelledby="urus-features-title">
      <h2 id="urus-features-title" className="sr-only">URUS marketplace features</h2>
      <div className="urus-features__title-slot" aria-hidden="true" />
        <div className="urus-features__slides">
          {features.map(feature => (
            <article className="urus-feature" key={feature.title}>
              <div className="urus-feature__copy">
                <h3 className="urus-feature__title">{feature.title}</h3>
                <p>{feature.text}</p>
              </div>
              <img src={feature.image} alt={feature.alt} loading="lazy" />
            </article>
          ))}
        </div>
    </section>
  );
}
