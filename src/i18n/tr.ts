/**
 * Turkce sozluk. Diger dillerin tip semasi bu dosyadan turer
 * (Translation = typeof tr), yani en.ts veya ru.ts icinde eksik
 * birakilan her anahtar derleme hatasi verir.
 *
 * Menu, isletmenin paylastigi listedir. Fiyat bilincli olarak yazilmaz.
 */
export const tr = {
  code: 'tr',
  htmlLang: 'tr',
  locale: 'tr_TR',
  /** Dil secicide gorunen ad. */
  name: 'Türkçe',
  short: 'TR',
  /** Bu dilin kok yolu. */
  path: '/',

  seo: {
    title: 'Yayla Yemek Evi | Pamuklu’da köy kahvaltısı ve ev yemekleri',
    description:
      'Karpaz yolunda, Pamuklu’da ağaçların altında serpme kahvaltı ve ev yemekleri. ' +
      'Salıdan pazara 08.00–24.00 arası açığız. Rezervasyon için 0533 847 10 10.',
    keywords:
      'köy kahvaltısı, serpme kahvaltı, Pamuklu Köyü, İskele, Karpaz, Kuzey Kıbrıs, KKTC, ev yemekleri',
  },

  /** Date.getDay() sirasi: 0 = Pazar. */
  weekdays: ['pazar', 'pazartesi', 'salı', 'çarşamba', 'perşembe', 'cuma', 'cumartesi'],

  nav: {
    main: 'Ana menü',
    skip: 'İçeriğe geç',
    open: 'Sayfa menüsünü aç',
    close: 'Kapat',
    language: 'Dil seçimi',
    menu: 'Menü',
    garden: 'Bahçemiz',
    about: 'Hakkımızda',
    reserve: 'Rezervasyon',
    /** Dar telefonda ust cubuktaki dugme. */
    call: 'Ara',
  },

  /** Acilista, saate gore. Telefonda tek satira sigmali. */
  status: {
    /** Hazir HTML'de ve ilk cizimde, canli durum gelene kadar. */
    hours: '08.00 – 24.00',
    /** Gece yarisi kapanan gunler, yani bugunku saatlerle hepsi. */
    openUntilMidnight: 'Gece yarısına kadar açığız',
    open: 'Şu an açığız',
    /** day: ertelenen acilisin gunu, bugun aciliyorsa bos. */
    closed: (time: string, day = 'bugün') => `Kapalı · Açılış ${day} ${time.replace(':', '.')}`,
  },

  hero: {
    title: ['Bir çay daha', 'koyayım mı?'],
    tagline: 'Pamuklu Köyü’nde doğanın içinde, doğal lezzetler ve serpme köy kahvaltısı sizi bekliyor',
    menu: 'Menüye bak',
    directions: 'Yol tarifi',
    imageAlt: 'Elinde araba anahtarıyla masadan kalkan misafirin önüne bir bardak daha çay konuyor.',
  },

  menu: {
    title: 'Menü',
    label: 'Menü bölümleri',
    breakfast: {
      title: 'Kahvaltı',
      /** items: [tabagin fotografi (src/assets), ad]. Tabagin masadaki yeri style.css'te, ayni adla (.spread). */
      items: [
        ['yumurta', 'Sahanda yumurta'],
        ['borek', 'Su böreği'],
        ['hellim', 'Izgara hellim'],
        ['beyaz-peynir', 'Beyaz peynir'],
        ['orgu-peyniri', 'Örgü peyniri'],
        ['tereyagi', 'Tereyağı'],
        ['bal', 'Bal'],
        ['recel', 'Üç çeşit ev reçeli'],
        ['pekmez', 'Armut pekmezi'],
        ['aci-sos', 'Acı sos'],
        ['siyah-zeytin', 'Siyah zeytin'],
        ['cakistes', 'Çakıstes'],
        ['domates', 'Domates'],
        ['salatalik', 'Salatalık'],
        ['patates', 'Patates kızartması'],
        ['ekmek', 'Köy ekmeği'],
        ['meyve', 'Meyve'],
        ['kahve', 'Türk kahvesi'],
        ['cay', 'Sınırsız çay'],
      ],
    },
    /** Her bolumun ilk yemegi kategori dugmesinde de gorunur. */
    dishes: [
      {
        title: 'Ana yemekler',
        note: 'Yanında salata ve patates kızartması',
        items: [
          ['kofte', 'Izgara köfte'],
          ['snitzel', 'Tavuk şnitzel'],
          ['izgara-tavuk', 'Izgara tavuk'],
          ['kofte-snitzel', 'Köfte ve şnitzel'],
        ],
      },
      {
        title: 'Çorbalar',
        note: 'Yanında salata ve zeytin',
        items: [
          ['mercimek-corbasi', 'Mercimek çorbası'],
          ['yogurt-corbasi', 'Yoğurt çorbası'],
          ['tavuk-corbasi', 'Tavuk çorbası'],
        ],
      },
      {
        title: 'Atıştırmalıklar',
        note: 'Menemeni küçük ya da büyük isteyebilirsiniz.',
        items: [
          ['menemen', 'Menemen'],
          ['omlet', 'Omlet'],
          ['salata', 'Salata'],
          ['patates', 'Patates kızartması'],
        ],
      },
    ],
  },

  review: {
    /** 26 Aralik 2026: 4,9 puan, 463 yorum. Degisirse uc dilde de guncelleyin. */
    score: '4,9',
    count: 'Google’da 450+ yorum',
  },

  garden: {
    title: 'Bahçemiz',
    intro: 'Kalabalıksanız uzun masalara buyurun.',
    next: 'Sonraki fotoğraf',
    /** [dosya, gormeyen ziyaretciye okunan aciklama]. Fotografin ustune yazi konmaz. */
    photos: [
      ['avlu', 'Taş döşeli avluda ahşap çardağın yanında mor çiçekler var.'],
      ['masalar', 'Ağaçların gölgesinde uzun ahşap masalar sıralanıyor.'],
      ['ev', 'Taş evin kapısının üstünde ahşap bir Yayla Yemek Evi tabelası asılı.'],
      ['findik', 'İki bardak çayın arasında bir kâse fındık ve pembe tavşan biçiminde bir fındık kıracağı var.'],
      ['tabela', 'Yol kenarındaki ahşap tabelada Yayla Yemek Evi yazıyor.'],
    ],
  },

  about: {
    title: ['Hani biz', 'kalkıyorduk?'],
    text: 'Tariflerimiz Karadeniz’den. Yemeklerimizi Kıbrıs’ın ürünleriyle yapıyoruz. Bir kısmını da kendimiz yetiştiriyoruz.',
    directions: 'Yol tarifi al',
    imageAlt: 'Aynı iki misafir masada gülüşürken araba anahtarı boş çay bardaklarının yanında duruyor.',
  },

  footer: {
    line: 'Yine bekleriz.',
    pages: 'Bölümler',
    follow: 'Bize ulaşın',
    language: 'Dil',
    email: 'E-posta',
    /** Acilis ve "Hakkimizda" sahnesi ile menudeki masa uretilmistir (DESIGN.md, "Fotograflar"). */
    note: 'İki çay sahnesi ve menüdeki boş masa yapay zekâyla üretildi. Yemek fotoğrafları gerçek.',
    /** {dev} yerine siteyi gelistirenin adi kalin yazilir. */
    credit: '{dev} tarafından geliştirilmiştir',
  },
};

export type Translation = typeof tr;
