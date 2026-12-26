import { useEffect, useRef } from 'react';
import { currentLanguage, LANGUAGES, t } from '../i18n';
import { ChevronIcon } from './icons';

/** Uc dil yan yana, tek parca: telefon menusunde ve alt bilgide. Ayni liste genis ekranda acilir kutunun icindedir. */
export const Languages = () => (
  <ul className="languages" aria-label={t.nav.language}>
    {LANGUAGES.map((language) => (
      <li key={language.code}>
        <a
          href={language.path}
          lang={language.htmlLang}
          hrefLang={language.htmlLang}
          aria-current={language.code === currentLanguage ? 'page' : undefined}
        >
          {language.name}
        </a>
      </li>
    ))}
  </ul>
);

/** Genis ekranda dil secimi tek dugme. Disina tiklaninca, klavyeyle disina cikinca ve Esc ile kapanir. */
export const LanguageMenu = () => {
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const close = () => menu.current?.removeAttribute('open');
    const onLeave = (event: Event) => menu.current?.contains(event.target as Node) || close();
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || !menu.current?.open) return;
      close();
      // Odak kapanan listede kaybolmasin.
      menu.current.querySelector('summary')?.focus();
    };
    document.addEventListener('pointerdown', onLeave);
    document.addEventListener('focusin', onLeave);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onLeave);
      document.removeEventListener('focusin', onLeave);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <details ref={menu} className="language-menu">
      <summary aria-label={`${t.nav.language}: ${t.name}`}>
        {t.short}
        <ChevronIcon />
      </summary>
      <Languages />
    </details>
  );
};
