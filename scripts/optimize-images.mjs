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
import { grade } from './grade-venue.mjs';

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
const UNUSED = ['acilis', 'slide2', 'slide5', 'masalar', 'tabela'];
/** Dosya adı ne olduğunu söylemeyen fotoğrafın sitedeki adı. */
const NAMES = { hakkimizda: 'kahvalti' };
/**
 * Bahçenin gerçek fotoğrafları. Kaynak dosya değişmez, yalnız kadraj ve ışık (grade-venue.mjs).
 * wide: tablet ve geniş ekranın kadrajı, phone: telefonunki ("-telefon", 7 / 8). İkisi de kaynakta [sol, üst, en, boy].
 * Kadrajlar style.css içindeki kutuların oranına yakın: görünmeyen yerler inmez, aynı yükle daha net durur.
 */
const VENUE = {
  avlu: {
    look: { warm: 0.09, gain: 1.03, lift: 0.2, soft: 0.35, sat: 0.96, blue: 0.5, air: 0.35, green: 0.78, olive: 8 },
    wide: [330, 230, 1718, 1130],
    phone: [600, 190, 1040, 1188],
  },
  yol: {
    look: { warm: 0.08, gain: 1.06, lift: 0.5, blue: 0.6, air: 0.2, green: 0.8, olive: 8 },
    wide: [0, 560, 1536, 1400],
    phone: [0, 230, 1536, 1755],
  },
  kahvalti: {
    look: { warm: 0.08, gain: 1.06, lift: 0.25, sat: 1.05, blue: 0.55, air: 0.15, olive: 3 },
    wide: [0, 1500, 3840, 2200],
    phone: [0, 731, 3840, 4389],
  },
  findik: {
    look: { warm: 0.06, gain: 1.03, lift: 0.3, sat: 0.88, blue: 0.5, air: 0.2 },
    wide: [0, 180, 1426, 765],
    phone: [55, 0, 868, 992],
  },
  ev: {
    look: { warm: 0.07, gain: 1.06, lift: 0.5, sat: 0.95, blue: 0.5, air: 0.2, green: 0.8, olive: 8 },
    wide: [300, 600, 1236, 1120],
    phone: [360, 370, 1160, 1326],
  },
};
/** En küçüğü, fotoğrafların altındaki küçük resimler için. */
const PHONE_WIDTHS = { avif: [240, 640, 960], webp: [240, 640] };

/** Menüdeki tabaklar: gerçek fotoğraftan kesildi, çevreleri saydam (WebP kaynaklar). Masada en çok 330 piksel yer kaplarlar. */
const PLATE_WIDTHS = { avif: [160, 320, 480, 640, 960], webp: [320, 640] };
/** Tabakların altındaki boş ahşap masa. Yalnız zemin olduğu için az yer kaplasın. */
const TABLE_WIDTHS = {
  masa: { avif: [1280, 1920, 2560], webp: [1280] },
  'masa-telefon': { avif: [780, 1160], webp: [780] },
};

/** Sahnelerin yakın kadrajı (yan tutulan telefonda açılış, 900 pikselin altında kapanış): üç kat yoğun ekrana kadar. */
const SCENE_PHONE = ['acilis-yan', 'kapanis-telefon', 'hakkimizda-dik'];
const SCENE_PHONE_WIDTHS = { avif: [480, 640, 800, 960, 1280, 1600], webp: [640, 1280] };

/**
 * Dik telefonda ve tablette açılışın tamamı tek fotoğraf (style.css, --photo). Üst çubuğun arkası için sahnenin kendi
 * saçağı yukarı doğru beş kez aynalanır, tabelanın aynası görünmesin diye 90'ar piksel. Alttaki zeminin en çok 2840
 * pikselden yukarısı ekrana girer, kalanı inmez.
 */
const TALL_HERO = 'acilis-telefon';
const TALL_HERO_WIDTHS = { avif: [480, 640, 800, 960, 1120, 1280, 1440, 1600], webp: [640, 1120] };
const withRoof = async (data) => {
  let image = await sharp(data).extract({ left: 0, top: 0, width: 1600, height: 2840 }).png({ compressionLevel: 1 }).toBuffer();
  for (let i = 0; i < 5; i += 1) image = await sharp(image).extend({ top: 90, extendWith: 'mirror' }).png({ compressionLevel: 1 }).toBuffer();
  return { width: 1600, height: 3290, data: image };
};

/** Geniş ekranda büyük görünen fotoğraflar: iki sahne ve "Hakkımızda". */
const FULL_WIDTH = ['acilis-genis', 'kapanis', 'hakkimizda-genis'];
/**
 * AVIF kalitesi. Düz ekranın aldığı boylarda yüksek: saç, kumaş, tahta net dursun.
 * Daha büyük boyları yalnız yoğun ekranlar alır; orada fark görünmez, telefon ise yarı yükle açılır.
 */
const quality = (slug, width) => {
  if (TABLE_WIDTHS[slug]) return slug === 'masa' ? 52 : 40;
  // Telefonda ilk gorulen fotograf: tabelanin harfleri ve yuzler net kalsin, tablet de ayni dosyayi duz ekranda gosterir.
  if (SCENE_PHONE.includes(slug)) return width > 960 ? 58 : 64;
  // Uzun fotograf: telefonun indirdigi boylar (960 ve 1600) eski kisa kadrajdan agir olmasin.
  if (slug === TALL_HERO) return width > 1120 ? 46 : width > 640 ? 56 : 64;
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

/** Kaynağı sitede görüneceği hâle getirir: EXIF yönü, mekân fotoğraflarında kadraj ve ışık. */
const prepare = async (input, area, look) => {
  // Ara dosya PNG: JPEG kalsaydi fotograf AVIF'ten once bir kez daha kayipli sikisirdi.
  const upright = await sharp(input).rotate().png({ compressionLevel: 1 }).toBuffer({ resolveWithObject: true });
  if (!area) return { ...upright.info, data: upright.data, plate: upright.info.channels === 4 };
  const [left, top, width, height] = area;
  const cropped = await sharp(upright.data).extract({ left, top, width, height }).png({ compressionLevel: 1 }).toBuffer();
  return { width, height, data: await grade(cropped, look) };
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
  /** Ayarlar bu iki dosyada durduğu için betik değişince de her şey yeniden üretilir. */
  const settings = Math.max(await modified('scripts/optimize-images.mjs'), await modified('scripts/grade-venue.mjs'));

  const placeholders = {};
  const wanted = new Set(['placeholders.json']);
  const jobs = [];

  for (const file of files) {
    const input = join(SRC, file);
    const slug = slugify(basename(file, extname(file)));
    const original = NAMES[slug] ?? slug;
    const newest = Math.max(await modified(input), settings);
    const venue = VENUE[original];
    const plain = await prepare(input, venue?.wide, venue?.look);
    const whole = original === TALL_HERO ? await withRoof(plain.data) : plain;
    const variants = [[original, whole]];
    if (venue) variants.push([`${original}-telefon`, await prepare(input, venue.phone, venue.look)]);

    for (const [slug, source] of variants) {
      placeholders[slug] = { width: source.width, height: source.height };
      const widths = TABLE_WIDTHS[slug] ?? (slug === TALL_HERO ? TALL_HERO_WIDTHS : SCENE_PHONE.includes(slug) ? SCENE_PHONE_WIDTHS : source.plate ? PLATE_WIDTHS : source === whole ? WIDTHS : PHONE_WIDTHS);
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
  const yard = await prepare(join(SRC, 'avlu.jpg'), VENUE.avlu.wide, VENUE.avlu.look);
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
