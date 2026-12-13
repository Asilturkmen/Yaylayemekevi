import { ArrowLeft, ArrowRight, ArrowUpRight, Star } from 'lucide-react';
import { site } from '../config/site';
import { t } from '../i18n';
import { useSlider } from '../hooks/useSlider';

const guests = ['Arda Günsüren', 'Robert Turcan', 'Mario Meissner'];

export default function Reviews() {
  const { index, step, touchHandlers } = useSlider(guests.length);
  return (
    <section id="reviews" className="wrap" aria-labelledby="guest-book" {...touchHandlers}>
      <h2 className="sr-only" id="guest-book">{t.reviews.title}</h2>
      <div className="stars" aria-label="5 / 5" role="img">
        {[1, 2, 3, 4, 5].map(i => <Star size={18} fill="currentColor" key={i}/>)}
      </div>
      <div className="quote" aria-live="polite">
        <figure className="fade" key={index}>
          <blockquote>“{t.reviews.quotes[index]}”</blockquote>
          <figcaption>{guests[index]}</figcaption>
        </figure>
      </div>
      <div className="controls">
        <button className="circle" aria-label={t.reviews.prev} onClick={() => step(-1)}><ArrowLeft/></button>
        <a className="text-link" href={site.maps.place} target="_blank" rel="noreferrer">{t.reviews.more}<ArrowUpRight/></a>
        <button className="circle" aria-label={t.reviews.next} onClick={() => step(1)}><ArrowRight/></button>
      </div>
    </section>
  );
}
