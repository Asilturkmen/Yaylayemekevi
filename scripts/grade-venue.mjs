/**
 * Bahcenin gercek fotograflarini ayni gunun isigina getirir: kadraj, ton ve renk. Icerige dokunmaz,
 * hicbir sey eklenmez ya da silinmez. Kaynak dosya degismez; optimize-images.mjs her uretimde buradan gecirir.
 *
 * Ayarlar (hepsi istege bagli):
 *   warm    beyaz ayari: 0 oldugu gibi, 0.1 gunes rengi
 *   lift    golgeleri acar, 0-1
 *   soft    parlak yerleri kisar, 0-1 (ogle gunesi)
 *   gain    genel aydinlik, 1 oldugu gibi
 *   sat     butun renklerin doygunlugu
 *   blue    gokyuzu ve mavinin ek doygunlugu
 *   air     mavi soldukca ne kadar acilir, 0-1
 *   green   yapraklarin ek doygunlugu
 *   olive   yapragin rengini zeytine dogru kac derece cevirir (eksi: sariyi yesile geri cevirir)
 */
import sharp from 'sharp';

const clamp = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
/** Renk cemberinde [from, to] arasinda 1, kenarlarinda `fade` derecede yumusakca 0: gecis serit serit durmasin. */
const band = (hue, from, to, fade) => {
  const t = clamp(Math.min(hue - from + fade, to + fade - hue) / fade);
  return t * t * (3 - 2 * t);
};

export const grade = async (input, look) => {
  const { warm = 0, lift = 0, soft = 0, gain = 1, sat = 1, blue = 1, air = 0, green = 1, olive = 0 } = look;
  const { data, info } = await sharp(input).removeAlpha().toColourspace('srgb').raw().toBuffer({ resolveWithObject: true });
  const red = 1 + warm * 0.45;
  const cold = 1 - warm;

  /** Parlaklik egrisi: golge acilir, parlak yer krem tarafinda kalir. */
  const curve = Float32Array.from({ length: 1024 }, (_, i) => {
    const x = clamp((i / 1023) * gain);
    const y = x + lift * x * (1 - x) ** 3 * 1.6;
    return y - soft * y ** 4 * 0.12;
  });

  for (let i = 0; i < data.length; i += 3) {
    let r = data[i] / 255;
    let g = data[i + 1] / 255;
    let b = data[i + 2] / 255;

    const light = 0.3 * r + 0.59 * g + 0.11 * b;
    const ratio = light > 0.004 ? curve[Math.min(1023, Math.round(light * 1023))] / light : 1;
    r *= ratio * red;
    g *= ratio;
    b *= ratio * cold;

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const span = max - min;
    if (span > 0.002) {
      let hue = max === r ? ((g - b) / span) % 6 : max === g ? (b - r) / span + 2 : (r - g) / span + 4;
      hue = ((hue * 60) % 360 + 360) % 360;
      const sky = band(hue, 185, 245, 22);
      const leaf = band(hue, olive < 0 ? 48 : 72, 165, olive < 0 ? 12 : 22);
      const keep = sat * (1 + sky * (blue - 1)) * (1 + leaf * (green - 1));
      const turn = ((hue - leaf * olive + 360) % 360) / 60;
      // Doygunluk azalirken parlaklik yerinde kalir.
      const grey = 0.3 * r + 0.59 * g + 0.11 * b;
      const c = span;
      const x = c * (1 - Math.abs((turn % 2) - 1));
      const [p, q, s] = turn < 1 ? [c, x, 0] : turn < 2 ? [x, c, 0] : turn < 3 ? [0, c, x] : turn < 4 ? [0, x, c] : turn < 5 ? [x, 0, c] : [c, 0, x];
      const base = grey - (0.3 * p + 0.59 * q + 0.11 * s);
      // Mavi soldukca koyu griye donmesin: gokyuzu acik ve havadar kalir.
      const day = grey + sky * air * (1 - grey) * Math.min(1, span * 2.5);
      r = day + (p + base - grey) * keep;
      g = day + (q + base - grey) * keep;
      b = day + (s + base - grey) * keep;
    }
    data[i] = Math.round(clamp(r) * 255);
    data[i + 1] = Math.round(clamp(g) * 255);
    data[i + 2] = Math.round(clamp(b) * 255);
  }
  return sharp(data, { raw: info }).png({ compressionLevel: 1 }).toBuffer();
};
