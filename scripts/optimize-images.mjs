/**
 * Kaynak fotoğrafları (src/assets/*.jpg|jpeg|webp) duyarlı boyutlarda
 * AVIF + WebP olarak src/assets/optimized/ içine üretir.
 *
 * Kullanım: npm run images
 * Çıktı dosyaları Photo bileşeni tarafından
 * import.meta.glob ile otomatik keşfedilir.
 */
import { readdir, mkdir, writeFile, rm, stat } from 'node:fs/promises';
import { availableParallelism } from 'node:os';
import { join, extname, basename } from 'node:path';
import sharp from 'sharp';

const SRC = 'src/assets';
const OUT = 'src/assets/optimized';

/**
 * Üretilecek genişlikler. Kaynaktan büyük olanlar yerine kaynağın kendi genişliği üretilir.
 * Tarayıcı aradaki ihtiyacı bir küçükle karşılayabildiği için basamaklar üst boylarda sık:
 * fotoğraf ekranda büyütülürse yumuşak görünür. WebP yalnız AVIF açmayan eski telefonlar için.
 */
const WIDTHS = {
  avif: [160, 384, 640, 960, 1280, 1600, 1920, 2560, 3200],
  webp: [160, 640, 1280, 1920],
};
/** Sosyal medya önizlemesinde kullanılacak kaynak fotoğraf. */
const OG_SOURCE = 'acilis.jpg';
/** Sitede kullanılmayan fotoğraflar (slug): türev üretilmez, pakete girmez. */
const UNUSED = ['slide2', 'slide5', 'hakkimizda', 'yol'];
/**
 * Telefonla çekilmiş mekân fotoğrafları: gökyüzü ve yeşil biraz sakinleştirilir ki
 * hepsi aynı gün çekilmiş gibi dursun. Kaynak dosya değişmez.
 * Sayı, fotoğrafın yukarıdan ne kadarının kullanılacağı (avlunun altında bahçe hortumu var).
 */
const VENUE = { avlu: 0.94, ev: 0.805, masalar: 1, tabela: 1 };
/**
 * Telefon için ayrıca hazırlanan fotoğraflar ("-telefon"). Bahçede kutunun oranında (en / boy, style.css
 * .garden) ortadan kesilir: görünmeyen yanlar inmez, aynı yükle çok daha net durur.
 */
const PHONE_RATIO = { avlu: 7 / 8, masalar: 7 / 8, ev: 7 / 8, findik: 7 / 8, tabela: 7 / 8 };
const PHONE_WIDTHS = { avif: [640, 960], webp: [640] };

/** Menüdeki tabaklar: gerçek fotoğraftan kesildi, çevreleri saydam (WebP kaynaklar). Masada en çok 330 piksel yer kaplarlar. */
const PLATE_WIDTHS = { avif: [160, 320, 480, 640, 960], webp: [320, 640] };
/** Tabakların altındaki boş ahşap masa. Yalnız zemin olduğu için az yer kaplasın. */
const TABLE_WIDTHS = {
  masa: { avif: [1280, 1920, 2560], webp: [1280] },
  'masa-telefon': { avif: [780, 1160], webp: [780] },
};

/** Geniş ekranda büyük görünen fotoğraflar: iki sahne. */
const FULL_WIDTH = ['acilis', 'kapanis'];
/**
 * AVIF kalitesi. Düz ekranın aldığı boylarda yüksek: saç, kumaş, tahta net dursun.
 * Daha büyük boyları yalnız yoğun ekranlar alır; orada fark görünmez, telefon ise yarı yükle açılır.
 */
const quality = (slug, width) => {
  if (TABLE_WIDTHS[slug]) return slug === 'masa' ? 52 : 40;
  // Dikey sahnelerin ustu duz gokyuzu: dusuk kalitede kare kare lekelenir.
  if (/^(acilis|kapanis)-telefon$/.test(slug)) return width > 640 ? 58 : 64;
  const flat = slug.endsWith('-telefon') ? 640 : FULL_WIDTH.includes(slug) ? 2560 : 960;
  return width > flat ? 50 : 64;
};

const FORMATS = [
  { ext: 'avif', options: (slug, width) => ({ quality: quality(slug, width), effort: 4 }) },
  { ext: 'webp', options: () => ({ quality: 76, effort: 5, smartSubsample: true }) },
];

/** Türkçe karakterleri ve boşlukları dosya adından temizler. */
const slugify = (name) =>
  name
    .normalize('NFC')
    .toLowerCase()
    .replaceAll('ı', 'i').replaceAll('ğ', 'g').replaceAll('ü', 'u')
    .replaceAll('ş', 's').replaceAll('ö', 'o').replaceAll('ç', 'c')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

