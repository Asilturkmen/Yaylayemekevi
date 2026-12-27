import { rm } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { build, defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { site, SCHEMA_WEEKDAYS, formattedAddress } from './src/config/site';
import { HERO_SIZES, SIDE_HERO_MEDIA, TALL_HERO_MEDIA, TALL_HERO_SIZES, TALL_SCENE_MEDIA } from './src/config/media';
import { LANGUAGES, DEFAULT_LANGUAGE, type Translation } from './src/i18n/languages';

const OG_IMAGE = `${site.url}/og-image.jpg`;

/** Bu dilin tam URL'i: tr -> https://.../, en -> https://.../en/ */
const urlFor = (language: Translation) => `${site.url}${language.path}`;

/** Build ciktisindaki HTML yolundan dili bulur: en/index.html -> en */
const languageForHtml = (htmlPath: string): Translation => {
  const segment = htmlPath.replace(/^\/+/, '').split('/')[0];
  return LANGUAGES.find((l) => l.code === segment) ?? LANGUAGES[0];
};

/**
 * Acilis fotografi React render olduktan sonra kesfedilir; bu da LCP'yi
 * JS'in inip calismasina baglar. Bu eklenti build ciktisindaki hashli
 * turevleri bulup her HTML sayfasina preload olarak enjekte eder.
 * Telefon ve genis ekran ayri fotograf kullandigi icin her biri kendi
 * media kosuluyla eklenir; tarayici yalnizca birini indirir.
 *
 * order: 'post' sart -- ctx.bundle yalnizca generateBundle asamasinda dolu olur.
 */
const preloadOpening = (photos: { slug: string; media: string; sizes: string }[]): Plugin => ({
  name: 'preload-opening-photo',
  apply: 'build',
  transformIndexHtml: {
    order: 'post',
    handler(html, ctx) {
      const files = Object.keys(ctx.bundle ?? {});
      const tags = photos.flatMap(({ slug, media, sizes }) => {
        const srcSet = files
          .flatMap((fileName) => {
            // ornek: assets/acilis-960-C1Q1RNS6.avif
            const match = /([^/]+?)-(\d+)-[^/]{8}\.avif$/.exec(fileName);
            return match?.[1] === slug ? [{ width: Number(match[2]), fileName }] : [];
          })
          .sort((x, y) => x.width - y.width)
          .map(({ fileName, width }) => `/${fileName} ${width}w`)
          .join(', ');
        if (!srcSet) throw new Error(`${slug} turevleri yok. Once: npm run images`);

        return [
          {
            tag: 'link',
            attrs: {
              rel: 'preload',
              as: 'image',
              type: 'image/avif',
              media,
              imagesrcset: srcSet,
              imagesizes: sizes,
              fetchpriority: 'high',
            },
            injectTo: 'head' as const,
          },
        ];
      });
      return { html, tags };
    },
  },
});

/**
 * Sayfanin icerigini build sirasinda HTML'e yazar: JavaScript calismadan da
 * okunur, tarayicida React ayni HTML'i devralir (src/main.tsx).
 * Dil modul yuklenirken belirlendigi icin uygulama her sayfa icin ayri paketlenir.
 */
const prerender = (): Plugin => ({
  name: 'prerender',
  apply: 'build',
  transformIndexHtml: {
    order: 'post',
    async handler(html, ctx) {
      const { code, path } = languageForHtml(ctx.path);
      const outDir = resolve(__dirname, 'dist/.prerender');
      await build({
        logLevel: 'warn',
        define: { 'import.meta.env.VITE_PAGE_PATH': JSON.stringify(path) },
        build: { ssr: 'src/App.tsx', outDir, copyPublicDir: false },
      });
      // Dosya her dilde ayni adda; sorgu, Node'un onceki dili onbellekten vermesini onler.
      const { default: App } = await import(`${pathToFileURL(outDir)}/App.js?${code}`);
      await rm(outDir, { recursive: true });

      // Cloudflare HTML icindeki e-postalari gizlemek icin degistirir, React de sayfayi devralamaz.
      const body = renderToString(createElement(App)).replace(
        /<a [^>]*href="mailto:.*?<\/a>/g,
        '<!--email_off-->$&<!--/email_off-->'
      );
      const root = '<div id="root">';
      if (!html.includes(`${root}</div>`)) throw new Error(`${ctx.path} icinde bos ${root} yok`);
      return html.replace(root, () => root + body);
    },
  },
});

/** Calisma saatlerini schema.org OpeningHoursSpecification bicimine cevirir. */
const openingHoursSpecification = () =>
  site.hours.map((day, index) =>
    day.closed
      ? // Kapali gunun Google tarafindan beklenen gosterimi: acilis ve kapanis ayni an.
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: SCHEMA_WEEKDAYS[index],
          opens: '00:00',
          closes: '00:00',
        }
      : {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: SCHEMA_WEEKDAYS[index],
          opens: day.opens,
          // 24:00 (gece yarisi kapanis) schema.org bicimde 00:00 olarak yazilir.
          closes: day.closes === '24:00' ? '00:00' : day.closes,
        }
  );

