/** Genis ekran duzeni: bolum baglantilari ust cubukta, telefon menusu yok. style.css icindeki 68.75em ile ayni olmali. */
export const WIDE_MEDIA = '(min-width: 68.75em)';

/** Telefon fotografinin kullanildigi genislik. style.css icindeki 599px siniriyla ayni olmali. */
export const PHONE_MEDIA = '(max-width: 599px)';

/**
 * Iki sahnenin kapladigi en (style.css, .scene-photo): tablette fotografin yalniz insanli tarafi gorunur,
 * genis ekranda azicik kirpilir. On yukleme de bunu kullanir, farkli olsa iki dosya inerdi (vite.config.ts).
 */
export const SCENE_SIZES = `${PHONE_MEDIA} 100vw, (max-width: 68.74em) min(150vw, 220vh), 107vw`;
