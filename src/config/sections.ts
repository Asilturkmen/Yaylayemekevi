import { t } from '../i18n';

/** Bolumlerin id'leri ve ziyaretcinin bildigi adlari, sayfadaki sirayla. */
export const SECTIONS = [
  ['hakkimizda', t.nav.about],
  ['menu', t.nav.menu],
  ['bahce', t.nav.garden],
] as const;

export const SECTION_IDS = SECTIONS.map(([id]) => id);
