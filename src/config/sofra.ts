import type { PhotoName } from '../components/Photo';

/**
 * Kahvalti sofrasi: dort kisilik bir aile, tepeden bakista. Her esyanin masadaki yeri.
 *
 * Telefonda iki kisi solda, iki kisi sagda oturur; tablette her kenarda bir kisi, genis ekranda ikisi yukarida ikisi asagida.
 * Kisilerin tabaklari masanin kenarinda yarim kalir, adi yazan hicbir yemek kesilmez ve ortulmez.
 */

/** [ortasi soldan %, ortasi yukaridan %, eni (style.css, --u), donusu derece] */
export type Place = [x: number, y: number, width: number, turn: number];
/** Telefon, tablet, genis ekran. */
export type Places = [phone: Place, tablet: Place, wide: Place];

/**
 * Adi yazan yemekler. Anahtar, yemegin adi (src/i18n, breakfast.items).
 * long: iki yani bos, uzun adi tek satira yayilabilir. long-wide: yalniz genis ekranda.
 */
export const DISHES: Record<string, { photo?: PhotoName; long?: 'long' | 'long-wide'; at: Places }> = {
  //                        telefon              tablet               genis
  borek: { long: 'long', at: [[27, 5.7, 44, -4], [71, 24, 23, -5], [82.5, 37.2, 22.5, -5]] },
  tereyagi: { at: [[63.5, 4.5, 26, 6], [25.2, 75.8, 13, 6], [4.5, 36.4, 13.5, 8]] },
  hellim: { at: [[17, 18.3, 27, 7], [29, 26.3, 13.5, -6], [21.2, 31, 14.5, -6]] },
  ekmek: { long: 'long-wide', at: [[53.5, 19.5, 36, 6], [10.2, 14.6, 17.5, -7], [9.1, 72.9, 19.5, -7]] },
  'siyah-zeytin': { at: [[58, 35, 25, -7], [90.6, 85.9, 12, -6], [20.7, 84.6, 14, -7]] },
  domates: { at: [[85, 27.3, 26, 9], [83.7, 7.6, 13.5, -7], [83, 10.1, 14, 7]] },
  yumurta: { at: [[50.9, 50.4, 38, 9], [48, 45.5, 21, 8], [43.7, 49.5, 21, 8]] },
  cakistes: { at: [[17, 43.4, 25, -9], [57.4, 72.5, 13, 7], [94.3, 13.6, 14, -7]] },
  bal: { at: [[15, 54.1, 25, 5], [26, 43.9, 13.5, 6], [20.1, 60.4, 14.5, 5]] },
  salatalik: { at: [[85.5, 36.4, 26, -6], [34.5, 91.2, 13, 5], [60.1, 83.2, 14, 6]] },
  'aci-sos': { at: [[84.8, 44.9, 25, 7], [65.8, 6.3, 13, 6], [41.7, 10.4, 14, 6]] },
  pekmez: { at: [[81.8, 53.6, 25, -5], [29.6, 59.4, 13.5, -7], [30.6, 66.6, 14, -8]] },
  recel: { photo: 'recel-orta', long: 'long', at: [[58, 71.9, 24, -4], [70.4, 53.6, 12, -4], [56.6, 51.8, 13, -5]] },
  kahve: { at: [[16.2, 79.3, 23, 0], [71.6, 79.8, 11.5, 0], [94, 55.4, 12.5, 0]] },
  patates: { long: 'long', at: [[49, 83, 34, 6], [87.8, 69.6, 16.5, 6], [70, 59.4, 18, 5]] },
  meyve: { at: [[19, 92.2, 28, -8], [9.9, 82.8, 14.5, 0], [81, 70.5, 12, 0]] },
  'orgu-peyniri': { at: [[52, 92.6, 27, -8], [40.2, 75.3, 13, -7], [71, 84.4, 13.5, -8]] },
  'beyaz-peynir': { at: [[84, 92.9, 27, 6], [45.8, 18.6, 13.5, 7], [31.3, 42, 14.5, 7]] },
  cay: { at: [[31, 32.2, 18, -4], [28.7, 8.2, 10.5, -3], [12.2, 13.2, 11, -3]] },
};

