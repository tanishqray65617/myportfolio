import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import './FlipGallery.css';

gsap.registerPlugin(Flip);

export interface FlipGalleryItem {
  title: string;
  image: string;
  issuer: string;
  date: string;
  credentialId?: string;
}

export function FlipGallery({ items }: { items: FlipGalleryItem[] }) {
  const gallery = useRef<HTMLDivElement>(null);
  const pending = useRef<ReturnType<typeof Flip.getState> | null>(null);
  const reduced = useReducedMotion();
  const [order, setOrder] = useState(() => items.map((_, index) => index));
  const activeIndex = order[0];

  useGSAP(() => {
    const previous = pending.current;
    pending.current = null;
    if (previous && !reduced) {
      Flip.from(previous, { duration: .9, ease: 'power2.inOut', absolute: true });
    }
  }, { scope: gallery, dependencies: [order, reduced] });

  function show(index: number) {
    if (index === activeIndex || !gallery.current) return;
    if (!reduced) pending.current = Flip.getState(gallery.current.querySelectorAll('.flip-gallery__card'));
    setOrder(current => current.map(itemIndex =>
      itemIndex === current[0] ? index : itemIndex === index ? current[0] : itemIndex,
    ));
  }

  if (activeIndex === undefined) return null;

  return (
    <div ref={gallery} className="flip-gallery">
      <div className="flip-gallery__grid">
        {order.map((index, position) => {
          const item = items[index];
          const active = position === 0;
          return (
            <article key={index} className="flip-gallery__card" data-flip-id={'credential-' + index} data-active={active}>
              <img src={item.image} alt={item.title + ' certificate issued by ' + item.issuer} loading="lazy" decoding="async" />
              {!active && <button type="button" onClick={() => show(index)} aria-label={'View ' + item.title}>↗</button>}
            </article>
          );
        })}
      </div>
      <div className="flip-gallery__caption" aria-live="polite" aria-atomic="true">
        <h3>{items[activeIndex].title}</h3>
        <p>{items[activeIndex].issuer} · {items[activeIndex].date}</p>
      </div>
    </div>
  );
}
