import { ABOUT_SIZES, TALL_SCENE_MEDIA } from '../config/media';
import { t } from '../i18n';
import Photo from './Photo';

/** Ev sahibinin sozu, evin onunun tek parca fotografinda. Duzen style.css icindeki .about. */
const About = () => (
  <section id="hakkimizda" className="about" aria-labelledby="hakkimizda-baslik">
    <Photo name="hakkimizda-genis" phone="hakkimizda-dik" phoneMedia={TALL_SCENE_MEDIA} alt={t.about.imageAlt} sizes={ABOUT_SIZES} />
    <div>
      <h2 id="hakkimizda-baslik">{t.nav.about}</h2>
      <p className="promise">
        <span>{t.about.promise[0]}</span> <span>{t.about.promise[1]}</span> <em>{t.about.promise[2]}</em>
      </p>
      <p className="lead">{t.about.host}</p>
      <p className="lead about-food">{t.about.food}</p>
    </div>
  </section>
);

export default About;