/** Adi yazmayan esyalar: kisilerin tabaklari, catal bicak, oteki caylar, recelin iki tabagi. Sonra yazilan ustte durur. */
export const PROPS: { photo: PhotoName; at: Places }[] = [
  // Peceteler, catal bicagin altinda. Telefonda ve tablette yer yok: eni 0.
  { photo: 'pecete', at: [[0, 0, 0, 0], [0, 0, 0, 0], [33.5, -2.7, 9, -5]] },
  { photo: 'pecete', at: [[0, 0, 0, 0], [0, 0, 0, 0], [45, 102.7, 9, 6]] },
  // Telefonda sagda oturan, uste yakin
  { photo: 'tabak-dolu', at: [[100, 16, 34, 0], [45.5, 0, 19, 0], [24.5, 0, 21, 0]] },
  { photo: 'bicak', at: [[95, 9, 4, -88], [34.3, 2, 2.3, 177], [16.8, 2.1, 2.5, 177]] },
  { photo: 'catal', at: [[95.5, 23, 4, -94], [57, 2, 3.2, 183], [33.1, 3.6, 3.4, 183]] },
  { photo: 'cay', at: [[89, 4.5, 18, 5], [93.3, 20.7, 10.5, 4], [54, 11.9, 11, 4]] },
  // Telefonda solda oturan, uste yakin
  { photo: 'tabak-dolu-2', at: [[0, 33.2, 34, 0], [55, 100, 19, -30], [35.7, 102, 21, -30]] },
  { photo: 'catal', at: [[6, 26.4, 4, 92], [43.6, 102, 3.2, -3], [27.4, 101.8, 3.4, -3]] },
  { photo: 'bicak', at: [[4.4, 39.9, 4, 87], [66.5, 102, 2.3, 3], [47.3, 100.9, 2.5, 3]] },
  // Telefonda solda oturan, alta yakin
  { photo: 'tabak', at: [[0, 67.1, 34, 0], [100, 44.4, 19, 0], [68.2, 0, 21, 0]] },
  { photo: 'catal', at: [[5, 60.2, 4, 88], [95.5, 57.4, 3.2, -92], [76.6, 4.5, 3.4, 178]] },
  { photo: 'bicak', at: [[6, 73.6, 4, 94], [95.5, 32.3, 2.3, -88], [59.9, 3.6, 2.5, 184]] },
  { photo: 'cay-yarim', at: [[26.2, 65.8, 17.5, 0], [78.4, 96, 10.5, 0], [51.8, 87.1, 11, 0]] },
  // Telefonda sagda oturan, alta yakin
  { photo: 'tabak-dolu', at: [[100, 81.3, 34, 165], [0, 52.5, 19, 20], [86.9, 101.7, 21, 40]] },
  { photo: 'bicak', at: [[95, 74.4, 4, -92], [4.5, 65.3, 2.3, 87], [93.8, 98.2, 2.5, -3]] },
  { photo: 'catal', at: [[94.5, 88.3, 4, -87], [5, 40, 3.2, 92], [77.2, 104.3, 3.4, 4]] },
  { photo: 'cay', at: [[74, 82.6, 18, -3], [16.4, 55.6, 10.5, 3], [97.5, 87.1, 11, 3]] },
  // Recelin oteki ikisi
  { photo: 'recel-sol', at: [[48.8, 65.8, 24, 7], [67.5, 44.7, 12, 6], [56.6, 33.4, 13, 6]] },
  { photo: 'recel-sag', at: [[76.5, 65, 24, -8], [81.3, 42.4, 12, -7], [66.7, 29.6, 13, -7]] },
];
