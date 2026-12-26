import { useRef } from 'react';
import { t } from '../i18n';
import Heading from './Heading';
import { ChevronIcon } from './icons';
import Photo, { type PhotoName } from './Photo';

/** Telefonda yana kaydirilan tek sira, genis ekranda hepsi bir arada (style.css, .garden). */
const Garden = () => {
  const strip = useRef<HTMLDivElement>(null);

  /** Bir fotograf ileri, sonuncudan sonra basa. Tam yerine oturtan CSS'teki scroll-snap. */
  const next = () => {
    const { scrollLeft, clientWidth, scrollWidth } = strip.current!;
    strip.current!.scrollLeft = scrollLeft + clientWidth > scrollWidth - 10 ? 0 : scrollLeft + clientWidth * 0.85;
  };

  return (
    <section id="bahce" aria-labelledby="bahce-baslik">
      <Heading id="bahce-baslik" title={t.garden.title} intro={t.garden.intro} />
      <div className="garden-frame">
        <div ref={strip} className="garden" role="group" aria-labelledby="bahce-baslik" tabIndex={0}>
          {t.garden.photos.map(([name, alt], index) => (
            <figure key={name}>
              <Photo
                name={name as PhotoName}
                phone={`${name}-telefon` as PhotoName}
                alt={alt}
                sizes={`(max-width: 599px) 88vw, (max-width: 68.74em) 95vw, ${index === 0 ? 52 : 32}vw`}
              />
            </figure>
          ))}
        </div>
        <button type="button" className="garden-next" aria-label={t.garden.next} onClick={next}>
          <ChevronIcon />
        </button>
      </div>
    </section>
  );
};

export default Garden;
