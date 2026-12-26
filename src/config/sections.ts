import { t } from '../i18n';

/** Bolumlerin id'leri ve ziyaretcinin bildigi adlari, sayfadaki sirayla. */
export const SECTIONS = [
  ['menu', t.nav.menu],
  ['bahce', t.nav.garden],
  ['hakkimizda', t.nav.about],
] as const;

export const SECTION_IDS = SECTIONS.map(([id]) => id);
