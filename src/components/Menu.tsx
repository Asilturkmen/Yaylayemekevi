import { useSlider } from '../hooks/useSlider';
import { Coffee, CookingPot, Salad, Sun, Utensils } from 'lucide-react';
import { t } from '../i18n';
import { PhotoButton, type GalleryProps } from './Gallery';

const categories = [
  { Icon: Sun, image: 'hakkimizda' },
  { Icon: CookingPot, image: 'herosection' },
  { Icon: Utensils, image: 'slide5' },
  { Icon: Salad, image: 'slide4' },
  { Icon: Coffee, image: 'hakkimizda' },
] as const;

export default function Menu({ onOpen }: GalleryProps) {
  const { index, setIndex, touchHandlers } = useSlider(categories.length);
  const { image } = categories[index];
  const current = t.menu.categories[index];
  return (
    <section id="menu" className="wrap section duo" aria-labelledby="menu-title" {...touchHandlers}>
      <div>
        <div className="eyebrow">{t.nav.menu}</div>
        <h2 id="menu-title">{t.menu.title}</h2>
        <div className="switch" role="group" aria-label={t.nav.menu}>
          {categories.map(({ Icon }, i) => (
            <button key={i} aria-pressed={i === index} aria-controls="dishes" onClick={() => setIndex(i)}>
              <Icon aria-hidden="true"/><span className="category-name">{t.menu.categories[i].title}</span>
              <span className="category-short">{t.menu.labels[i]}</span>
            </button>
          ))}
        </div>
        <div id="dishes" aria-live="polite" aria-atomic="true">
          <div key={index} className="fade">
            <h3>{index === 0 ? current.description : current.title}</h3>
            {index !== 0 && current.description && <p>{current.description}</p>}
            <ul className={index === 4 ? 'dishes drinks' : 'dishes'}>
              {current.dishes.map(dish => <li key={dish}>{dish}</li>)}
            </ul>
          </div>
        </div>
      </div>
      <PhotoButton className="menu-photo" name={image} onOpen={onOpen} sizes="(min-width: 760px) 48vw, 96vw" />
    </section>
  );
}
