import Prism from '../components/Prism/Prism';
import { ARCHIVE } from '../data/siteRoutes';
import './AerionHero.css';

export function AerionHero() {
  return (
    <section className="aerion-hero" aria-labelledby="aerion-title">
      <div className="aerion-hero__background" aria-hidden="true">
        <Prism
          animationType="rotate"
          timeScale={0.5}
          height={1}
          baseWidth={1.3}
          scale={3.8}
          hueShift={25}
          colorFrequency={1}
          glow={1.75}
          saturation={0.6}
          interactive={false}
          hoverStrength={2.7}
          inertia={0.09}
          resolution={0.6}
        />
      </div>
      <div className="aerion-hero__copy">
        <a className="page-link" href={ARCHIVE.path}>← Work archive</a>
        <h1 id="aerion-title">Aerion</h1>
        <p>Automated SaaS for business lead generation</p>
        <p className="page-meta aerion-hero__status">Coming soon</p>
      </div>
    </section>
  );
}
