import { site } from '../config/site';
import { t } from '../i18n';

export default function Brand() {
  return (
    <a href="#hero" className="brand" aria-label={site.name}>
      <svg viewBox="0 0 76 60" fill="currentColor" aria-hidden="true">
        <path fill="#ce6439" d="M30 29a13 13 0 0 1 26-2L45 30l-9-2z"/>
        <g stroke="#ce6439" strokeWidth="1.9" strokeLinecap="round">
          <path d="M43 11V4m7 8 3-6m3 10 6-6m-2 12 7-3M36 12l-3-6m-3 10-4-4"/>
        </g>
        <path d="M13 32C7 30 11 14 14 9c3 6 6 21 1 23v4h-2zm9-3C18 27 21 15 23 13c2 2 6 14 1 16v5h-2z"/>
        <g stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" fill="none">
          <path d="M3 41Q24 24 45 33M9 46Q30 30 50 43M17 50q11-8 22-9M25 54l10-6M43 33q16-11 30-1M50 36q12-7 21 2M56 41q5-3 11 2M33 57q12-18 28-9M43 57q6-8 12-5"/>
        </g>
      </svg>
      <span>Yayla<small>YEMEK EVİ</small></span>
    </a>
  );
}

export function Stamp() {
  return (
    <svg className="stamp" viewBox="0 0 144 144" aria-hidden="true">
      <circle cx="72" cy="72" r="71" fill="var(--paper)"/>
      <g stroke="currentColor" fill="none">
        <circle cx="72" cy="72" r="65" strokeWidth="1.4"/>
        <circle cx="72" cy="72" r="61" strokeDasharray="1 3"/>
        <path id="stamp-top" stroke="none" d="M26 72a46 46 0 0 1 92 0"/>
        <path id="stamp-bottom" stroke="none" d="M17 72a55 55 0 0 0 110 0"/>
        <path d="M43 96Q74 75 89 47M66 77l-1-19m10 9 21-3M53 90l28-4" strokeWidth="1.8" />
      </g>
      <g fill="currentColor">
        <text><textPath href="#stamp-top" startOffset="50%">{t.hero.family}</textPath></text>
        <text><textPath href="#stamp-bottom" startOffset="50%">{t.hero.since}</textPath></text>
        <circle cx="21" cy="72" r="2.2"/><circle cx="123" cy="72" r="2.2"/>
        <path d="M66 67Q52 58 62 41q7 13 4 26M56 85Q42 77 44 58q12 9 12 27m13 3q18 0 29 11-20 4-29-11m15-34q1-17 20-19-6 14-20 19m0 12q6-12 26-9-11 11-26 9"/>
        <ellipse cx="86" cy="76" rx="10" ry="6" transform="rotate(-13 86 76)"/>
        <ellipse cx="73" cy="53" rx="5" ry="8" transform="rotate(13 73 53)"/>
        <ellipse cx="63" cy="97" rx="8" ry="5" transform="rotate(24 63 97)"/>
      </g>
    </svg>
  );
}
