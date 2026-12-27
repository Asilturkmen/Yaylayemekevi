/**
 * Yayinlanacak build'i gercek bir tarayicida acip dogrular. Uc dil, yirmi iki ekran
 * boyutu ve buyutulmus yazi ayni anda, birkac sekmede calisir. Her sayfada:
 *   - konsol hatasi, JS hatasi ve 404 var mi
 *   - butun gorseller yukleniyor mu, buyutulup bulanan var mi
 *   - genis ekranda her bolum ust cubugun altindaki tek ekrana sigiyor mu
 *   - yatay tasma var mi, ekran disinda kalan baglanti ya da dugme var mi, yazi kutusunda kesiliyor mu
 *   - masadaki adlar masaya sigiyor mu, birbirine degiyor mu, tabaklar secilecek kadar buyuk ve adlarinin tam ustunde mi
 *   - kahvaltida adi yazan yemeklerin hepsi butunuyle masanin icinde mi
 *   - sayfanin basinda ust cubugun zemini yok mu, yazisi kapidaki tabelaya degiyor mu; kaydirinca zemini doluyor mu
 *   - dik telefonda ve tablette acilis ilk ekrani dolduruyor mu (menunun kategori dugmeleri gorunmez), iki dugmesi o
 *     ekranda mi, fotograf acilisin tamamini kapliyor mu, yazinin arkasi bos mu (sayfa yok), yazi ahsapta ortali mi,
 *     kilime, masanin kenarina, sandalyeye ya da anahtara biniyor mu, arkasindaki gercek piksellerle kontrasti yetiyor mu;
 *     telefonda acilis bir ekrandan uzun mu (iki en kisa telefon disinda, GROWS), numara acilista gorunmuyor mu
 *   - sahnelerde: 900px ve ustunde yazi, dugme ve puan fotografin uzerinde ama adamin sandalyesine ve koluna varmiyor mu;
 *     son sahnede ve yan tutulan telefonda (sayfa solda) yazi, fotografin ustune oturan dolu sayfanin icinde mi,
 *     tabela, iki yuz, cay, anahtar ve kiracak ne kadrajin disinda ne sayfanin altinda mi; her boyda sahnesine sigiyor,
 *     birbirine degmiyor, son sahnenin dugmeleri alt bilginin altinda kalmiyor mu
 *   - genis ekranda (1280px ustu) son sahne ile alt bilgi tek ekrani dolduruyor mu
 *   - ust cubugun parcalari birbirine biniyor mu, marka cizimi ekran okuyucuya adini soyluyor mu
 *   - menunun uc kategorisi yerinde aciliyor mu, dugmesinin her noktasi kendi bolumunu mu aciyor, secicinin koyu
 *     parcasi secilenin altinda mi
 *   - alt bilgi ust cubukla ayni sol kenardan basliyor mu, genis ekranda son sutun sag kenara yaslaniyor mu,
 *     parcalari ust uste biniyor ya da kenardan tasiyor mu, numara her boyda yaziyor mu
 *   - sayfa ici baglantilarin hedefi var mi, butun arama baglantilari ayni numara mi
 *   - erisilebilirlik (axe-core)
 *   - sayfa acilirken icerik kayiyor mu, telefonda sayfa fazla uzun mu
 *   - dar ekranda menu ve bahcedeki kucuk resimler, genis ekranda ust cubuk baglantilari ve dil kutusu calisiyor mu
 * Ayrica telefonda, fotograflar gec gelirken menudeki baglantilar dogru yere iniyor mu,
 * eski telefonda sayfa ve menu dugmesi ise yariyor mu, tablet yan cevrilince menu kapaniyor mu, 404 sayfasindaki numara
 * sitedekiyle ayni mi.
 *
 * Kullanim:
 *   npm run build
 *   npx vite preview --port 4173 &
 *   npm run smoke                 hepsi
 *   npm run smoke -- 390x844      yalniz adi bu desene uyan denemeler, "^/en/" tek dil
 *
 * Tarayici yolu CHROME_PATH ortam degiskeni ile degistirilebilir.
 */
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import puppeteer from 'puppeteer-core';
import sharp from 'sharp';

