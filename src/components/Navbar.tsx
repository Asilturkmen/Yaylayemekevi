import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, ChevronRight, Globe2, Menu, Phone, X } from 'lucide-react';
import { NAV_ITEMS } from '../config/navigation';
import { LANGUAGES, t } from '../i18n';
import Brand from './Brand';

export default function Navbar({ reserve }: { reserve: () => void }) {
  const [panel, setPanel] = useState<'links' | 'language' | null>(null);
  const [active, setActive] = useState('hero');
  const header = useRef<HTMLElement>(null);
  const langButton = useRef<HTMLButtonElement>(null);
  const navButton = useRef<HTMLButtonElement>(null);
  const languageLinks = LANGUAGES.map(lang => (
    <a key={lang.code} lang={lang.code} href={lang.path + (active === 'hero' ? '' : '#' + active)}
      aria-current={lang.code === t.code ? 'page' : undefined}>
      {lang.name} {lang.code === t.code && <Check size={16}/>}
    </a>
  ));

  useEffect(() => {
    const sections = NAV_ITEMS.map(item => document.getElementById(item.id)!);
    const update = () => {
      const bottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const current = sections.filter(section => section.getBoundingClientRect().top <= window.innerHeight * 0.35);
      setActive(bottom ? 'contact' : current[current.length - 1]?.id ?? 'hero');
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  useEffect(() => {
    if (!panel) return;
    const outside = (e: Event) => {
      if (!header.current?.contains(e.target as Node)) setPanel(null);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setPanel(null);
      (panel === 'links' ? navButton : langButton).current?.focus();
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [panel]);

  return (
    <header ref={header} onClick={e => { if ((e.target as Element).closest('a')) setPanel(null); }}>
      {panel && <div className="nav-shade" aria-hidden="true" onClick={() => setPanel(null)} />}
      <div className="wrap toolbar">
        <Brand />
        <div className="tools">
          <div className="language">
            <button ref={langButton} onClick={() => setPanel(panel === 'language' ? null : 'language')}
              aria-label={t.nav.language} aria-expanded={panel === 'language'}>
              <Globe2 size={18}/>{t.code.toUpperCase()}<ChevronDown size={14}/>
            </button>
            {panel === 'language' && <div className="languages">{languageLinks}</div>}
          </div>
          <button className="btn book" onClick={() => { setPanel(null); reserve(); }} aria-haspopup="dialog" aria-label={t.nav.reserve}>
            <Phone/><span>{t.nav.reserve}</span>
          </button>
          <button ref={navButton} className="hamburger" aria-expanded={panel === 'links'} aria-controls="nav"
            aria-label={panel === 'links' ? t.nav.close : t.nav.open}
            onClick={() => setPanel(panel === 'links' ? null : 'links')}>
            {panel === 'links' ? <X/> : <Menu/>}
          </button>
        </div>
        <nav id="nav" aria-label={t.nav.main} className={panel === 'links' ? 'shown' : ''}>
          <ul>{NAV_ITEMS.map(({ id, key }) => (
            <li key={id}><a href={'#' + id} aria-current={active === id ? 'location' : undefined}>{t.nav[key]}<ChevronRight size={18}/></a></li>
          ))}</ul>
          <div className="language-row" role="group" aria-label={t.nav.language}>{languageLinks}</div>
        </nav>
      </div>
    </header>
  );
}