/**
 * Yapisal veri notu: Google Yorumlari bilincli olarak aggregateRating veya
 * Review olarak isaretlenmiyor. Google yapisal veri politikasi baska
 * sitelerden toplanan puanlarin isaretlenmesini yasakliyor; isletme puani
 * zaten Maps verisinden Bilgi Panelinde gosteriliyor.
 */
const restaurantSchema = (language: Translation) => ({
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  // Uc dil ayni isletmeyi anlatiyor: tek @id kullanilir.
  '@id': `${site.url}/#restaurant`,
  name: site.name,
  description: language.seo.description,
  url: urlFor(language),
  inLanguage: language.htmlLang,
  telephone: site.phone.e164,
  email: site.email,
  // OG_IMAGE'daki kisiler gercek degil; Google'a isletmenin kendi fotografi verilir.
  image: [`${site.url}/avlu.jpg`],
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    addressCountry: site.address.country,
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: site.geo.latitude,
    longitude: site.geo.longitude,
  },
  hasMap: site.maps.place,
  hasMenu: `${urlFor(language)}#menu`,
  sameAs: [site.social.instagram, site.social.facebook, site.maps.place],
  foundingDate: String(site.foundingYear),
  servesCuisine: ['Cypriot', 'Turkish', 'Breakfast'],
  acceptsReservations: 'True',
  openingHoursSpecification: openingHoursSpecification(),
});

