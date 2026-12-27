import { CLOSING_SIZES, TALL_SCENE_MEDIA } from '../config/media';
import { site } from '../config/site';
import { t } from '../i18n';
import { DirectionsIcon, StarIcon } from './icons';
import Photo from './Photo';

/** Acilistaki masanin sonu: kalkmak isteyen misafir hala oturuyor. Yaninda yol tarifi ve Google puani. */
const Closing = () => (
  <section className="scene scene-closing" aria-labelledby="kapanis-baslik">
    <Photo name="kapanis" phone="kapanis-telefon" phoneMedia={TALL_SCENE_MEDIA} alt={t.closing.imageAlt} sizes={CLOSING_SIZES} className="scene-photo" />
    <div className="scene-text">
      <div className="scene-words">
        <h2 id="kapanis-baslik">
          <span>{t.closing.title[0]}</span> <span>{t.closing.title[1]}</span>
        </h2>
      </div>
      <div className="actions">
        <a className="button button-solid" href={site.maps.directions} target="_blank" rel="noopener noreferrer">
          <DirectionsIcon />
          {t.closing.directions}
        </a>
        <a className="rating" href={site.maps.place} target="_blank" rel="noopener noreferrer">
          <strong>{t.review.score}</strong>
          <span>
            <span className="stars">
              <StarIcon />
              <StarIcon />
              <StarIcon />
              <StarIcon />
              <StarIcon />
            </span>
            {t.review.count}
          </span>
        </a>
      </div>
    </div>
  </section>
);

export default Closing;
