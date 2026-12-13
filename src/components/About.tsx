import { ArrowDown } from 'lucide-react';
import { t } from '../i18n';
import { PhotoButton, type GalleryProps } from './Gallery';

export default function About({ onOpen }: GalleryProps) {
  return (
    <section id="about" aria-labelledby="story">
      <div className="wrap section duo">
        <div className="story-copy">
          <div className="eyebrow">{t.nav.about}</div>
          <h2 id="story">{t.about.title}</h2>
          <p>{t.about.first}</p>
          <p>{t.about.second}</p>
          <a href="#contact" className="text-link">{t.nav.contact}<ArrowDown/></a>
        </div>
        <div className="story-photo">
          <PhotoButton name="herosection" onOpen={onOpen} sizes="(min-width: 760px) 46vw, 90vw" />
          <PhotoButton name="slide3" onOpen={onOpen} sizes="(min-width: 760px) 32vw, 62vw" />
        </div>
      </div>
    </section>
  );
}
