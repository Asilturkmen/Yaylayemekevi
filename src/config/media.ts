/** Genis ekran duzeni: bolum baglantilari ust cubukta, telefon menusu yok. style.css icindeki 68.75em ile ayni olmali. */
export const WIDE_MEDIA = '(min-width: 68.75em)';

/** Telefon fotografinin kullanildigi genislik. style.css icindeki 599px siniriyla ayni olmali. */
export const PHONE_MEDIA = '(max-width: 599px)';

/**
 * Iki sahnenin yakin kadraji: yazi, fotograf ve dugmelerin alt alta durdugu duzen (telefon ve tablet).
 * style.css icindeki 56.25em sinirinin hemen alti.
 */
export const TALL_SCENE_MEDIA = '(max-width: 56.24em)';

/**
 * Sahnelerin cizildigi en. Acilis yakin kadrajda ekrandan genistir, yanlardan kesilir (style.css, --photo).
 * On yukleme de bunu kullanir, farkli olsa iki dosya inerdi (vite.config.ts).
 */
export const HERO_SIZES = `${TALL_SCENE_MEDIA} 129vw, 100vw`;
export const CLOSING_SIZES = '100vw';
export const ABOUT_SIZES = '100vw';

/** Dik telefon ve tablet: acilis tek parca, kendi uzun fotografiyla. style.css'teki "Telefon ve dik tablet" siniriyla ayni. */
export const TALL_HERO_MEDIA = '(max-width: 599.98px), (max-width: 56.24em) and (min-height: 30.01em)';
/** Uzun fotografin cizildigi en: olagan telefonda ekranin 1,2 kati (style.css, --photo). */
export const TALL_HERO_SIZES = '(max-width: 599.98px) 121vw, 100vw';
/** Geri kalan yakin kadraj: yan tutulan telefon. */
export const SIDE_HERO_MEDIA = '(min-width: 600px) and (max-width: 56.24em) and (max-height: 30em)';
