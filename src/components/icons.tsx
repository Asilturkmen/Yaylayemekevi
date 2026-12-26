/** Tek cizgi kalinliginda, 24px izgarada, currentColor kullanan ikonlar. */
const Icon = ({ d }: { d: string }) => (
  <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
    <path d={d} />
  </svg>
);

export const PhoneIcon = () => (
  <Icon d="M5.500 3.500h3l1.700 4.600-2.100 1.600a12 12 0 0 0 6.200 6.200l1.600-2.100 4.600 1.700v3a2 2 0 0 1-2.200 2A17 17 0 0 1 3.500 5.700a2 2 0 0 1 2-2.200Z" />
);
export const DirectionsIcon = () => <Icon d="m21 3-7.4 18-2.5-8.1L3 10.4 21 3Z" />;
export const PinIcon = () => (
  <Icon d="M12 21s7-6.200 7-11.500a7 7 0 1 0-14 0C5 14.800 12 21 12 21Zm0-9a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5Z" />
);
export const MailIcon = () => <Icon d="M5 5.500h14a1.500 1.500 0 0 1 1.500 1.500v10a1.500 1.500 0 0 1-1.500 1.500H5A1.500 1.500 0 0 1 3.500 17V7A1.500 1.500 0 0 1 5 5.500Zm-1 1.700 8 6 8-6" />;
export const InstagramIcon = () => (
  <Icon d="M8 3.500h8A4.500 4.500 0 0 1 20.500 8v8a4.500 4.500 0 0 1-4.500 4.500H8A4.500 4.500 0 0 1 3.500 16V8A4.500 4.500 0 0 1 8 3.500Zm4 12.300a3.800 3.800 0 1 0 0-7.600 3.800 3.800 0 0 0 0 7.600Zm4.800-8.600h.01" />
);
export const FacebookIcon = () => (
  <Icon d="M16.500 3.500H14A3.500 3.500 0 0 0 10.500 7v3H8v3.500h2.500v7H14v-7h2.500l.500-3.500h-3V7.500c0-.6.400-1 1-1h1.500Z" />
);
export const ChevronIcon = () => <Icon d="m9.500 6.500 5.500 5.500-5.500 5.500" />;
export const MenuIcon = () => <Icon d="M4 7h16M4 12h16M4 17h16" />;
export const CloseIcon = () => <Icon d="M6 6l12 12M18 6 6 18" />;

export const StarIcon = () => (
  <svg className="star" viewBox="0 0 24 24" aria-hidden="true">
    <path d="m12 2.600 2.900 6 6.500.900-4.700 4.600 1.100 6.500-5.800-3.100-5.800 3.100 1.100-6.500L2.600 9.500l6.500-.900Z" />
  </svg>
);

/** Ince belli bardak: olculeri isletmenin kendi masasindaki bardaktan, tabagi evlerdeki kirmizi yaprakli tabak. Sekmedeki hali public/favicon.svg. */
export const TeaMark = () => (
  <svg className="mark" viewBox="4 0 56 62" aria-hidden="true">
    <ellipse cx="32" cy="53.8" rx="27" ry="7.6" fill="#c9c1aa" />
    <ellipse cx="32" cy="52" rx="27" ry="7.6" fill="#fffdf6" />
    <ellipse cx="32" cy="52" rx="15.4" ry="4.3" fill="#e9e4d4" />
    <g fill="#d5321b">
      <ellipse rx="4.9" ry="3.9" transform="matrix(1 0 0 .28 32 57.8)" />
      <ellipse rx="4.9" ry="3.9" transform="matrix(.69 -.2 .72 .19 47 56)" />
      <ellipse rx="4.9" ry="3.9" transform="matrix(.69 .2 -.72 .19 17 56)" />
      <ellipse rx="4.9" ry="3.9" transform="matrix(-.03 -.28 1 -.01 52.8 51.8)" />
      <ellipse rx="4.9" ry="3.9" transform="matrix(-.03 .28 -1 -.01 11.2 51.8)" />
    </g>
    <path fill="#cb3a1b" d="M20.2 19.5C21.4 22.3 22.8 25.3 22.8 29.1C22.8 34.4 20.1 35.8 20.1 41.5C20.1 46.1 22.8 49.5 32 49.5C41.2 49.5 43.9 46.1 43.9 41.5C43.9 35.8 41.2 34.4 41.2 29.1C41.2 25.3 42.6 22.3 43.8 19.5Z" />
    <path fill="#a3240f" d="M43.8 19.5C42.6 22.3 41.2 25.3 41.2 29.1C41.2 34.4 43.9 35.8 43.9 41.5C43.9 46.1 41.2 49.5 32 49.5C35.9 49.5 37 46.1 37 41.5C37 35.8 35.9 34.4 35.9 29.1C35.9 25.3 36.5 22.3 37 19.5Z" />
    <ellipse cx="32" cy="19.5" rx="11.8" ry="3.3" fill="#ef8a4b" />
    <path fill="#fff" fillOpacity=".65" d="M22.8 19.5C24 22.3 25.4 25.3 25.4 29.1C25.4 34.4 22.7 35.8 22.7 41.5C24.4 35.8 27.1 34.4 27.1 29.1C27.1 25.3 25.3 22.3 22.8 19.5Z" />
    <g fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d="M17.6 14.5C18.3 19.1 21.9 23 21.9 29.1C21.9 34.4 19.2 35.8 19.2 41.5C19.2 47.2 21.3 51.8 32 51.8C42.7 51.8 44.8 47.2 44.8 41.5C44.8 35.8 42.1 34.4 42.1 29.1C42.1 23 45.7 19.1 46.4 14.5A14.4 4 0 0 0 17.6 14.5Z" />
      <ellipse cx="32" cy="14.5" rx="14.4" ry="4" fill="#fff" fillOpacity=".14" />
    </g>
    <path fill="currentColor" fillOpacity=".8" d="M28 9.3C24.5 6.4 29.9 3.5 28.8 .6C31.4 3.9 26.9 6.4 28 9.3ZM36.4 9.3C32.9 6.4 38.3 3.5 37.2 .6C39.8 3.9 35.3 6.4 36.4 9.3Z" />
  </svg>
);
