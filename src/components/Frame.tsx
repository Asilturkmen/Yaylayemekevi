/**
 * Ust cubukla alt bilginin ortak parcalari. Ikisi ayni cercevenin iki ucu:
 * ayni zemin, ayni marka, ayni baglantilar ve seciliyi gosteren ayni ince cizgi.
 */
import { SECTIONS } from '../config/sections';
import { site } from '../config/site';
import { PanMark, SignName } from './icons';

type BrandProps = { line?: string; onClick?: () => void };

export const Brand = ({ line, onClick }: BrandProps) => (
  <a className="brand" href="#top" onClick={onClick}>
    <PanMark />
    <SignName name={site.name} />
    {line && <small>{line}</small>}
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
