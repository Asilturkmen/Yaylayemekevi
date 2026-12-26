/**
 * Yayinlanacak build'i gercek bir tarayicida acip dogrular. Uc dil, on yedi ekran
 * boyutu ve buyutulmus yazi ayni anda, birkac sekmede calisir. Her sayfada:
 *   - konsol hatasi, JS hatasi ve 404 var mi
 *   - butun gorseller yukleniyor mu, buyutulup bulanan var mi
 *   - genis ekranda her bolum ust cubugun altindaki tek ekrana sigiyor mu
 *   - yatay tasma var mi, ekran disinda kalan baglanti ya da dugme var mi, yazi kutusunda kesiliyor mu
 *   - masadaki adlar masaya sigiyor mu, birbirine degiyor mu, tabaklar secilecek kadar buyuk ve adlarinin tam ustunde mi
 *   - telefonda ve tablette acilis ilk ekrani dolduruyor mu (menu gorunmez), dugmeleri o ekranda, cay kadrajda mi;
 *     telefonda acilis tam bir ekran mi, numara acilista gorunmuyor mu
 *   - sahnelerde: 900px ve ustunde yazi, dugme ve puan fotografin uzerinde ama adamin sandalyesine ve koluna varmiyor mu;
 *     daha darda yazi kisilerin ustunde, dugmeler fotografin altinda mi; her boyda sahnesine sigiyor, birbirine degmiyor mu
 *   - genis ekranda (1280px ustu) son sahne ile alt bilgi tek ekrani dolduruyor mu
 *   - ust cubugun parcalari birbirine biniyor mu, marka cizimi ekran okuyucuya adini soyluyor mu
 *   - menunun dort kategorisi yerinde aciliyor mu, dugmesinin her noktasi kendi bolumunu mu aciyor
 *   - alt bilgi ust cubukla ayni sol kenardan basliyor mu, genis ekranda son sutun sag kenara yaslaniyor mu,
 *     parcalari ust uste biniyor ya da kenardan tasiyor mu, numara her boyda yaziyor mu
 *   - sayfa ici baglantilarin hedefi var mi, butun arama baglantilari ayni numara mi
 *   - erisilebilirlik (axe-core)
 *   - sayfa acilirken icerik kayiyor mu, telefonda sayfa fazla uzun mu
 *   - dar ekranda menu ve bahcedeki ok, genis ekranda ust cubuk baglantilari ve dil kutusu calisiyor mu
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

const BROWSER =
  process.env.CHROME_PATH ||
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const BASE = process.env.SMOKE_URL || 'http://localhost:4173';
const AXE = await readFile(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');
const TABS = 8;

/** Her dil kendi URL'inde yayinlanir. */
const PAGES = ['/', '/en/', '/ru/'];
const VIEWPORTS = [
  [320, 640],
  [360, 640],
  [375, 553],
  [390, 844],
  [768, 1024],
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
/** Bundan basik pencerede menu ve bahce tek ekrana sigmak zorunda degil: tabaklar secilmez olurdu. */
const SHORT = 600;
/** Bundan basik pencerede son sahne en az boyunda (24rem) kalir, alt bilgiyle birlikte ekrani asabilir. */
const SHORT_END = 650;
/**
 * Sahne fotograflarinda olculen yerler, fotografin eninin ya da boyunun orani.
 * person: genis fotografta adamin dirsegi ve sandalyesi, [soldan en cok, yukaridan, asagiya kadar], kucuk bir payla.
 *         Acilista dirsek 0,403, sandalye 0,386; sonda dirsek 0,503, sandalye 0,521.
 * head:   dikey fotografta adamin saci (acilista 0,458, sonda 0,466), payla.
 * tea:    dikey acilis fotografinda cay tabaginin alti.
 */
const PHOTO = {
  hero: { person: [[0.395, 0.33, 1], [0.378, 0.53, 1]], head: 0.45, tea: 0.8 },
  about: { person: [[0.495, 0.43, 0.53], [0.515, 0.52, 1]], head: 0.455 },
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
const SECTIONS = ['menu', 'bahce', 'hakkimizda'];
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

const inspect = (short, end) => {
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

  const { bottom: bar } = document.querySelector('.header').getBoundingClientRect();
  const heading = document.querySelector('h1').getBoundingClientRect().top + scrollY;
  if (heading < bar) problems.push(`baslik ust cubuga biniyor: ${Math.round(heading)} < ${Math.round(bar)}`);

  // Telefonda ve tablette acilis tek ekran (style.css, .scene-hero). Buyutulmus yazida dugmeler asagi inebilir.
  const phone = innerWidth < 600;
  const normalText = getComputedStyle(document.documentElement).fontSize === (matchMedia('(min-width: 100em)').matches ? '18px' : '16px');
  // Fotografin yazi ustunde durdugu duzen (style.css, 56.25em).
  const beside = matchMedia('(min-width: 56.25em)').matches;
  if (!beside) {
    const hero = document.querySelector('.scene-hero');
    const bottom = (el) => Math.round(el.getBoundingClientRect().bottom + scrollY);
    if (bottom(hero) < innerHeight) problems.push(`acilis ekrani doldurmuyor, altindan menu gorunuyor: ${bottom(hero)} < ${innerHeight}`);
    if (normalText) {
      if (phone && bottom(hero) > innerHeight + 1) problems.push(`acilis telefonda bir ekrandan uzun: ${bottom(hero)} > ${innerHeight}`);
      const buttons = bottom(hero.querySelector('.actions'));
      if (buttons > innerHeight) problems.push(`acilistaki dugmeler ilk ekranda degil: ${buttons} > ${innerHeight}`);
      const photo = hero.querySelector('.scene-photo').getBoundingClientRect();
      const cut = Math.round(photo.top + PHOTO.hero.tea * photo.height - hero.querySelector('picture').getBoundingClientRect().bottom);
      if (phone && cut > 1) problems.push(`acilista cay dugmelerin altinda kesiliyor: ${cut}px`);
    }
  }
  if (phone && document.querySelector('.scene-hero .fact').checkVisibility()) problems.push('numara telefonda acilista da gorunuyor');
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
  // dar duzende kisilerin ustunde kalir, dugmeler fotografin altindadir.
  for (const scene of document.querySelectorAll('.scene')) {
    const limits = scene.classList.contains('scene-hero') ? PHOTO.hero : PHOTO.about;
    const image = scene.querySelector('.scene-photo');
    const [outer, photo, frame] = [scene, image, scene.querySelector('picture')].map((part) => part.getBoundingClientRect());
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
      if (!beside && el.closest('.scene-words') && bottom > photo.top + limits.head * photo.height) problems.push(`yazi fotograftaki kisilere biniyor: ${label(el)}`);
      if (!beside && el.closest('.actions') && top < frame.bottom - 1) problems.push(`dugme fotografin ustune biniyor: ${label(el)}`);
    }
    overlaps(boxed('.scene-words, .scene .button, .scene .rating, .scene .fact').filter(({ el }) => scene.contains(el)), 'sahnede');
  }

  // Sayfanin sonu: son sahne ile alt bilgi ust cubugun altindaki ekrana birlikte sigar ve onu doldurur (style.css, 80em).
  // Alcak pencereden yuksek ve dar olanda sahne enine gore boylanir (51vw).
  if (matchMedia('(min-width: 80em)').matches && innerHeight >= end) {
    const tall = bar + document.querySelector('.scene-about').getBoundingClientRect().height + document.querySelector('.footer').getBoundingClientRect().height;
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
    const file = Number(/-(\d+)-[^/]+$/.exec(image.currentSrc)?.[1]);
    const { width: w, height: h } = image.getBoundingClientRect();
    const fit = getComputedStyle(image).objectFit === 'contain' ? Math.min : Math.max;
    const scale = (fit(w, h * (image.naturalWidth / image.naturalHeight)) * devicePixelRatio) / file;
    if (scale > (devicePixelRatio > 1 ? 1.35 : 1.1)) problems.push(`buyutulen fotograf: ${image.currentSrc.split('/').pop()} (${scale.toFixed(2)} kat)`);
  }
  return problems;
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
  const unreadable = await page.$eval('.header', (bar) => bar.getBoundingClientRect().bottom > 0 && getComputedStyle(bar).backgroundColor === 'rgba(0, 0, 0, 0)');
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
    problems.push(...(await page.evaluate(inspect, SHORT, SHORT_END)).map((p) => `${name}: ${p}`));
  }

  // Icerik belirirken yazi yari saydamdir, kontrast yanlis olculur.
  await page.evaluate(() => Promise.all(document.getAnimations().map((animation) => animation.finished)));
  await page.evaluate(AXE);
  const violations = await page.evaluate(async () => {
    const { violations } = await window.axe.run();
    return violations.map((v) => `erisilebilirlik: ${v.id} -> ${v.nodes.map((n) => n.target).join(', ')}`);
  });
  problems.push(...violations);

  if (await page.$eval('.header .menu-button', (button) => button.offsetWidth > 0)) {
    await page.click('.header .menu-button');
    if (!(await page.$('dialog[open]'))) problems.push('menu acilmadi');
    problems.push(...(await page.evaluate(inspect, SHORT, SHORT_END)).map((p) => 'menu acikken ' + p));
    await page.click('dialog nav a:last-child');
    if (await page.$('dialog[open]')) problems.push('menu baglantiya basinca kapanmadi');
    if (!(await arrives(page, SECTIONS.at(-1)))) problems.push('menudeki son baglanti bolume goturmedi');
    if (await page.$eval('.garden-next', (button) => button.offsetWidth > 0)) {
      await page.click('.garden-next');
      const moved = await page
        .waitForFunction(() => document.querySelector('.garden').scrollLeft > 200, { timeout: 3000 })
        .then(() => true, () => false);
      if (!moved) problems.push('bahcedeki ok sonraki fotografa goturmedi');
    }
  } else {
    for (const id of SECTIONS) {
      await page.click(`.header a[href="#${id}"]`);
      if (!(await arrives(page, id))) problems.push(`ust cubuktaki baglanti bolume goturmedi: ${id}`);
    }
    const languages = () => page.$$eval('.language-menu a', (links) => links.filter((link) => link.checkVisibility()).length);
    await page.click('.language-menu summary');
    if ((await languages()) !== PAGES.length) problems.push('dil kutusu acilmadi');
    problems.push(...(await page.evaluate(inspect, SHORT, SHORT_END)).map((p) => 'dil kutusu acikken ' + p));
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
