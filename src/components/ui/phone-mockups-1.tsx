import { useState } from 'react';
import { useHorizontalSwipe } from '../../hooks/useHorizontalSwipe';
import './phone-mockups-1.css';

export interface ImageItem {
  src: string;
  alt: string;
  label: string;
}

export function PhoneCarousel({ images }: { images: ImageItem[] }) {
  const [active, setActive] = useState(0);
  const count = images.length;

  const move = (direction: number) => setActive(index => (index + direction + count) % count);

  const swipe = useHorizontalSwipe(move);
  if (!count) return null;

  return (
    <div className="phone-carousel" role="region" aria-label="EnRoute app screenshots" tabIndex={0} {...swipe}
      onKeyDown={event => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        move(event.key === 'ArrowLeft' ? -1 : 1);
      }}>
      <div className="phone-carousel__stage">
        {images.map((image, index) => {
          const position = (index - active + count) % count;
          return (
            <button type="button" key={image.src} className="phone-carousel__device"
              data-position={position} aria-label={image.label} aria-pressed={position === 0}
              onClick={() => setActive(index)}>
              <img src={image.src} alt={image.alt} />
            </button>
          );
        })}
      </div>
    </div>
  );
}
