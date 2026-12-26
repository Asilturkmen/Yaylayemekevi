/**
 * Tarayici ikonlarini uretir: ana ekran ikonlari public/favicon.svg'den, sekme boylari asagidaki iki sade cizimden.
 *
 * Kullanim: npm run icons  (prebuild ile otomatik calisir)
 *
 * Uretilenler:
 *   favicon.ico          16/32/48 px, eski tarayicilar ve /favicon.ico isteyen araclar icin
 *   apple-touch-icon.png 180x180, iOS ana ekrana eklendiginde
 *   icon-192.png         Android ana ekran / PWA boyutu
 *   icon-512.png         yuksek cozunurluk
 */
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';

const PUBLIC = 'public';
const SOURCE = join(PUBLIC, 'favicon.svg');
/** Ana ekran ikonlarinin zemini, sitenin zemini. Sekme ikonunun zemini yok, sahan dogrudan sekmede durur. */
const HOME_BG = '#f5e9d6';

/** Sekme boylari icin cizim: kulplar dolu, sahan karenin tamamini kaplar. */
const SMALL = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <g fill="#b8582c"><rect y="21" width="64" height="22" rx="7"/><circle cx="32" cy="32" r="27.5"/></g>
  <path fill="#fff7e8" d="M28.6 12.6C34.9 10.7 39.2 16.5 45 18.4C51.7 20.8 53.1 28 50.2 31.8C47.8 35.2 50 39.5 45.9 44.3C41.1 49.9 35.4 46.2 30.1 49.1C23.8 52.5 15.2 49.1 15.7 41.4C16 36.6 11.8 34.2 12.5 28.5C13.2 22.2 19.5 22.2 21.7 18.4C23.4 15.5 25.3 13.6 28.6 12.6Z"/>
  <circle cx="34" cy="31" r="9" fill="#eda02b"/>
</svg>`;

/** 16 piksel icin ayri cizim: kenar, ak ve sari tam piksele oturur, yoksa ucu birbirine karisir. */
const TINY = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
  <g fill="#b8582c"><rect y="5" width="16" height="6" rx="1.5"/><circle cx="8" cy="8" r="7"/></g>
  <path fill="#fff7e8" d="M7.5 2.8C10 2.3 11.3 3.5 12.2 4.8C13.7 6.3 13.2 7.8 12.8 9C12.8 11 11.2 13 9 12.5C7 13.7 3.9 13 3.4 10.3C3.2 9 2.6 8 3.1 6.4C3.8 4.6 5.4 5 7.5 2.8z"/>
  <circle cx="8.5" cy="7.5" r="2.5" fill="#eda02b"/>
</svg>`;

const render = (svg, size) =>
  sharp(Buffer.from(svg), { density: 384 }).resize(size, size).png({ compressionLevel: 9 }).toBuffer();

/** Ana ekran ikonu seffaf olamaz, telefon koseleri kendisi yuvarlar: sahan ortada, cevresinde zemin. */
const homePng = async (size) => {
  const pan = await render(await readFile(SOURCE, 'utf8'), Math.round(size * 0.82));
  return sharp({ create: { width: size, height: size, channels: 3, background: HOME_BG } })
    .composite([{ input: pan }])
    .png({ compressionLevel: 9 })
    .toBuffer();
};

/**
 * ICO dosyasi yazar. Vista sonrasi ICO, PNG verisini dogrudan gomebilir;
 * bu yuzden her boyutun PNG'sini basliga ekleyip pesine yaziyoruz.
 */
const buildIco = (images) => {
  const count = images.length;
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // ayrilmis
  header.writeUInt16LE(1, 2); // tip: 1 = ikon
  header.writeUInt16LE(count, 4);

  const entries = [];
  let offset = 6 + count * 16;

  for (const { size, data } of images) {
    const entry = Buffer.alloc(16);
    // 256px, ICO basliginda 0 olarak yazilir
    entry.writeUInt8(size >= 256 ? 0 : size, 0);
    entry.writeUInt8(size >= 256 ? 0 : size, 1);
    entry.writeUInt8(0, 2); // palet rengi yok
    entry.writeUInt8(0, 3); // ayrilmis
    entry.writeUInt16LE(1, 4); // duzlem
    entry.writeUInt16LE(32, 6); // bit derinligi
    entry.writeUInt32LE(data.length, 8);
    entry.writeUInt32LE(offset, 12);
    entries.push(entry);
    offset += data.length;
  }

  return Buffer.concat([header, ...entries, ...images.map((i) => i.data)]);
};

const main = async () => {
  const icoSizes = [16, 32, 48];
  const icoImages = await Promise.all(
    icoSizes.map(async (size) => ({ size, data: await render(size === 16 ? TINY : SMALL, size) }))
  );
  const ico = buildIco(icoImages);
  await writeFile(join(PUBLIC, 'favicon.ico'), ico);

  await writeFile(join(PUBLIC, 'apple-touch-icon.png'), await homePng(180));
  await writeFile(join(PUBLIC, 'icon-192.png'), await homePng(192));
  await writeFile(join(PUBLIC, 'icon-512.png'), await homePng(512));

  const kb = (n) => Math.max(1, Math.round(n / 1024));
  console.log(`  favicon.ico          ${icoSizes.join('/')} px, ${kb(ico.length)} KB`);
  console.log('  apple-touch-icon.png 180x180');
  console.log('  icon-192.png / icon-512.png');
};

main();
