import { useState } from 'react';
import { ArrowLeft, ArrowRight, Expand, Minimize2 } from 'lucide-react';
import { t } from '../i18n';
import photos from '../assets/optimized/placeholders.json';
import { useSlider } from '../hooks/useSlider';
import ResponsiveImage from './ResponsiveImage';
import Modal from './Modal';

const images = ['slide4', 'hakkimizda', 'slide6', 'slide5', 'slide2', 'herosection', 'slide3'] as const;

export type Photo = typeof images[number];
export type GalleryProps = { onOpen: (photo: Photo) => void };

type ButtonProps = GalleryProps & { name: Photo; sizes: string; className?: string };

export function PhotoButton({ name, sizes, className, onOpen }: ButtonProps) {
  return (
    <button className={className} onClick={() => onOpen(name)} aria-haspopup="dialog"
      aria-label={t.gallery.zoom + ' — ' + t.gallery.alts[name]}>
      <ResponsiveImage key={name} className="fade" name={name} alt={t.gallery.alts[name]} sizes={sizes} />
      <Expand aria-hidden="true" />
    </button>
  );
}

export default function Gallery({ onOpen }: GalleryProps) {
  return (
    <section id="gallery" aria-labelledby="gallery-title" className="wrap section">
      <div className="eyebrow">{t.nav.gallery}</div>
      <h2 id="gallery-title">{t.gallery.title}</h2>
      <div className="mosaic">
        {images.map((name, i) => (
          <PhotoButton key={name} name={name} onOpen={onOpen}
            sizes={i === 0 ? '(min-width: 760px) 35vw, 94vw' : '(min-width: 760px) 23vw, 46vw'} />
        ))}
      </div>
    </section>
  );
}

export function PhotoViewer({ photo, close }: { photo: Photo; close: () => void }) {
  const { index, setIndex, step, touchHandlers } = useSlider(images.length, images.indexOf(photo));
  const [full, setFull] = useState(false);
  const current = images[index];
  const wide = photos[current].width > photos[current].height;
  const mode = full ? 'full' : wide ? 'wide' : 'portrait';
  return (
    <Modal label={t.gallery.title} className={`lightbox ${mode}`} close={close} onArrow={step}>
      <button className="viewer" aria-label={t.gallery.zoom} aria-pressed={full}
        onClick={() => setFull(!full)} {...touchHandlers}>
        <ResponsiveImage key={current} name={current} alt={t.gallery.alts[current]} sizes={wide ? '130vw' : '100vw'} priority/>
        {full ? <Minimize2 /> : <Expand />}
      </button>
      <div className="album">
        <div className="eyebrow">{t.gallery.title}</div>
        <h2 aria-live="polite" aria-atomic="true">{t.gallery.alts[current]}</h2>
        <div className="controls">
          <button className="circle" aria-label={t.gallery.prev} onClick={() => step(-1)}><ArrowLeft/></button>
          <span className="counter">0{index + 1}<i/>0{images.length}</span>
          <button className="circle" aria-label={t.gallery.next} onClick={() => step(1)}><ArrowRight/></button>
        </div>
        <div className="thumbnails">
          {images.map((name, i) => (
            <button key={name} aria-current={current === name ? 'true' : undefined} onClick={() => setIndex(i)}>
              <ResponsiveImage name={name} alt={t.gallery.alts[name]} sizes="72px" />
            </button>
          ))}
        </div>
      </div>
    </Modal>
  );
}
