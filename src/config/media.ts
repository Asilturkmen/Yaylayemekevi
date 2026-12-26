/** Genis ekran duzeni: bolum baglantilari ust cubukta, telefon menusu yok. style.css icindeki 68.75em ile ayni olmali. */
export const WIDE_MEDIA = '(min-width: 68.75em)';

/** Telefon fotografinin kullanildigi genislik. style.css icindeki 599px siniriyla ayni olmali. */
export const PHONE_MEDIA = '(max-width: 599px)';

/**
 * Iki sahnenin dikey fotografi: yazinin ustte, kisilerin altta durdugu duzen (telefon ve tablet).
 * style.css icindeki 56.25em sinirinin hemen alti.
 */
export const TALL_SCENE_MEDIA = '(max-width: 56.24em)';

/** Sahne her boyda ekrani boydan boya kaplar. On yukleme de bunu kullanir, farkli olsa iki dosya inerdi (vite.config.ts). */
export const SCENE_SIZES = '100vw';
