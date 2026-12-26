/**
 * Ust cubukla alt bilginin ortak parcalari. Ikisi ayni cercevenin iki ucu:
 * ayni zemin, ayni marka, ayni baglantilar ve seciliyi gosteren ayni ince cizgi.
 */
import { SECTIONS } from '../config/sections';
import { TeaMark } from './icons';

type BrandProps = { line?: string; onClick?: () => void };

export const Brand = ({ line, onClick }: BrandProps) => (
  <a className="brand" href="#top" onClick={onClick}>
    <TeaMark />
    <span>
      Yayla <span className="brand-rest">Yemek Evi</span>
      {line && <small>{line}</small>}
    </span>
  </a>
);

type LinksProps = { label: string; active?: string; onClick?: () => void };

export const SectionLinks = ({ label, active, onClick }: LinksProps) => (
  <nav className="links" aria-label={label}>
    {SECTIONS.map(([id, name]) => (
      <a key={id} href={`#${id}`} aria-current={active === id || undefined} onClick={onClick}>
        {name}
      </a>
    ))}
  </nav>
);