/** Kaynağı sitede görüneceği hâle getirir: EXIF yönü, mekân fotoğraflarında kadraj ve ton. */
const prepare = async (input, slug) => {
  // Ara dosya PNG: JPEG kalsaydi fotograf AVIF'ten once bir kez daha kayipli sikisirdi.
  const upright = await sharp(input).rotate().png({ compressionLevel: 1 }).toBuffer({ resolveWithObject: true });
  const { width, height } = upright.info;
  if (!VENUE[slug]) return { width, height, data: upright.data, plate: upright.info.channels === 4 };
  const cropped = Math.round(height * VENUE[slug]);
  const data = await sharp(upright.data)
    .extract({ left: 0, top: 0, width, height: cropped })
    .modulate({ saturation: 0.84 })
    .recomb([[1.02, 0, 0], [0, 1, 0], [0, 0.03, 0.93]])
    .linear(0.94, 6)
    .toFormat('png', { compressionLevel: 1 })
    .toBuffer();
  return { width, height: cropped, data };
};

/** Fotoğrafın telefonda görünen kısmı. */
const cropForPhone = async ({ width, height, data }, ratio) => {
  const visible = Math.min(width, Math.round(height * ratio));
  const area = { left: Math.round((width - visible) / 2), top: 0, width: visible, height };
  return { width: visible, height, data: await sharp(data).extract(area).png({ compressionLevel: 1 }).toBuffer() };
};

/**
 * Dosyanın bu klasörde son değiştiği an. ctime da sayılır: eski tarihli bir
 * fotoğraf öncekinin üzerine kopyalanınca mtime eski kalır, ctime yenilenir.
 */
const modified = (path) => stat(path).then((s) => Math.max(s.mtimeMs, s.ctimeMs), () => 0);

async function main() {
  await mkdir(OUT, { recursive: true });
  await mkdir('public', { recursive: true });

  const files = (await readdir(SRC))
    .filter((f) => /\.(jpe?g|png|webp)$/i.test(f) && !UNUSED.includes(slugify(basename(f, extname(f)))))
    .sort();
  /** Ayarlar bu dosyada durduğu için betik değişince de her şey yeniden üretilir. */
  const settings = await modified('scripts/optimize-images.mjs');

  const placeholders = {};
  const wanted = new Set(['placeholders.json']);
  const jobs = [];

  for (const file of files) {
    const input = join(SRC, file);
    const original = slugify(basename(file, extname(file)));
    const newest = Math.max(await modified(input), settings);
    const whole = await prepare(input, original);
    const variants = [[original, whole]];
    if (PHONE_RATIO[original]) variants.push([`${original}-telefon`, await cropForPhone(whole, PHONE_RATIO[original])]);

    for (const [slug, source] of variants) {
      placeholders[slug] = { width: source.width, height: source.height };
      const widths = TABLE_WIDTHS[slug] ?? (source.plate ? PLATE_WIDTHS : source === whole ? WIDTHS : PHONE_WIDTHS);
      for (const { ext, options } of FORMATS) {
        for (const width of new Set(widths[ext].map((w) => Math.min(w, source.width)))) {
          const name = `${slug}-${width}.${ext}`;
          const out = join(OUT, name);
          wanted.add(name);
          if ((await modified(out)) > newest) continue;
          jobs.push(() => sharp(source.data).resize({ width }).toFormat(ext, options(slug, width)).toFile(out));
        }
      }
    }
  }

  const total = jobs.length;
  const workers = Math.max(1, Math.floor(availableParallelism() / 4));
  await Promise.all(
    Array.from({ length: workers }, async () => {
      for (let job = jobs.shift(); job; job = jobs.shift()) await job();
    })
  );

  // Google'ın işletme kartı için gerçek bir fotoğraf (vite.config.ts, restaurantSchema).
  const yard = await prepare(join(SRC, 'avlu.jpg'), 'avlu');
  await sharp(yard.data).resize({ width: 1600 }).jpeg({ quality: 80, mozjpeg: true }).toFile('public/avlu.jpg');

  // Link önizlemesi (WhatsApp, Facebook, X). Sabit ad: public/ içinden değişmeyen URL ile sunulur.
  await sharp(join(SRC, OG_SOURCE))
    .rotate()
    .resize({ width: 1200, height: 630, fit: 'cover', position: 'right' })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(join('public', 'og-image.jpg'));

  // Artık kullanılmayan türevleri temizle; klasörün tamamı bu betiğin çıktısıdır.
  for (const name of await readdir(OUT)) if (!wanted.has(name)) await rm(join(OUT, name));

  await writeFile(join(OUT, 'placeholders.json'), JSON.stringify(placeholders, null, 2) + '\n');
  console.log(`  ${files.length} fotoğraf, ${total} yeni türev, ${wanted.size - 1 - total} türev zaten günceldi.`);
}

main();