/** Arama motoru meta etiketleri, hreflang, JSON-LD, robots.txt ve sitemap.xml uretir. */
const seo = (): Plugin => ({
  name: 'seo-meta',
  transformIndexHtml: {
    order: 'pre',
    handler: (html, ctx) => {
      const language = languageForHtml(ctx.path);
      const pageUrl = urlFor(language);
      const title = language.seo.title;

      return {
        html,
        tags: [
          { tag: 'title', children: title, injectTo: 'head' },
          { tag: 'meta', attrs: { name: 'description', content: language.seo.description }, injectTo: 'head' },
          { tag: 'meta', attrs: { name: 'keywords', content: language.seo.keywords }, injectTo: 'head' },
          { tag: 'link', attrs: { rel: 'canonical', href: pageUrl }, injectTo: 'head' },

          // Tarayici ikonlari. SVG burada verilmez: tarayici onu secer, 16 pikselde sahanla yumurta birbirine
          // karisir. .ico icindeki 16 piksellik cizim buna gore hazirlanir (scripts/generate-icons.mjs).
          { tag: 'link', attrs: { rel: 'icon', sizes: '16x16 32x32 48x48', href: '/favicon.ico' }, injectTo: 'head' },
          { tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }, injectTo: 'head' },
          { tag: 'link', attrs: { rel: 'manifest', href: '/site.webmanifest' }, injectTo: 'head' },

          // hreflang: Google'a uc dilin ayni sayfanin karsiliklari oldugunu soyler.
          ...LANGUAGES.map((alternate) => ({
            tag: 'link',
            attrs: {
              rel: 'alternate',
              hreflang: alternate.htmlLang,
              href: urlFor(alternate),
            },
            injectTo: 'head' as const,
          })),
          {
            tag: 'link',
            attrs: {
              rel: 'alternate',
              hreflang: 'x-default',
              href: urlFor(LANGUAGES.find((l) => l.code === DEFAULT_LANGUAGE) ?? LANGUAGES[0]),
            },
            injectTo: 'head',
          },

          { tag: 'meta', attrs: { name: 'theme-color', content: '#35221a' }, injectTo: 'head' },
          { tag: 'meta', attrs: { name: 'author', content: site.name }, injectTo: 'head' },
          // iPhone saatleri telefon numarasi sanip baglantiya cevirir, React de sayfayi devralamaz.
          { tag: 'meta', attrs: { name: 'format-detection', content: 'telephone=no' }, injectTo: 'head' },
          {
            tag: 'meta',
            attrs: {
              name: 'geo.position',
              content: `${site.geo.latitude};${site.geo.longitude}`,
            },
            injectTo: 'head',
          },
          { tag: 'meta', attrs: { name: 'geo.placename', content: formattedAddress }, injectTo: 'head' },

          // Open Graph -- WhatsApp, Facebook ve Instagram link onizlemeleri
          { tag: 'meta', attrs: { property: 'og:type', content: 'website' }, injectTo: 'head' },
          { tag: 'meta', attrs: { property: 'og:site_name', content: site.name }, injectTo: 'head' },
          { tag: 'meta', attrs: { property: 'og:title', content: title }, injectTo: 'head' },
          { tag: 'meta', attrs: { property: 'og:description', content: language.seo.description }, injectTo: 'head' },
          { tag: 'meta', attrs: { property: 'og:url', content: pageUrl }, injectTo: 'head' },
          { tag: 'meta', attrs: { property: 'og:locale', content: language.locale }, injectTo: 'head' },
          ...LANGUAGES.filter((l) => l.code !== language.code).map((other) => ({
            tag: 'meta',
            attrs: { property: 'og:locale:alternate', content: other.locale },
            injectTo: 'head' as const,
          })),
          { tag: 'meta', attrs: { property: 'og:image', content: OG_IMAGE }, injectTo: 'head' },
          { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' }, injectTo: 'head' },
          { tag: 'meta', attrs: { property: 'og:image:height', content: '630' }, injectTo: 'head' },
          {
            tag: 'meta',
            attrs: { property: 'og:image:alt', content: `${site.name} - ${language.hero.tagline}` },
            injectTo: 'head',
          },

          // Twitter / X
          { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' }, injectTo: 'head' },
          { tag: 'meta', attrs: { name: 'twitter:title', content: title }, injectTo: 'head' },
          { tag: 'meta', attrs: { name: 'twitter:description', content: language.seo.description }, injectTo: 'head' },
          { tag: 'meta', attrs: { name: 'twitter:image', content: OG_IMAGE }, injectTo: 'head' },

          {
            tag: 'script',
            attrs: { type: 'application/ld+json' },
            children: JSON.stringify(restaurantSchema(language)),
            injectTo: 'head',
          },
        ],
      };
    },
  },
  generateBundle() {
    const today = new Date().toISOString().slice(0, 10);

    this.emitFile({
      type: 'asset',
      fileName: 'robots.txt',
      source: ['User-agent: *', 'Allow: /', '', `Sitemap: ${site.url}/sitemap.xml`, ''].join('\n'),
    });

    // Her dil ayri <url>, her biri digerlerine xhtml:link ile baglanir.
    const entries = LANGUAGES.map((language) =>
      [
        '  <url>',
        `    <loc>${urlFor(language)}</loc>`,
        ...LANGUAGES.map(
          (alternate) =>
            `    <xhtml:link rel="alternate" hreflang="${alternate.htmlLang}" href="${urlFor(alternate)}"/>`
        ),
        `    <lastmod>${today}</lastmod>`,
        '    <changefreq>monthly</changefreq>',
        `    <priority>${language.code === DEFAULT_LANGUAGE ? '1.0' : '0.8'}</priority>`,
        '  </url>',
      ].join('\n')
    );

    this.emitFile({
      type: 'asset',
      fileName: 'sitemap.xml',
      source: [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
        '        xmlns:xhtml="http://www.w3.org/1999/xhtml">',
        ...entries,
        '</urlset>',
        '',
      ].join('\n'),
    });
  },
});

export default defineConfig({
  // Alt bilgideki yil: sayfa onceden uretildigi icin tarayicinin yili degil, derlemenin yili.
  define: { __YEAR__: new Date().getFullYear() },
  plugins: [react(), seo(), preloadOpening([
      { slug: 'acilis-genis', media: `not all and ${TALL_SCENE_MEDIA}`, sizes: HERO_SIZES },
      { slug: 'acilis-yan', media: SIDE_HERO_MEDIA, sizes: HERO_SIZES },
      { slug: 'acilis-telefon', media: TALL_HERO_MEDIA, sizes: TALL_HERO_SIZES },
    ]), prerender()],
  build: {
    // Kucuk fotograflar HTML ve JS'e gomulmesin: telefonda once yazi, sonra gorulen fotograf iner.
    assetsInlineLimit: 0,
    rollupOptions: {
      // Her dil kendi HTML giris noktasi; JS ve CSS paketleri paylasilir.
      input: {
        tr: resolve(__dirname, 'index.html'),
        en: resolve(__dirname, 'en/index.html'),
        ru: resolve(__dirname, 'ru/index.html'),
      },
    },
  },
});
