/**
 * Uygulama tarafi i18n giris noktasi.
 *
 * Dil URL'e bagli oldugu icin (/ , /en/ , /ru/) calisma aninda degismez;
 * bu yuzden React context'e gerek yok, modul yuklenirken bir kez belirlenir.
 */
import {
  TRANSLATIONS,
  languageFromPath,
  type LanguageCode,
  type Translation,
} from './languages';

export {
  TRANSLATIONS,
  LANGUAGES,
  DEFAULT_LANGUAGE,
  languageFromPath,
} from './languages';
export type { Translation, LanguageCode } from './languages';

/** Bu sayfanin dili. Build sirasinda tarayici yoktur, yolu prerender() verir (vite.config.ts). */
export const currentLanguage: LanguageCode = languageFromPath(
  import.meta.env.VITE_PAGE_PATH ?? window.location.pathname
);

/** Bu sayfada kullanilacak sozluk. */
export const t: Translation = TRANSLATIONS[currentLanguage];
