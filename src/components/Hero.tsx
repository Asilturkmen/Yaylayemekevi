import { SCENE_SIZES } from '../config/media';
import { site, telHref } from '../config/site';
import { currentLanguage, t } from '../i18n';
import { PhoneIcon, PinIcon } from './icons';
import Photo from './Photo';

const Hero = () => (
  <div id="top" className="scene">
    <Photo name="acilis" phone="acilis-telefon" alt={t.hero.imageAlt} sizes={SCENE_SIZES} className="scene-photo" priority />
    <div className="scene-text">
      <h1>
        <span>{t.hero.title[0]}</span> <span>{t.hero.title[1]}</span>
      </h1>
      <p className="lead">{t.hero.tagline}</p>
      <div className="actions">
        <a className="button button-cream" href="#menu">
          {t.hero.menu}
        </a>
        <a className="button button-line" href={site.maps.directions} target="_blank" rel="noopener noreferrer">
          <PinIcon />
          {t.hero.directions}
        </a>
      </div>
      <a className="fact" href={telHref}>
        <PhoneIcon />
        {site.phone.display[currentLanguage]}
      </a>
    </div>
  </div>
);

export default Hero;
