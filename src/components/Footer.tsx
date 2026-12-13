import { ArrowUp, Facebook, Instagram } from 'lucide-react';
import { NAV_ITEMS } from '../config/navigation';
import { site } from '../config/site';
import { t } from '../i18n';
import Brand from './Brand';

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-row">
          <Brand/>
          <nav aria-label={t.nav.footer}>
            <ul>{NAV_ITEMS.map(({ id, key }) =>
              <li key={id}><a href={'#' + id}>{t.nav[key]}</a></li>)}</ul>
          </nav>
          <div className="socials">
            <a className="circle" href={site.social.instagram} aria-label="Instagram" target="_blank" rel="noreferrer"><Instagram/></a>
            <a className="circle" href={site.social.facebook} aria-label="Facebook" target="_blank" rel="noreferrer"><Facebook/></a>
            <a className="circle" href="#hero" aria-label={t.nav.home}><ArrowUp/></a>
          </div>
        </div>
        <div className="credit">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <a href="https://asilturkmen.com" target="_blank" rel="noreferrer">asilturkmen.com</a>
        </div>
      </div>
    </footer>
  );
}
