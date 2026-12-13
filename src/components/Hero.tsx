import { ArrowLeft, ArrowRight, MapPin, Navigation, Utensils } from 'lucide-react';
import { t } from '../i18n';
import { site } from '../config/site';
import { useSlider } from '../hooks/useSlider';
import ResponsiveImage from './ResponsiveImage';
import { Stamp } from './Brand';
import { MobileHours } from './Contact';

const slides = ['sofra', 'slide4', 'slide5', 'herosection'] as const;

export default function Hero() {
  const { index, step, touchHandlers } = useSlider(slides.length);
  const slide = slides[index];
  return (
    <section id="hero" aria-labelledby="heading">
      <div className="wrap intro">
        <div className="eyebrow"><MapPin size={18}/>{t.hero.place}</div>
        <h1 id="heading">
          <span>Yayla<svg viewBox="0 0 60 60" aria-hidden="true">
            <path d="M6 30Q2 12 9 4Q16 4 10 29Q8 34 6 30M21 36Q31 11 42 13Q48 18 24 39Q19 41 21 36M30 49Q56 37 58 46Q59 51 31 54Q26 53 30 49"/>
          </svg></span>{' '}Yemek Evi
        </h1>
        <p>{t.hero.tagline}</p>
        <MobileHours/>
        <div className="actions">
          <a href="#menu" className="btn accent"><Utensils/>{t.hero.menu}</a>
          <a href={site.maps.directions} className="btn outline" target="_blank" rel="noreferrer"><Navigation/>{t.hero.directions}</a>
        </div>
      </div>
      <ResponsiveImage name="karpaz" className="land" alt="" sizes="(min-width: 850px) 56vw, 100vw"/>
      <div className="cover" {...touchHandlers}>
        <div className="slides">
          <div className="slide" key={slide}>
            <ResponsiveImage name={slide} alt={t.gallery.alts[slide]} sizes="(min-width: 850px) 56vw, 100vw" priority/>
          </div>
        </div>
        <Stamp />
        <div className="controls">
          <span className="counter" aria-live="polite" aria-atomic="true">0{index + 1}<i/>0{slides.length}
            <span className="sr-only">{t.gallery.alts[slide]}</span></span>
          <button className="circle" aria-label={t.gallery.prev} onClick={() => step(-1)}><ArrowLeft/></button>
          <div className="slide-dots" aria-hidden="true">{slides.map((id, i) => <i key={id} className={i === index ? 'current' : ''}/>)}</div>
          <button className="circle" aria-label={t.gallery.next} onClick={() => step(1)}><ArrowRight/></button>
        </div>
      </div>
    </section>
  );
}
