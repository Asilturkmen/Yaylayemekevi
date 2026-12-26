import { SCENE_SIZES, TALL_SCENE_MEDIA } from '../config/media';
import { site } from '../config/site';
import { t } from '../i18n';
import { DirectionsIcon, StarIcon } from './icons';
import Photo from './Photo';

/** Acilistaki masanin sonu: kalkmak isteyen misafir hala oturuyor. Yaninda bunun sebebi, yol tarifi ve Google puani. */
const About = () => (
  <section id="hakkimizda" className="scene scene-about" aria-labelledby="hakkimizda-baslik">
    <Photo name="kapanis" phone="kapanis-telefon" phoneMedia={TALL_SCENE_MEDIA} alt={t.about.imageAlt} sizes={SCENE_SIZES} className="scene-photo" />
    <div className="scene-text">
      <div className="scene-words">
        <h2 id="hakkimizda-baslik">
          <span>{t.about.title[0]}</span> <span>{t.about.title[1]}</span>
        </h2>
        <p className="lead">{t.about.text}</p>
      </div>
      <div className="actions">
        <a className="button button-solid" href={site.maps.directions} target="_blank" rel="noopener noreferrer">
          <DirectionsIcon />
          {t.about.directions}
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

export default About;
