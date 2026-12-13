import assert from 'node:assert/strict';
import puppeteer from 'puppeteer-core';

const base = process.env.SMOKE_URL || 'http://localhost:4173';
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  headless: true,
});

async function check(path, width, height) {
  const page = await browser.newPage();
  const phone = width < 760;
  const press = selector => phone ? page.tap(selector) : page.click(selector);
  const swipe = async selector => {
    const { x, y } = await page.$eval(selector, el => {
      const rect = el.getBoundingClientRect();
      return { x: rect.x + rect.width * .8, y: rect.y + rect.height * .5 };
    });
    await page.touchscreen.touchStart(x, y);
    for (let delta = 25; delta <= 100; delta += 25) {
      await new Promise(resolve => setTimeout(resolve, 25));
      await page.touchscreen.touchMove(x - delta, y);
    }
    await page.touchscreen.touchEnd();
    // Parmağın kalkmasıyla bir sonraki dokunuşu ayrı hareketler olarak gönder.
    await new Promise(resolve => setTimeout(resolve, 400));
  };
  const issues = [];
  page.on('pageerror', error => issues.push(error.message));
  page.on('response', res => { if (res.status() >= 400) issues.push(res.url()); });
  page.on('console', msg => { if (msg.type() === 'error') issues.push(msg.text()); });
  page.setDefaultTimeout(8000);
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await page.setViewport({ width, height, hasTouch: width < 850, isMobile: width < 850 });
  await page.goto(base + path, { waitUntil: 'load' });
  await page.waitForSelector('h1');
  await page.evaluate(async () => {
    await document.fonts.ready;
    for (let y = 0; y < document.body.scrollHeight; y += 450) {
      window.scrollTo(0, y);
      await new Promise(resolve => requestAnimationFrame(resolve));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForFunction(() => Array.from(document.images).every(image =>
    !image.getClientRects().length || (image.complete && image.naturalWidth > 0)
  ));
  const lang = path.split('/')[1] || 'tr';
  assert.equal(await page.evaluate(() => document.documentElement.lang), lang);
  assert.equal(await page.$eval('h1', el => el.textContent), 'Yayla Yemek Evi');
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth === innerWidth), 'Yatay taşma');
  if (width >= 760) {
    const overflow = await page.evaluate(() => {
      const room = innerHeight - document.querySelector('header').getBoundingClientRect().height;
      return Array.from(document.querySelectorAll('.welcome, .section, #reviews'))
        .filter(el => el.getBoundingClientRect().height > room + 1)
        .map(el => el.id || el.className);
    });
    assert.deepEqual(overflow, [], 'Pencereyi aşan bölümler');
  }
  assert.ok(await page.evaluate(() => Array.from(document.links).every(link =>
    !link.hash || link.origin !== location.origin || document.getElementById(link.hash.slice(1))
  )), 'Eksik bağlantı hedefi');
  assert.ok(await page.evaluate(() => ['body', 'h1', '.switch button', '.brand'].every(selector =>
    getComputedStyle(document.querySelector(selector)).fontFamily.includes('Inter')
  )), 'Inter yazı tipi');
  if (phone) {
    assert.ok(await page.$$eval('.intro .actions a', links => links.length === 2 &&
      links.every(el => el.getBoundingClientRect().height >= 44 && el.getBoundingClientRect().bottom <= innerHeight)));
    await press('.mobile-hours');
    await page.waitForSelector('.schedule[open]');
    await press('.schedule .close');
    await page.waitForSelector('dialog', { hidden: true });
  }
  await press(phone ? '.hamburger' : '.language button');
  const languages = phone ? '.language-row a' : '.languages a';
  await page.waitForSelector(languages, { visible: true });
  assert.equal(await page.$$eval(languages, list => list.length), 3);
  await page.keyboard.press('Escape');
  await press('.book');
  await page.waitForSelector('.reservation[open]');
  assert.equal(await page.$eval('.reservation .btn', a => a.href), 'tel:+905338471010');
  await page.keyboard.press('Escape');
  await page.waitForSelector('dialog', { hidden: true });
  if (phone) await swipe('.cover');
  else await press('.cover button:last-child');
  await page.waitForSelector('.cover img[src*="slide4"]');
  if (width < 1040) {
    await press('.hamburger');
    await page.waitForSelector('#nav.shown', { visible: true });
  }
  await press('header a[href="#menu"]');
  await page.waitForFunction(() => location.hash === '#menu');
  const categories = await page.$$('.switch button');
  assert.equal(categories.length, 5);
  if (phone) {
    await swipe('.switch');
    await page.waitForSelector('.switch button:nth-child(2)[aria-pressed="true"]');
  }
  for (const [i, count] of [5, 3, 4, 5, 12].entries()) {
    await press('.switch button:nth-child(' + (i + 1) + ')');
    await page.waitForSelector('.switch button:nth-child(' + (i + 1) + ')[aria-pressed="true"]');
    assert.equal(await page.$$eval('.dishes li', items => items.length), count);
    assert.doesNotMatch(await page.$eval('#menu', menu => menu.textContent), /₺|\d+\s*(TL|TRY)|turşu|туршу|pickles/iu);
    if (width >= 760) {
      assert.ok(await page.evaluate(() => document.querySelector('#menu').offsetHeight +
        document.querySelector('header').offsetHeight <= innerHeight + 1), 'Menü pencereyi aşıyor');
    }
  }
  for (const selector of ['.menu-photo', '.story-photo button:first-child', '.story-photo button:last-child']) {
    const alt = await page.$eval(selector, el => {
      el.scrollIntoView({ block: 'center' });
      return el.querySelector('img').alt;
    });
    await press(selector);
    await page.waitForSelector('.lightbox[open]');
    assert.equal(await page.$eval('.viewer img', img => img.alt), alt);
    await page.keyboard.press('Escape');
    await page.waitForSelector('dialog', { hidden: true });
  }
  await page.$eval('#gallery', el => el.scrollIntoView());
  await press('.mosaic button');
  await page.waitForSelector('.lightbox[open]');
  await press('.thumbnails button:nth-child(6)');
  await page.waitForSelector('.viewer img[src*="herosection"]');
  await press('.viewer');
  await page.waitForSelector('.lightbox.full');
  await press('.viewer');
  await page.waitForSelector('.lightbox.portrait');
  await press('.thumbnails button:first-child');
  await page.keyboard.press('ArrowLeft');
  await page.waitForSelector('.viewer img[src*="slide3"]');
  if (phone) {
    await swipe('.viewer');
    await page.waitForSelector('.viewer img[src*="slide4"]');
  }
  await press('.lightbox .close');
  await page.waitForSelector('dialog', { hidden: true });
  await page.$eval('#reviews', el => el.scrollIntoView());
  await press('#reviews button:last-child');
  assert.equal(await page.$eval('figcaption', el => el.textContent), 'Robert Turcan');
  if (width === 390 || width === 1440) {
    await page.addScriptTag({ path: 'node_modules/axe-core/axe.min.js' });
    const failures = await page.evaluate(async () => {
      const results = await window.axe.run({ runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] });
      return results.violations.map(v => [v.id, v.nodes.map(n => n.target)]);
    });
    issues.push(...failures);
  }
  assert.deepEqual(issues, []);
  console.log(lang, width, 'OK');
  await page.close();
}

let failed = false;
try {
  for (const path of ['/', '/en/', '/ru/']) {
    for (const [width, height] of [[320, 640], [360, 740], [375, 667], [390, 844], [430, 932], [768, 1024], [960, 486], [1024, 768], [1093, 510], [1366, 643], [1440, 900], [1920, 937]]) {
      try {
        await check(path, width, height);
      } catch (error) {
        console.error(path, width, error);
        failed = true;
      }
    }
  }
} finally {
  await browser.close();
}
if (failed) process.exitCode = 1;
