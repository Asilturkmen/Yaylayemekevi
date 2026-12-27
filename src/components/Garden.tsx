import { useRef, useState, type MouseEvent } from 'react';
import { t } from '../i18n';
import Heading from './Heading';
import Photo, { type PhotoName } from './Photo';

/** Kutularin eni, style.css icindeki .garden duzeninden: telefon, tablet, genis ekran. */
const SIZES = {
  large: '(max-width: 599px) 88vw, (max-width: 56.24em) 92vw, 56vw',
  small: '(max-width: 599px) 88vw, (max-width: 56.24em) 46vw, 23vw',
};

/**
 * Telefonda yana kaydirilan tek sira, altinda hepsinin kucugu; genis ekranda hepsi bir arada (style.css, .garden).
 * Kucuk resimler baglantidir: kod gelmeden de o fotografa goturur.
 */
const Garden = () => {
  const strip = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const { photos } = t.garden;

  /** Ortasi ekranin ortasina en yakin fotograf. */
  const follow = () => {
    const { left, width } = strip.current!.getBoundingClientRect();
    const away = [...strip.current!.children].map((photo) => {
      const box = photo.getBoundingClientRect();
      return Math.abs(box.left + box.width / 2 - left - width / 2);
    });
    setCurrent(away.indexOf(Math.min(...away)));
  };

  /** Yalniz sira kayar, sayfa yerinde durur. Tam yerine oturtan CSS'teki scroll-snap. */
  const show = (event: MouseEvent, index: number) => {
    event.preventDefault();
    const [first, photo] = [strip.current!.children[0], strip.current!.children[index]];
    strip.current!.scrollLeft = photo.getBoundingClientRect().left - first.getBoundingClientRect().left;
  };

  return (
    <section id="bahce" aria-labelledby="bahce-baslik">
      <Heading id="bahce-baslik" title={t.garden.title} intro={t.garden.intro} />
      <div ref={strip} className="garden" role="group" aria-labelledby="bahce-baslik" tabIndex={0} onScroll={follow}>
        {photos.map(([name, alt], index) => (
          <figure key={name} id={`bahce-${name}`}>
            <Photo
              name={name as PhotoName}
              phone={`${name}-telefon` as PhotoName}
              alt={alt}
              sizes={index === 0 ? SIZES.large : SIZES.small}
            />
          </figure>
        ))}
      </div>
      <div className="garden-thumbs">
        {photos.map(([name, alt], index) => (
          <a
            key={name}
            href={`#bahce-${name}`}
            aria-label={alt}
            aria-current={index === current || undefined}
            onClick={(event) => show(event, index)}
          >
            <Photo name={`${name}-telefon` as PhotoName} alt="" sizes="17vw" />
          </a>
        ))}
      </div>
    </section>
  );
};

export default Garden;