const BROWSER =
  process.env.CHROME_PATH ||
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const BASE = process.env.SMOKE_URL || 'http://localhost:4173';
const AXE = await readFile(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');
/** Ayni anda acik sekme. Bilgisayar kullanilirken SMOKE_TABS=2 ile yavas ama hafif calisir. */
const TABS = Number(process.env.SMOKE_TABS) || 8;

/** Her dil kendi URL'inde yayinlanir. */
const PAGES = ['/', '/en/', '/ru/'];
const VIEWPORTS = [
  [320, 568],
  [320, 640],
  [360, 640],
  [375, 553],
  [390, 844],
  [395, 830],
  [430, 932],
  [768, 954],
  [768, 1024],
  [844, 390],
  [900, 700],
  [1024, 768],
  [1100, 700],
  [1180, 820],
  [1270, 574],
  [1280, 720],
  [1366, 650],
  [1440, 600],
  [1440, 900],
  [1536, 730],
  [1905, 861],
  [1920, 930],
];
/** Tarayicida varsayilan yaziyi 16 yerine 20 ya da 24 piksel yapan okuyucu. */
const LARGE_TEXT = [
  [360, 740, 24],
  [360, 740, 20],
  [390, 844, 20],
  [1100, 700, 20],
  [1440, 900, 20],
];
/**
 * Bu iki telefonda sahne yaziyla birlikte ekrana sigmaz (eni ekranin eninden kucuk cizilemez): acilis en cok bu kadar
 * piksel uzar, dugmeler ilk ekranin altina inebilir. Baska hicbir boyda olmaz.
 */
const GROWS = { '375x553': 80, '320x568': 40 };
/** Bundan basik pencerede menu ve bahce tek ekrana sigmak zorunda degil: tabaklar secilmez olurdu. */
const SHORT = 600;
/** Bundan basik pencerede son sahne en az boyunda (24rem) kalir, alt bilgiyle birlikte ekrani asabilir. */
const SHORT_END = 650;
/**
 * Sahne fotograflarinda olculen yerler, fotografin eninin ya da boyunun orani.
 * person: genis fotografta adamin dirsegi ve sandalyesi, [soldan en cok, yukaridan, asagiya kadar], kucuk bir payla.
 *         Acilista dirsek 0,403, sandalye 0,386; sonda dirsek 0,503, sandalye 0,521.
 * sign:   genis acilis fotografinda tabela, [sol, ust, sag].
 * keep:   telefon ve tablet fotografinda hep acikta duran yerler, [sol, ust, sag, alt]. Ilki tabelanin sol ustunden
 *         kadinin sacina ve dolu cay tabaginin altina kadar; acilista cayi koyan el de bunun icinde. Ikincisi acilista
 *         adamin elindeki anahtar, sonda masadaki anahtar ile pembe kiracak.
 * tall:   dik telefon ve tabletin tek parca acilisi (acilis-telefon, sahnenin ustunde 450 piksel sacak ile 1600x3290).
 *         busy: yazinin giremeyecegi yerler: sahne ve kilim. edge: masanin sol kenari, solundaki yer avludur; [soldan,
 *         yukaridan] uc nokta, kadrajdan sol altta cikar.
 */
const PHOTO = {
  hero: { sign: [0.492, 0.0935, 0.612], person: [[0.395, 0.33, 1], [0.378, 0.53, 1]], keep: [[0.215, 0.078, 0.89, 0.667], [0.17, 0.62, 0.22, 0.752]] },
  tall: {
    keep: [[0.215, 0.17, 0.89, 0.4206], [0.17, 0.4006, 0.22, 0.4568]],
    busy: [[0, 0, 1, 0.552], [0.215, 0.552, 1, 0.585]],
    edge: [[0, 0.625], [0.103, 0.574], [0.231, 0.518]],
  },
  closing: { person: [[0.495, 0.43, 0.53], [0.515, 0.52, 1]], keep: [[0.113, 0.068, 0.89, 0.643], [0.4, 0.665, 0.705, 0.797]] },
};
/**
 * Sayfanin saati. Her dilde en uzun durum yazisi gorunsun: Turkcede acik (cumartesi), oteki dillerde
 * kapali gun (pazartesi). Boylece sonuc denemenin yapildigi gune de bagli olmaz.
 */
const CLOCK = {
  '/': '2026-12-26T12:00:00+02:00',
  '/en/': '2026-12-28T12:00:00+02:00',
  '/ru/': '2026-12-28T12:00:00+02:00',
};
const SECTIONS = ['hakkimizda', 'menu', 'bahce'];
/** 390 piksel genis telefonda sayfanin en cok uzunlugu: yedi bucuk ekran (DESIGN.md, "Uzunluk siniri"). */
const MAX_PHONE_LENGTH = 7.5 * 664;

const browser = await puppeteer.launch({ executablePath: BROWSER, headless: true });

/** Her sayfa kendi penceresinde: ayni pencerede arkada kalan sekme cizilmez ve bekler. */
const openPage = async () => (await browser.createBrowserContext()).newPage();

const setClock = (page, time) =>
  page.evaluateOnNewDocument((ahead) => {
    const RealDate = Date;
    window.Date = class extends RealDate {
      constructor(...args) {
        super(...(args.length ? args : [RealDate.now() + ahead]));
      }
      static now() {
        return RealDate.now() + ahead;
      }
    };
  }, Date.parse(time) - Date.now());

const inspect = (short, end, grows) => {
  const width = document.documentElement.clientWidth;
  const problems = [];
  const label = (el) => `<${el.tagName.toLowerCase()}> ${(el.ariaLabel || el.textContent).trim().slice(0, 40)}`;

  if (!document.querySelector('h1')?.textContent.trim()) problems.push('h1 yok, sayfa render olmamis olabilir');
  if (document.documentElement.scrollWidth > width)
    problems.push(`yatay tasma: ${document.documentElement.scrollWidth}px > ${width}px`);

  // .scene tasmayi gizledigi icin scrollWidth yetmez; yana kaydirilan bahce disinda her ogeye ayri bakilir.
  for (const el of document.querySelectorAll('a, button, summary, h1, h2, h3, p, li')) {
    const { left, right, width: w } = el.getBoundingClientRect();
    if (w > 0 && !el.closest('.skip, .garden') && (left < -0.5 || right > width + 0.5))
      problems.push(`ekran disinda: ${label(el)} (${Math.round(left)}..${Math.round(right)})`);
  }

  // Uzun bir sozcuk kartin ya da dugmenin kenarinda kesilebilir.
  for (const el of document.querySelectorAll('a, button, label, p, span, strong, h1, h2, h3'))
    if (el.clientWidth > 0 && el.scrollWidth > el.clientWidth + 1 && !el.closest('.skip'))
      problems.push(`yazi kutusuna sigmiyor: ${label(el)} (${el.scrollWidth} > ${el.clientWidth})`);

  // Masadaki adlar: masa tasani gizler, sigmayan ad sessizce kaybolur; yan yana iki ad da tek ad gibi okunmasin.
  const names = [...document.querySelectorAll('.plates span')].flatMap((el) => {
    const range = document.createRange();
    range.selectNodeContents(el);
    const box = range.getBoundingClientRect();
    return box.width > 0 ? [{ el, box }] : [];
  });
  for (const { el, box } of names) {
    const table = el.closest('.table').getBoundingClientRect();
    if (box.left < table.left + 2 || box.right > table.right - 2 || box.bottom > table.bottom - 2)
      problems.push(`ad masadan tasiyor: ${label(el)}`);
    const near = names.find(({ el: other, box: b }) => other !== el && b.left >= box.left && b.left < box.right + 6 && b.top < box.bottom - 2 && b.bottom > box.top + 2);
    if (near) problems.push(`iki ad bitisik: ${label(el)} / ${label(near.el)}`);
    const plate = el.previousElementSibling.getBoundingClientRect();
    if (plate.height < 40) problems.push(`tabak secilmiyor: ${label(el)} (${Math.round(plate.height)}px)`);
    const aside = (plate.left + plate.right - box.left - box.right) / 2;
    if (Math.abs(aside) > 3) problems.push(`tabak adinin ustunde ortali degil: ${label(el)} (${Math.round(aside)}px)`);
  }

  // Sofrada adi yazan yemek butundur: fotografin dolu pikselleri, donmus haliyle, masanin icinde kalir.
  for (const image of document.querySelectorAll('.spread li img')) {
    if (!image.checkVisibility() || !image.naturalWidth) continue;
    const canvas = document.createElement('canvas');
    canvas.width = 200;
    canvas.height = Math.round((200 * image.naturalHeight) / image.naturalWidth);
    const context = canvas.getContext('2d', { willReadFrequently: true });
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
    const table = image.closest('.table').getBoundingClientRect();
    const box = image.getBoundingClientRect();
    const turn = (parseFloat(getComputedStyle(image).rotate) * Math.PI) / 180 || 0;
    let inside = Infinity;
    for (let y = 0; y < canvas.height; y += 1)
      for (let x = 0; x < canvas.width; x += 1)
        if (pixels[(y * canvas.width + x) * 4 + 3] > 128) {
          const dx = ((x + 0.5) / canvas.width - 0.5) * image.offsetWidth;
          const dy = ((y + 0.5) / canvas.height - 0.5) * image.offsetHeight;
          const px = (box.left + box.right) / 2 + dx * Math.cos(turn) - dy * Math.sin(turn);
          const py = (box.top + box.bottom) / 2 + dx * Math.sin(turn) + dy * Math.cos(turn);
          inside = Math.min(inside, px - table.left, table.right - px, py - table.top, table.bottom - py);
        }
    if (inside < 0.5) problems.push(`yemek masanin kenarinda kesiliyor: ${image.closest('li').textContent} (${Math.round(inside)}px)`);
  }

  const { bottom: bar } = document.querySelector('.header').getBoundingClientRect();
  const heading = document.querySelector('h1').getBoundingClientRect().top + scrollY;
  if (heading < bar) problems.push(`baslik ust cubuga biniyor: ${Math.round(heading)} < ${Math.round(bar)}`);

  // Telefonda ve tablette acilisin dugmeleri ilk ekranda (style.css, .scene-hero). Buyutulmus yazida asagi inebilir.
  const phone = innerWidth < 600;
  const normalText = getComputedStyle(document.documentElement).fontSize === (matchMedia('(min-width: 100em)').matches ? '18px' : '16px');
  // Fotografin yazi ustunde durdugu duzen (style.css, 56.25em).
  const beside = matchMedia('(min-width: 56.25em)').matches;
  // Yan tutulan telefon: yazi ve dugmeler solda, fotograf saginda (style.css, 30em).
  const sideways = !beside && matchMedia('(min-width: 600px) and (max-height: 30em)').matches;
  if (!beside) {
    const hero = document.querySelector('.scene-hero');
    const bottom = (el) => Math.round(el.getBoundingClientRect().bottom + scrollY);
    const text = hero.querySelector('.scene-text').getBoundingClientRect();
    const buttons = Math.max(...[...hero.querySelectorAll('.button')].map(bottom));
    if (!sideways) {
      // Menunun kategori dugmeleri ilk ekranda gorunmez: ziyaretci hala acilistadir.
      const menu = Math.round(document.querySelector('.categories').getBoundingClientRect().top + scrollY);
      if (bottom(hero) < innerHeight || menu < innerHeight) problems.push(`acilis ekrani doldurmuyor, altindan menu gorunuyor: ${bottom(hero)} / ${menu} < ${innerHeight}`);
      // Yazi, kilim ile ekranin alti arasindaki ahsapta ortalanir; alttaki pay biraz fazladir.
      const above = Math.round(hero.querySelector('h1').getBoundingClientRect().top - text.top);
      const below = bottom(hero) - buttons;
      if (Math.max(above, below) > 75 || Math.abs(above - below) > 0.65 * parseFloat(getComputedStyle(document.documentElement).fontSize)) problems.push(`acilista yazinin ustu ya da alti bos: ${above}px / ${below}px`);
    }
    if (normalText) {
      const extra = grows[`${innerWidth}x${innerHeight}`] ?? 0;
      if (phone && bottom(hero) > innerHeight + extra + 1) problems.push(`acilis telefonda bir ekrandan uzun: ${bottom(hero)} > ${innerHeight}`);
      if (buttons > innerHeight + extra) problems.push(`acilistaki dugmeler ilk ekranda degil: ${buttons} > ${innerHeight}`);
    }
  }
  if ((phone || sideways) && document.querySelector('.scene-hero .fact').checkVisibility()) problems.push('numara telefonda acilista da gorunuyor');
  if (!document.querySelector('.footer .fact').checkVisibility()) problems.push('numara alt bilgide yazmiyor');

  // Ust cubuk hep duruyor: marka, baglantilar ve dugmeler birbirine binmez, ekrana sigar.
  const overlaps = (items, where) =>
    items.forEach(({ el, box: a }, i) => {
      const hit = items.slice(i + 1).find(({ box: b }) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1);
      if (hit) problems.push(`${where} ust uste: ${label(el)} / ${label(hit.el)}`);
    });
  const boxed = (selector) => [...document.querySelectorAll(selector)].filter((el) => el.checkVisibility()).map((el) => ({ el, box: el.getBoundingClientRect() }));
  overlaps(boxed('.header > .brand, .header > .links a, .language-menu > summary, .header .book, .header-end > .menu-button'), 'ust cubukta');
  for (const sign of document.querySelectorAll('.sign-name'))
    if (sign.getAttribute('aria-label') !== 'Yayla Yemek Evi') problems.push('marka ciziminin adi yanlis: ' + sign.getAttribute('aria-label'));

  // Sahnenin yazisi kendi sahnesine sigar. Genis duzende fotografin uzerindedir ama adama varmaz;
  // son sahnede ve yan tutulan telefonda fotografin ustune oturan dolu sayfanin icindedir; dik telefonun ve tabletin
  // acilisinda masanin bos ahsabindadir, kilime ve masanin kenarina degmez.
  for (const scene of document.querySelectorAll('.scene')) {
    const opening = scene.classList.contains('scene-hero');
    const single = opening && !beside && !sideways;
    const limits = single ? PHOTO.tall : opening ? PHOTO.hero : PHOTO.closing;
    const image = scene.querySelector('.scene-photo');
    if (opening && !beside && !image.currentSrc.includes(single ? '/acilis-telefon-' : '/acilis-yan-')) problems.push('acilista yanlis fotograf: ' + image.currentSrc.split('/').pop());
    const [outer, photo, frame, sheet] = [scene, image, scene.querySelector('picture'), scene.querySelector('.scene-text')].map((part) => part.getBoundingClientRect());
    // object-fit: cover ile fotograf kutusundan genis cizilebilir, soldan kesilir (object-position).
    const drawn = Math.max(photo.width, (photo.height * image.naturalWidth) / image.naturalHeight);
    const tall = Math.max(photo.height, (photo.width * image.naturalHeight) / image.naturalWidth);
    const [x, y] = getComputedStyle(image).objectPosition.split(' ').map((value) => parseFloat(value) / 100);
    const start = photo.left + (photo.width - drawn) * x;
    const from = (share) => photo.top + (photo.height - tall) * y + share * tall;
    for (const { el } of boxed('.scene h1 span, .scene h2 span, .scene .lead, .scene .button, .scene .rating, .scene .fact').filter(({ el }) => scene.contains(el))) {
      // Dugmede kutunun kendisi, yazida satirlarin vardigi yer.
      const range = document.createRange();
      range.selectNodeContents(el);
      const { top, bottom, right } = (el.matches('a') ? el : range).getBoundingClientRect();
      if (top < outer.top - 0.5 || bottom > outer.bottom + 0.5) problems.push(`yazi sahnesine sigmiyor: ${label(el)} (${Math.round(Math.max(outer.top - top, bottom - outer.bottom))}px)`);
      const reach = (right - start) / drawn;
      const hit = beside && limits.person.find(([most, above, below]) => reach > most && bottom > from(above) && top < from(below));
      if (hit) problems.push(`yazi fotograftaki adama variyor: ${label(el)} (${reach.toFixed(3)} > ${hit[0]})`);
      const over = top < sheet.top - 0.5 || bottom > sheet.bottom + 0.5 || right > sheet.right + 0.5;
      if (!beside && over) problems.push(`yazi ya da dugme fotografin ustune biniyor: ${label(el)}`);
      if (single) {
        const { left } = (el.matches('a') ? el : range).getBoundingClientRect();
        const [a, b] = [(left - start) / drawn, (right - start) / drawn];
        // Masanin kenari yazinin sol ucunda hangi yukseklikte: yazi onun altinda baslar.
        const next = limits.edge.findIndex(([x]) => x >= a);
        const [[x0, y0], [x1, y1]] = next > 0 ? [limits.edge[next - 1], limits.edge[next]] : [[0, 0], [1, 0]];
        const beyond = top < from(y0 + ((a - x0) / (x1 - x0)) * (y1 - y0));
        if (beyond || limits.busy.some(([l, t, r, u]) => b > l && a < r && bottom > from(t) && top < from(u))) problems.push(`yazi ya da dugme kilime, sahneye ya da masanin kenarina biniyor: ${label(el)}`);
      }
      if (scene.matches('.scene-closing') && bottom > document.querySelector('.footer').getBoundingClientRect().top) problems.push(`yazi ya da dugme alt bilginin altinda: ${label(el)}`);
    }
    if (!beside) {
      // Acikta kalan yer: cerceve eksi yazinin sayfasi. Sayfa fotografin ustune gercekten oturur ve arkasini gostermez.
      const seen = { left: Math.max(frame.left, photo.left, sideways ? sheet.right : 0), top: Math.max(frame.top, photo.top), right: Math.min(frame.right, photo.right), bottom: Math.min(frame.bottom, photo.bottom, sideways || single ? Infinity : sheet.top) };
      const ground = getComputedStyle(scene.querySelector('.scene-text')).backgroundColor;
      if (single) {
        // Tek parca: fotograf acilisin dort kenarina da varir, yazinin arkasinda sayfa ya da kutu yoktur.
        // Buyutulmus yazida acilis fotograftan uzundur: masanin aynasi (picture::after) altina kadar surer.
        const more = getComputedStyle(scene.querySelector('picture'), '::after').backgroundImage !== 'none';
        const short = Math.max(seen.left - outer.left, seen.top - outer.top, outer.right - seen.right, more ? 0 : outer.bottom - seen.bottom);
        if (short > 0.5) problems.push(`fotograf acilisin tamamini kaplamiyor: ${Math.round(short)}px`);
        if (ground !== 'rgba(0, 0, 0, 0)') problems.push('acilista yazinin arkasinda sayfa var');
      } else if (sideways ? sheet.right < frame.left + 8 : sheet.top > frame.bottom - 8) problems.push('yazinin sayfasi fotografin ustune oturmuyor');
      if (!single && !/^rgb\(/.test(ground)) problems.push('yazinin sayfasi dolu degil');
      for (const [left, above, right, below] of normalText ? limits.keep : limits.keep.slice(0, 1)) {
        const lost = Math.max(seen.left - start - left * drawn, seen.top - from(above), start + right * drawn - seen.right, from(below) - seen.bottom);
        if (lost > 1) problems.push(`tabela, yuzler, cay, anahtar ya da kiracak acikta degil: ${Math.round(lost)}px`);
      }
    }
    overlaps(boxed('.scene-words, .scene .button, .scene .rating, .scene .fact').filter(({ el }) => scene.contains(el)), 'sahnede');
  }

  // Sayfanin sonu: son sahne ile alt bilgi ust cubugun altindaki ekrana birlikte sigar ve onu doldurur (style.css, 80em).
  // Alcak pencereden yuksek ve dar olanda sahne enine gore boylanir (51vw).
  if (matchMedia('(min-width: 80em)').matches && innerHeight >= end) {
    // Alt bilgi, yuvarlak ust koseleriyle fotografin ustune oturur: boy sahnenin basindan alt bilginin sonuna olculur.
    const tall = bar + document.querySelector('.footer').getBoundingClientRect().bottom - document.querySelector('.scene-closing').getBoundingClientRect().top;
    if (tall > innerHeight + 1 || tall < Math.min(innerHeight, 0.51 * innerWidth) - 16)
      problems.push(`son sahne ve alt bilgi tek ekrani tutmuyor: ${Math.round(tall)} / ${innerHeight}`);
  }

  // Bolumlerin ust cubukta yazdigi duzen (style.css, 68.75em).
  const wide = matchMedia('(min-width: 68.75em)').matches;

  // Genis ekranda bolum bolum bakilir: baglantiyla gelince hepsi tek ekranda gorunsun.
  if (wide && innerHeight >= short)
    for (const section of document.querySelectorAll('section[id]')) {
      const { top } = section.getBoundingClientRect();
      const content = [...section.querySelectorAll('p, a, label, li, figure')].filter((el) => el.checkVisibility());
      const needed = Math.max(...content.map((el) => el.getBoundingClientRect().bottom)) - top;
      if (needed > innerHeight - bar + 1) problems.push(`${section.id} tek ekrana sigmiyor: ${Math.round(needed)} > ${Math.round(innerHeight - bar)}`);
    }

  // Alt bilgi ust cubugun sol kenarindan baslar, tablet ve ustunde son sutunu ile gelistiren sag kenarda biter
  // (style.css, 43em). Hicbir parcasi kenardan tasmaz, birbirine binmez.
  const edge = parseFloat(getComputedStyle(document.querySelector('.header')).paddingLeft);
  const box = (selector) => document.querySelector(selector).getBoundingClientRect();
  for (const part of ['.footer .brand', '.footer .links a', '.footer-end'])
    if (part !== '.footer .links a' || matchMedia('(max-width: 42.99em)').matches) {
      const off = box(part).left - box('.header > .brand').left;
      if (Math.abs(off) > 1.5) problems.push(`alt bilgi sol kenara yaslanmiyor: ${part} (${Math.round(off)}px)`);
    }
  if (matchMedia('(min-width: 43em)').matches)
    for (const part of ['.footer-accounts', '.footer .credit']) {
      const off = width - edge - box(part).right;
      if (Math.abs(off) > 1.5) problems.push(`alt bilgi sag kenara yaslanmiyor: ${part} (${Math.round(off)}px)`);
    }
  const footer = boxed('.footer a, .footer p');
  for (const { el, box: b } of footer)
    if (b.left < edge - 1.5 || b.right > width - edge + 1.5) problems.push(`alt bilgide kenardan tasiyor: ${label(el)} (${Math.round(b.left)}..${Math.round(b.right)})`);
  overlaps(footer, 'alt bilgide');

  for (const link of document.querySelectorAll('a[href^="#"]'))
    if (!document.getElementById(link.hash.slice(1))) problems.push(`hedefi olmayan baglanti: ${label(link)} (${link.hash})`);
  const numbers = [...document.querySelectorAll('a[href^="tel:"]')].map((el) => el.href);
  if (numbers.length < 3 || new Set(numbers).size !== 1) problems.push(`arama baglantilari: ${numbers.join(', ') || 'yok'}`);

  for (const image of document.images) {
    if (!(image.complete && image.naturalWidth > 0)) problems.push('yuklenmeyen gorsel: ' + image.alt);
    // Tarayicinin sectigi dosyanin eni adinda yazar; kapladigi yer ondan buyukse fotograf yumusak gorunur.
    // Telefonun yogun ekraninda bu goze carpmaz, sinir orada genistir.
    const file = Number(/-(\d+)-[\w-]{8}\.\w+$/.exec(image.currentSrc)?.[1]);
    // Fotografin kendi boyu: donuk duran esyanin (sofra) cevreleyen kutusu ondan buyuktur.
    const { offsetWidth: w, offsetHeight: h } = image;
    const fit = getComputedStyle(image).objectFit === 'contain' ? Math.min : Math.max;
    const scale = (fit(w, h * (image.naturalWidth / image.naturalHeight)) * devicePixelRatio) / file;
    if (scale > (devicePixelRatio > 1 ? 1.35 : 1.1)) problems.push(`buyutulen fotograf: ${image.currentSrc.split('/').pop()} (${scale.toFixed(2)} kat)`);
  }
  return problems;
};

/**
 * Sayfanin basinda ust cubuk fotografin parcasidir: zemini yoktur, yazisi kapidaki tabelaya degmez (en az 5px).
 * Yan tutulan telefonda cubuk doludur, fotograf onun altinda baslar.
 */
const signBelowBar = () => {
  const header = document.querySelector('.header');
  const solid = getComputedStyle(header, '::before').opacity === '1';
  const behind = document.querySelector('.scene-hero').getBoundingClientRect().top < header.offsetHeight;
  if (solid === behind) return ['sayfanin basinda ust cubugun zemini ' + (solid ? 'var, fotograftan ayri duruyor' : 'yok, arkasinda fotograf da yok')];
  if (solid) return [];
  const image = document.querySelector('.scene-hero .scene-photo');
  const photo = image.getBoundingClientRect();
  const drawn = Math.max(photo.width, (photo.height * image.naturalWidth) / image.naturalHeight);
  const tall = Math.max(photo.height, (photo.width * image.naturalHeight) / image.naturalWidth);
  const [x, y] = getComputedStyle(image).objectPosition.split(' ').map((value) => parseFloat(value) / 100);
  // Telefonda satirin tamami tabelanin ustundedir.
  const [left, top, right] = matchMedia('(min-width: 56.25em)').matches ? window.PHOTO.hero.sign : [0, window.PHOTO.tall.keep[0][1], 1];
  const start = photo.left + (photo.width - drawn) * x;
  const sign = photo.top + (photo.height - tall) * y + top * tall;
  return [...header.querySelectorAll(':scope > .brand, :scope > .links a, .language-menu > summary, .book')].flatMap((el) => {
    if (!el.checkVisibility()) return [];
    // Baglantinin dokunma kutusu yazisindan yuksek: yazinin kendisi olculur.
    const range = document.createRange();
    range.selectNodeContents(el);
    const box = (el.matches('.links a') ? range : el).getBoundingClientRect();
    const gap = Math.round(sign - box.bottom);
    return box.right > start + left * drawn && box.left < start + right * drawn && gap < 5 ? [`ust cubuk tabelaya degiyor: ${el.textContent.trim() || 'marka'} (arada ${gap}px)`] : [];
  });
};

/** Kaydirinca ust cubuk ekranin tepesinde, dolu zeminiyle durur. */
const solidWhenScrolled = async (page) => {
  await page.evaluate(() => scrollTo({ top: 400, behavior: 'instant' }));
  const solid = await page
    .waitForFunction(() => {
      const header = document.querySelector('.header');
      return getComputedStyle(header, '::before').opacity === '1' && Math.abs(header.getBoundingClientRect().top) < 0.5;
    }, { timeout: 3000 })
    .then(() => true, () => false);
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  return solid ? [] : ['kaydirinca ust cubugun zemini dolmuyor'];
};

/**
 * Dik telefon ve tablette acilisin yazisi dogrudan fotografin ustunde: kontrast, yazi gizlenip arkasinda cizilen
 * piksellerden olculur (axe fotografi gormez). Her satirda en kotu piksel sayilir; baslik 3, digerleri 4,5.
 */
const textOnPhoto = async (page, section) => {
  const lines = await page.evaluate((section) => {
    if (section === '.scene-hero' && matchMedia('(min-width: 56.25em), (min-width: 600px) and (max-height: 30em)').matches) return [];
    const hero = document.querySelector(section);
    // Yumusak kayma surerken olculurse yazi ile goruntu ayri yerde kalir.
    scrollTo({ top: Math.max(0, hero.getBoundingClientRect().bottom + scrollY - innerHeight), behavior: 'instant' });
    const found = [...hero.querySelectorAll('h1 span, h2, .promise > *, .lead, .fact')].filter((el) => el.checkVisibility()).flatMap((el) => {
      const range = document.createRange();
      range.selectNodeContents(el);
      const color = getComputedStyle(el).color.match(/\d+/g).slice(0, 3).map(Number);
      // Bolum ekrandan uzunsa ustu cubugun altinda kalir, orada fotograf gorunmez.
      const under = document.querySelector('.header').getBoundingClientRect().bottom;
      return [...range.getClientRects()].filter(({ width, y }) => width > 4 && (section === '.scene-hero' || y >= under)).map(({ x, y, width, height }) => ({ name: el.textContent.trim().slice(0, 30), least: el.closest('h1, h2, .promise') ? 3 : 4.5, color, x, y, width, height }));
    });
    hero.querySelector(':scope > div').style.visibility = 'hidden';
    return found;
  }, section);
  if (!lines.length) return [];
  const { data, info } = await sharp(await page.screenshot({ captureBeyondViewport: false })).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  await page.evaluate((section) => {
    document.querySelector(section).querySelector(':scope > div').style.visibility = '';
    scrollTo({ top: 0, behavior: 'instant' });
  }, section);
  const scale = info.width / page.viewport().width;
  const light = (rgb) => rgb.map((v) => v / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
  return lines.flatMap(({ name, least, color, x, y, width, height }) => {
    const ink = light(color);
    let worst = Infinity;
    for (let row = Math.round(y * scale); row < Math.min(info.height, (y + height) * scale); row += 1)
      for (let column = Math.round(x * scale); column < Math.min(info.width, (x + width) * scale); column += 1) {
        const at = (row * info.width + column) * 3;
        const ground = light([data[at], data[at + 1], data[at + 2]]);
        worst = Math.min(worst, (Math.max(ink, ground) + 0.05) / (Math.min(ink, ground) + 0.05));
      }
    if (process.env.CONTRAST) console.log(`${page.url()} ${page.viewport().width}x${page.viewport().height} ${name}: ${worst.toFixed(2)}`);
    return worst < least ? [`yazi fotografin ustunde okunmuyor: ${name} (${worst.toFixed(2)} < ${least})`] : [];
  });
};

/** Bolum, hep gorunen ust cubugun hemen altina geldi mi. Son bolum alcaksa sayfanin sonunda, onun altinda durur. */
const arrives = (page, id) =>
  page
    .waitForFunction(
      (id) => {
        const below = document.getElementById(id).getBoundingClientRect().top - document.querySelector('.header').getBoundingClientRect().bottom;
        const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
        return Math.abs(below) < 2 || (atEnd && below > 0);
      },
      { timeout: 5000 },
      id
    )
    .then(() => true, () => false);

/** Kategori dugmelerinin her noktasi kendi dugmesine mi ait: ustunde duran gorunmez bir oge dokunmayi calabilir. */
const stolenTaps = () =>
  [...document.querySelectorAll('.categories > label')].flatMap((label) => {
    const { left, right, top, bottom } = label.getBoundingClientRect();
    for (let y = top + 4; y < bottom - 4; y += 6)
      for (let x = left + 6; x < right - 6; x += 6)
        if (y > 0 && y < innerHeight && !label.contains(document.elementFromPoint(x, y))) return [`"${label.textContent}" dugmesine dokunmayi baska bir oge aliyor`];
    return [];
  });

/**
 * Secili kategorinin koyulugu kayan ayri bir parcadir (.categories::after): dugmenin ust kenarinin hemen
 * icindeki piksel parcanin renginde olmali, yani parca secilenin altinda durmali.
 */
const thumbUnder = async (page, label) => {
  await page.evaluate(() => Promise.all(document.getAnimations().map((animation) => animation.finished)));
  // Ekran goruntusunun kesiti sayfaya gore olculur, kutunun yeri ekrana gore.
  const { x, y } = await label.evaluate((el) => {
    const { left, top, width } = el.getBoundingClientRect();
    return { x: Math.round(left + width / 2 + scrollX), y: Math.ceil(top + scrollY) + 2 };
  });
  // Ekranin disini cekmek pencereyi bir an 1x1 yapar: yan telefonda duzen degisir, sayfa kayar, yanlis yer olculurdu.
  const shot = await page.screenshot({ clip: { x, y, width: 1, height: 1 }, captureBeyondViewport: false });
  const pixel = [...(await sharp(shot).removeAlpha().raw().toBuffer()).subarray(0, 3)];
  const wanted = await page.$eval('.categories', (el) => getComputedStyle(el, '::after').backgroundColor.match(/\d+/g).slice(0, 3).map(Number));
  return pixel.every((value, i) => Math.abs(value - wanted[i]) <= 4);
};

/** Fotograflar yarim saniye gecikirse de menudeki baglanti dogru yere iner mi. */
const checkLink = async (id) => {
  const page = await openPage();
  await page.setCacheEnabled(false);
  await page.setRequestInterception(true);
  page.on('request', (request) => setTimeout(() => request.continue(), request.resourceType() === 'image' ? 500 : 0));
  await page.setViewport({ width: 390, height: 844 });
  await page.goto(BASE, { waitUntil: 'load', timeout: 30000 });
  await page.click('.header .menu-button');
  await page.click(`dialog a[href="#${id}"]`);
  await page.waitForNetworkIdle({ idleTime: 600, timeout: 15000 });
  const problems = (await arrives(page, id)) ? [] : ['baglanti bolumun basina goturmedi'];
  await page.browserContext().close();
  return problems;
};

/**
 * Eski telefon. showModal yoksa (iOS 15.4 oncesi) menu dugmesi, ayni baglantilarin durdugu alt bilgiye goturur.
 * broken: kod yarida hata verir. Sayfa bosalmaz, hazir HTML kalir ve onunla da ayni isler yapilir.
 */
const checkOldPhone = async (broken) => {
  const page = await openPage();
  await page.evaluateOnNewDocument((broken) => {
    delete HTMLDialogElement.prototype.showModal;
    delete HTMLDialogElement.prototype.close;
    delete MediaQueryList.prototype.addEventListener;
    if (broken) delete window.IntersectionObserver;
  }, broken);
  await page.setViewport({ width: 375, height: 667 });
  await page.goto(BASE, { waitUntil: 'load', timeout: 30000 });
  const problems = [];
  await page.click('.categories > label:last-of-type');
  if (!(await page.$$eval('.category', (all) => all.at(-1).checkVisibility()))) problems.push('kategori acilmadi');
  await page.click('.header .menu-button');
  const arrived = await page
    .waitForFunction(() => innerHeight + scrollY >= document.documentElement.scrollHeight - 2, { timeout: 5000 })
    .then(() => true, () => false);
  if (!arrived) problems.push('menu dugmesi alt bilgiye goturmedi');
  // Cubugun zemini kendi ::before katmaninda (style.css, .header::before).
  const unreadable = await page.$eval('.header', (bar) => bar.getBoundingClientRect().bottom > 0 && getComputedStyle(bar, '::before').opacity === '0');
  if (unreadable) problems.push('saydam ust cubuk sayfanin yazisina biniyor');
  await page.browserContext().close();
  return problems;
};

/**
 * Menu acikken tablet yan cevrilirse menu kapanir. Genis duzene baska yoldan gecilirse (yazi kucultulur, pencere
 * ayni kalir) kapatma dugmesi gorunur kalir. Ikisinde de sayfa kilitlenmez.
 */
const checkRotation = async () => {
  const page = await openPage();
  await page.setViewport({ width: 820, height: 1180 });
  await page.goto(BASE, { waitUntil: 'load', timeout: 30000 });
  await page.click('.header .menu-button');
  await page.waitForSelector('dialog[open]', { timeout: 3000 });
  await page.setViewport({ width: 1180, height: 820 });
  const closed = await page.waitForFunction(() => !document.querySelector('dialog[open]'), { timeout: 3000 }).then(() => true, () => false);
  const problems = closed ? [] : ['menu acik kaldi'];

  const settings = await page.createCDPSession();
  await settings.send('Page.setFontSizes', { fontSizes: { standard: LARGE_TEXT[1][2] } });
  await page.click('.header .menu-button');
  await settings.send('Page.setFontSizes', { fontSizes: { standard: 16 } });
  const stuck = await page.evaluate(() => document.querySelector('dialog[open]') && !document.querySelector('dialog .menu-button').checkVisibility());
  if (stuck) problems.push('genis duzende acik kalan menunun kapatma dugmesi yok');
  await page.browserContext().close();
  return problems;
};

const check = async (path, width, height, textSize) => {
  const page = await openPage();
  const problems = [];
  page.on('pageerror', (e) => problems.push('JS hatasi: ' + e.message));
  page.on('console', (m) => {
    if (m.type() === 'error' && (m.location().url ?? '').startsWith(BASE)) problems.push('konsol: ' + m.text());
  });
  page.on('response', (r) => r.status() >= 400 && r.url().startsWith(BASE) && problems.push(`${r.status()}: ${r.url()}`));

  await page.evaluateOnNewDocument((photo) => {
    window.PHOTO = photo;
    window.shift = 0;
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.shift += entry.value;
    }).observe({ type: 'layout-shift', buffered: true });
  }, PHOTO);
  await setClock(page, CLOCK[path]);
  // Akici kaydirmayi 1440 ve checkLink dener, digerleri beklemesin.
  if (width !== 1440) await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  if (textSize) await (await page.createCDPSession()).send('Page.setFontSizes', { fontSizes: { standard: textSize } });
  // Telefon ekranlari en az iki kat yogun: tarayici da ona gore dosya secer.
  await page.setViewport({ width, height, deviceScaleFactor: width < 600 ? 2 : 1 });
  await page.goto(BASE + path, { waitUntil: 'load', timeout: 30000 });
  const shift = await page.evaluate(() => document.fonts.ready.then(() => window.shift));
  if (shift > 0.1) problems.push(`sayfa acilirken kayiyor: ${shift.toFixed(2)}`);
  await page.evaluate(async () => {
    document.querySelectorAll('img').forEach((image) => (image.loading = 'eager'));
    await Promise.all([
      document.fonts.ready,
      ...[...document.images].map((image) => image.complete || new Promise((done) => (image.onload = image.onerror = done))),
    ]);
  });
  problems.push(...(await page.evaluate(signBelowBar)));
  problems.push(...(await solidWhenScrolled(page)));
  problems.push(...(await textOnPhoto(page, '.scene-hero')), ...(await textOnPhoto(page, '.about')));
  const length = await page.evaluate(() => document.documentElement.scrollHeight);
  if (width === 390 && !textSize && length > MAX_PHONE_LENGTH) problems.push(`sayfa fazla uzun: ${length} > ${MAX_PHONE_LENGTH}`);

  // Her kategori kendi dugmesiyle, yerinde acilir; sayfa kaymaz.
  for (const label of (await page.$$('.categories > label')).reverse()) {
    await label.scrollIntoView();
    const before = await label.boundingBox();
    problems.push(...(await page.evaluate(stolenTaps)));
    await label.hover();
    if (await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)) problems.push('kategorinin ustune gelince sayfa yana tasiyor');
    await label.click();
    const open = await page.$$eval('.category > .table', (all) => all.flatMap((el, index) => (el.checkVisibility() ? [index] : [])));
    const own = await label.evaluate((el) => [...document.querySelectorAll('.categories > label')].indexOf(el));
    const name = await label.evaluate((el) => el.textContent.trim());
    if (open.join() !== String(own)) problems.push(`"${name}" acilmadi`);
    if (Math.abs((await label.boundingBox()).y - before.y) > 1) problems.push(`"${name}" acilinca sayfa kaydi`);
    if (!(await thumbUnder(page, label))) problems.push(`"${name}" secili ama koyu parca altinda degil`);
    problems.push(...(await page.evaluate(inspect, SHORT, SHORT_END, GROWS)).map((p) => `${name}: ${p}`));
  }

  // Icerik belirirken yazi yari saydamdir, kontrast yanlis olculur.
  await page.evaluate(() => Promise.all(document.getAnimations().map((animation) => animation.finished)));
  // axe sozde ogeyi gormez: kontrasti, altindaki parcanin rengi dugmeye verilmis gibi olcer (yerini thumbUnder dogruladi).
  const painted = await page.addStyleTag({
    content: `.categories > :checked + label { background: ${await page.$eval('.categories', (el) => getComputedStyle(el, '::after').backgroundColor)} !important; transition: none !important; }`,
  });
  await page.evaluate(AXE);
  const violations = await page.evaluate(async () => {
    const { violations } = await window.axe.run();
    return violations.map((v) => `erisilebilirlik: ${v.id} -> ${v.nodes.map((n) => n.target).join(', ')}`);
  });
  problems.push(...violations);
  await painted.evaluate((style) => style.remove());

  if (await page.$eval('.header .menu-button', (button) => button.offsetWidth > 0)) {
    await page.click('.header .menu-button');
    if (!(await page.$('dialog[open]'))) problems.push('menu acilmadi');
    problems.push(...(await page.evaluate(inspect, SHORT, SHORT_END, GROWS)).map((p) => 'menu acikken ' + p));
    await page.click('dialog nav a:last-child');
    if (await page.$('dialog[open]')) problems.push('menu baglantiya basinca kapanmadi');
    if (!(await arrives(page, SECTIONS.at(-1)))) problems.push('menudeki son baglanti bolume goturmedi');
    // Telefonda bahcenin altinda kucuk resimler durur; ikincisi ikinci fotografi getirir.
    if (await page.$eval('.garden-thumbs a:nth-child(2)', (thumb) => thumb.offsetWidth > 0)) {
      await page.click('.garden-thumbs a:nth-child(2)');
      const moved = await page
        .waitForFunction(() => document.querySelector('.garden').scrollLeft > 200, { timeout: 3000 })
        .then(() => true, () => false);
      if (!moved) problems.push('bahcedeki kucuk resim kendi fotografina goturmedi');
    }
  } else {
    for (const id of SECTIONS) {
      await page.click(`.header a[href="#${id}"]`);
      if (!(await arrives(page, id))) problems.push(`ust cubuktaki baglanti bolume goturmedi: ${id}`);
    }
    const languages = () => page.$$eval('.language-menu a', (links) => links.filter((link) => link.checkVisibility()).length);
    await page.click('.language-menu summary');
    if ((await languages()) !== PAGES.length) problems.push('dil kutusu acilmadi');
    problems.push(...(await page.evaluate(inspect, SHORT, SHORT_END, GROWS)).map((p) => 'dil kutusu acikken ' + p));
    await page.keyboard.press('Tab');
    await page.keyboard.press('Escape');
    if (await languages()) problems.push('dil kutusu Esc ile kapanmadi');
    if (!(await page.evaluate(() => document.activeElement.matches('.language-menu summary')))) problems.push('Esc sonrasi klavye odagi kayboldu');
    await page.keyboard.press('Enter');
    for (let i = 0; i <= PAGES.length; i += 1) await page.keyboard.press('Tab');
    if (await languages()) problems.push('dil kutusu klavyeyle disina cikinca kapanmadi');
  }

  await page.browserContext().close();
  return problems;
};

