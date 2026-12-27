import { useEffect, useRef, type MouseEvent } from 'react';
import { WIDE_MEDIA } from '../config/media';
import { SECTION_IDS } from '../config/sections';
import { site, telHref } from '../config/site';
import { useActiveSection } from '../hooks/useActiveSection';
import { useAtTop } from '../hooks/useAtTop';
import { t } from '../i18n';
import { Brand, SectionLinks } from './Frame';
import { CloseIcon, MenuIcon, PhoneIcon, PinIcon } from './icons';
import { LanguageMenu, Languages } from './Languages';

/**
 * Telefon menusu. Acan dugme bir baglanti: kod gelmeden once ve showModal bilmeyen eski telefonda (iOS 15.4 oncesi)
 * alt bilgideki ayni baglantilara goturur. Tablet yan cevrilip genis duzene gecince menu kapanir.
 */
const useSheet = () => {
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.open && ref.current.close();

  const open = (event: MouseEvent) => {
    if (!ref.current?.showModal) return;
    event.preventDefault();
    ref.current.showModal();
  };

  useEffect(() => {
    const onResize = () => window.matchMedia(WIDE_MEDIA).matches && close();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return { ref, open, close };
};

const Header = () => {
  const active = useActiveSection(SECTION_IDS);
  const sheet = useSheet();
  const atTop = useAtTop();

  return (
    <header className={`header${atTop === false ? '' : ' header-top'}${atTop === undefined ? ' header-still' : ''}`}>
      <Brand />
      <SectionLinks label={t.nav.main} active={active} />

      <div className="header-end">
        <LanguageMenu />
        <a className="book" href={telHref}>
          <PhoneIcon />
          <span className="reserve">{t.nav.reserve}</span>
          <span className="call">{t.nav.call}</span>
        </a>
        <a className="menu-button" href="#alt-bilgi" aria-label={t.nav.open} onClick={sheet.open}>
          <MenuIcon />
        </a>
      </div>

      {/* Bosluga dokununca da kapanir: tiklama dialog'un kendisine gelir. */}
      <dialog
        ref={sheet.ref}
        className="sheet"
        aria-label={t.nav.main}
        onClick={(event) => event.target === event.currentTarget && sheet.close()}
      >
        <div className="sheet-body">
          <div className="sheet-top">
            <Brand onClick={sheet.close} />
            <button type="button" className="menu-button" aria-label={t.nav.close} onClick={sheet.close}>
              <CloseIcon />
            </button>
          </div>
          <SectionLinks label={t.nav.main} onClick={sheet.close} />
          <div className="actions">
            <a className="button button-solid" href={telHref}>
              <PhoneIcon />
              {t.nav.call}
            </a>
            <a className="button button-line" href={site.maps.directions} target="_blank" rel="noopener noreferrer">
              <PinIcon />
              {t.hero.directions}
            </a>
          </div>
          <Languages />
        </div>
      </dialog>
    </header>
  );
};

export default Header;
