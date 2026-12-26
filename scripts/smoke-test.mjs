/**
 * Yayinlanacak build'i gercek bir tarayicida acip dogrular. Uc dil, on alti ekran
 * boyutu ve buyutulmus yazi ayni anda, birkac sekmede calisir. Her sayfada:
 *   - konsol hatasi, JS hatasi ve 404 var mi
 *   - butun gorseller yukleniyor mu, buyutulup bulanan var mi
 *   - genis ekranda her bolum ust cubugun altindaki tek ekrana sigiyor mu
 *   - yatay tasma var mi, ekran disinda kalan baglanti ya da dugme var mi, yazi kutusunda kesiliyor mu
 *   - masadaki adlar masaya sigiyor mu, birbirine degiyor mu, tabaklar secilecek kadar buyuk ve adlarinin tam ustunde mi
 *   - sahnelerdeki yazi ust cubuga ya da fotograftaki kisilere biniyor mu, ustten kesiliyor mu
 *   - menunun dort kategorisi yerinde aciliyor mu, dugmesinin her noktasi kendi bolumunu mu aciyor
 *   - alt bilgi ust cubukla ayni kenarlara yaslaniyor mu, parcalari ust uste biniyor mu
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

const inspect = (short) => {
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

  // Yazinin fotograf ustunde durdugu duzen (style.css, 68.75em).
  const wide = matchMedia('(min-width: 68.75em)').matches;

  // Genis ekranda bolum bolum bakilir: baglantiyla gelince hepsi tek ekranda gorunsun.
  if (wide && innerHeight >= short)
    for (const section of document.querySelectorAll('section[id]')) {
      const { top } = section.getBoundingClientRect();
      const content = [...section.querySelectorAll('p, a, label, li, figure')].filter((el) => el.checkVisibility());
      const needed = Math.max(...content.map((el) => el.getBoundingClientRect().bottom)) - top;
      if (needed > innerHeight - bar + 1) problems.push(`${section.id} tek ekrana sigmiyor: ${Math.round(needed)} > ${Math.round(innerHeight - bar)}`);
    }

  // Yazi genis ekranda asagidan yukari dizilir, sahne tasani gizler: basligin ustu kesilmesin.
  for (const el of document.querySelectorAll('.scene-text')) {
    const room = el.getBoundingClientRect().top - el.closest('.scene').getBoundingClientRect().top;
    if (room < 0) problems.push(`sahnenin yazisi ustten kesiliyor: ${label(el)} (${Math.round(room)}px)`);
  }

  // Acilista sandalye %39'da, "Hakkimizda"da dirsek %38'de baslar; yazi oraya varmamali.
  if (wide)
    for (const el of document.querySelectorAll('.scene-text > *')) {
      const range = document.createRange();
      range.selectNodeContents(el);
      const { right } = range.getBoundingClientRect();
      if (right > width * (el.closest('.scene-about') ? 0.375 : 0.39)) problems.push(`yazi fotograftaki kisiye tasiyor: ${label(el)} (${Math.round(right)}px)`);
    }

  // Alt bilgi ust cubukla ayni kenarlara yaslanir, parcalari birbirine binmez, bolumleri cubuktakilerin tam altindadir.
  const edge = parseFloat(getComputedStyle(document.querySelector('.header')).paddingLeft);
  const parts = (row) => [...document.querySelectorAll(`${row} a, ${row} p`)].map((el) => ({ el, box: el.getBoundingClientRect() }));
  for (const row of ['.footer-top', '.footer-end']) {
    const boxes = parts(row).map(({ box }) => box);
    const left = Math.min(...boxes.map((box) => box.left)) - edge;
    const right = width - edge - Math.max(...boxes.map((box) => box.right));
    const stacked = row === '.footer-end' && !matchMedia('(min-width: 43em)').matches;
    if (Math.abs(left) > 1.5 || (!stacked && Math.abs(right) > 1.5)) problems.push(`alt bilgi kenarlara yaslanmiyor: ${row} (solda ${Math.round(left)}px, sagda ${Math.round(right)}px)`);
  }
  parts('.footer').forEach(({ el, box: a }, i, all) => {
    const hit = all.slice(i + 1).find(({ box: b }) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1);
    if (hit) problems.push(`alt bilgide ust uste: ${label(el)} / ${label(hit.el)}`);
  });
  if (matchMedia('(min-width: 80em)').matches) {
    const middle = (el) => (el.getBoundingClientRect().left + el.getBoundingClientRect().right) / 2;
    const [above, below] = ['.header > .links a', '.footer .links a'].map((links) => [...document.querySelectorAll(links)].map(middle));
    if (above.some((x, i) => Math.abs(x - below[i]) > 3)) problems.push(`alt bilginin bolumleri cubuktakilerle ayni hizada degil: ${above.map((x, i) => Math.round(below[i] - x)).join(', ')}px`);
  }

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

  await page.evaluateOnNewDocument(() => {
    window.shift = 0;
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.shift += entry.value;
    }).observe({ type: 'layout-shift', buffered: true });
  });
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
    problems.push(...(await page.evaluate(inspect, SHORT)).map((p) => `${name}: ${p}`));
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
    problems.push(...(await page.evaluate(inspect, SHORT)).map((p) => 'menu acikken ' + p));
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
    problems.push(...(await page.evaluate(inspect, SHORT)).map((p) => 'dil kutusu acikken ' + p));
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