/** [ad, deneme]. Deneme bulduklarini liste olarak dondurur. */
const only = process.argv[2] ?? '';
const queue = [
  ...PAGES.flatMap((path) =>
    [...VIEWPORTS, ...LARGE_TEXT].map(([width, height, textSize]) => [
      `${path} ${width}x${height}${textSize ? ` yazi ${textSize}px` : ''}`,
      () => check(path, width, height, textSize),
    ])
  ),
  ...SECTIONS.map((id) => [`/ 390x844 #${id}`, () => checkLink(id)]),
  ['/ eski telefon', () => checkOldPhone(false)],
  ['/ eski telefon, kod hatali', () => checkOldPhone(true)],
  ['/ yan cevrilen tablet', checkRotation],
].filter(([name]) => new RegExp(only).test(name));
const total = queue.length;
let failures = 0;

await Promise.all(
  Array.from({ length: TABS }, async () => {
    for (let job = queue.shift(); job; job = queue.shift()) {
      const [name, run] = job;
      const problems = await run().catch((error) => ['deneme yarida kaldi: ' + error.message.split('\n')[0]]);
      failures += problems.length;
      if (problems.length) console.log([`\n[${name}]`, ...problems.map((p) => '  ! ' + p)].join('\n'));
    }
  })
);

// 404 sayfasi derlemeden gecmez, numarasi elle yazilidir.
const [home, notFound] = await Promise.all(['/', '/404.html'].map((path) => fetch(BASE + path).then((r) => r.text())));
if (/tel:\+\d+/.exec(home)?.[0] !== /tel:\+\d+/.exec(notFound)?.[0]) {
  failures += 1;
  console.log('\n[/404.html]\n  ! telefon numarasi sitedekinden farkli');
}

await browser.close();
console.log(failures ? `\n${total} denemede ${failures} sorun bulundu.` : `${total} deneme temiz.`);
process.exit(failures ? 1 : 0);
