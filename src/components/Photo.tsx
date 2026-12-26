/**
 * scripts/optimize-images.mjs tarafindan uretilen duyarli turevleri
 * <picture> icinde AVIF -> WebP sirasiyla sunar.
 *
 * phone verilirse telefonda (PHONE_MEDIA) o fotograf gosterilir: dikey cekim ya da telefon kirpimi.
 */
import placeholders from '../assets/optimized/placeholders.json';
import { PHONE_MEDIA } from '../config/media';

export type PhotoName = keyof typeof placeholders;

const files = import.meta.glob<string>('../assets/optimized/*.{avif,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
});

/** "slide3" + "avif" -> "/assets/slide3-384.avif 384w, ..." */
const srcSet = (name: PhotoName, ext: 'avif' | 'webp') =>
  Object.entries(files)
    .flatMap(([path, url]) => {
      const match = /\/([^/]+)-(\d+)\.([a-z]+)$/.exec(path);
      return match && match[1] === name && match[3] === ext ? [{ url, width: Number(match[2]) }] : [];
    })
    .sort((a, b) => a.width - b.width)
    .map(({ url, width }) => `${url} ${width}w`)
    .join(', ');

type Props = {
  name: PhotoName;
  phone?: PhotoName;
  /** phone fotografinin kullanildigi genislik. */
  phoneMedia?: string;
  alt: string;
  /** Kirpma dahil kapladigi en. Sinirlar style.css'teki gibi em: buyuk yaziyla da dogru dosya secilsin. */
  sizes: string;
  className?: string;
  /** object-position: fotograf kirpilinca hangi yani kalsin. */
  position?: string;
  /** Ilk ekrandaki fotograf: hemen indirilir. */
  priority?: boolean;
};

const Photo = ({ name, phone, phoneMedia = PHONE_MEDIA, alt, sizes, className, position, priority = false }: Props) => {
  const { width, height } = placeholders[name];
  // <source> kendi olcusunu tasir, yoksa gec yuklenen telefon fotografi sayfayi iter.
  const tall = phone && { media: phoneMedia, sizes, ...placeholders[phone] };
  return (
    <picture>
      {phone && (
        <>
          <source {...tall} type="image/avif" srcSet={srcSet(phone, 'avif')} />
          <source {...tall} type="image/webp" srcSet={srcSet(phone, 'webp')} />
        </>
      )}
      <source type="image/avif" srcSet={srcSet(name, 'avif')} sizes={sizes} />
      <img
        srcSet={srcSet(name, 'webp')}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        className={className}
        style={position ? { objectPosition: position } : undefined}
        loading={priority ? 'eager' : 'lazy'}
        {...(priority && { fetchpriority: 'high' })}
        decoding="async"
      />
    </picture>
  );
};

export default Photo;
