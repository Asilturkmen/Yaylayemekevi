import { mailHref, site } from '../config/site';
import { t } from '../i18n';
import { Brand, SectionLinks } from './Frame';
import { FacebookIcon, InstagramIcon, MailIcon } from './icons';
import { Languages } from './Languages';

/** Siteyi gelistiren. Isletme verisi olmadigi icin site.ts'e konmadi. */
const DEVELOPER = { name: 'Asilturkmen', url: 'https://asilturkmen.com' };
const [creditBefore, creditAfter] = t.footer.credit.split('{dev}');

const ACCOUNTS = [
  { name: 'Instagram', href: site.social.instagram, Icon: InstagramIcon },
  { name: 'Facebook', href: site.social.facebook, Icon: FacebookIcon },
];

/**
 * Ust cubugun esi: ayni kenarlar, ayni siralanis (marka, bolumler, dil). Siteyi gelistiren altta acikca yazar.
 * Telefon menusu acilamazsa #alt-bilgi uzerinden bolumler ve diller yine erisilebilir.
 */
const Footer = () => (
  <footer id="alt-bilgi" className="footer">
    <div className="footer-top">
      <Brand line={t.footer.line} />
      <SectionLinks label={t.footer.pages} />
      <div className="footer-side">
        <Languages />
        <ul className="footer-accounts" aria-label={t.footer.follow}>
          {ACCOUNTS.map(({ name, href, Icon }) => (
            <li key={name}>
              <a href={href} target="_blank" rel="noopener noreferrer" aria-label={name} title={name}>
                <Icon />
              </a>
            </li>
          ))}
          <li>
            <a href={mailHref} aria-label={t.footer.email} title={t.footer.email}>
              <MailIcon />
            </a>
          </li>
        </ul>
      </div>
    </div>

    <div className="footer-end">
      <div className="footer-legal">
        <p>
          © {__YEAR__} {site.name}
        </p>
        <p>{t.footer.note}</p>
      </div>
      <a className="credit" href={DEVELOPER.url} target="_blank" rel="noopener noreferrer">
        {creditBefore}
        <strong>{DEVELOPER.name}</strong>
        {creditAfter}
      </a>
    </div>
  </footer>
);

export default Footer;
