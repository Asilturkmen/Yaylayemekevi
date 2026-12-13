export const tr = {
  code: 'tr', htmlLang: 'tr', locale: 'tr_TR', name: 'Türkçe', path: '/',
  seo: {
    title: 'Yayla Yemek Evi | Pamuklu Köyü’nde kahvaltı ve ev yemekleri',
    description: 'Karpaz yolunda, Pamuklu Köyü’nde serpme köy kahvaltısı, peynirli börek ve ev yemekleri. Yayla Yemek Evi’nin menüsü, çalışma saatleri ve yol tarifi.',
    keywords: 'Karpaz, Pamuklu, İskele, Kuzey Kıbrıs, serpme köy kahvaltısı, ev yemekleri, peynirli börek',
  },
  nav: {
    main: 'Ana menü', footer: 'Alt menü', skip: 'İçeriğe geç', open: 'Menüyü aç', close: 'Kapat',
    reserve: 'Rezervasyon', language: 'Dil seçimi', home: 'Ana Sayfa', menu: 'Menümüz',
    about: 'Hikâyemiz', gallery: 'Galeri', contact: 'İletişim',
  },
  hero: {
    place: 'Pamuklu Köyü, Kuzey Kıbrıs',
    tagline: 'Karpaz yolunda, ağaçların gölgesinde serpme köy kahvaltısı ve ev yemekleri.',
    menu: 'Menüyü Keşfet', directions: 'Yol Tarifi Al', since: '2018’den beri', family: 'Aile işletmesi',
  },
  menu: {
    labels: ['Kahvaltı', 'Çorba', 'Yemek', 'Atıştırmalık', 'İçecek'],
    title: 'Soframızdan',
    categories: [
      {
        title: 'Kahvaltı', description: 'Serpme köy kahvaltısı',
        dishes: [
          'Köy ekmeği, tereyağı, domates, salatalık, siyah zeytin ve çakıstes',
          'Örgü peyniri, lor peyniri ve ızgara hellim',
          'Bal, armut pekmezi, üç çeşit ev yapımı reçel ve meyve',
          'Acı sos, beyaz peynirli börek, sahanda yumurta ve patates kızartması',
          'Sınırsız çay ve Türk kahvesi',
        ],
      },
      {
        title: 'Çorbalar', description: 'Salata ve zeytinle servis edilir.',
        dishes: ['Yoğurt çorbası', 'Tavuk çorbası', 'Mercimek çorbası'],
      },
      {
        title: 'Ana yemekler', description: 'Salata ve patates kızartmasıyla servis edilir.',
        dishes: ['Izgara köfte', 'Tavuk şnitzel', 'Izgara tavuk', 'Köfte ve şnitzel'],
      },
      {
        title: 'Atıştırmalıklar', description: '',
        dishes: ['Küçük menemen', 'Büyük menemen', 'Omlet', 'Salata', 'Patates kızartması'],
      },
      {
        title: 'İçecekler', description: '',
        dishes: ['Çay', 'Türk kahvesi', 'Nescafé', 'Bitki çayı', 'Su (0,5 L)', 'Ayran', 'Meyve suyu', 'Soğuk çay', 'Kola', 'Fanta', 'Sprite', 'Soda çeşitleri'],
      },
    ],
  },
  about: {
    title: 'Karpaz’da bir aile sofrası',
    first: '2018’de Pamuklu Köyü’nde Yayla Yemek Evi’nin kapılarını açtık. Karadeniz’den getirdiğimiz tariflere Kıbrıs’ta yetiştirdiğimiz ürünleri kattık.',
    second: 'Sabahları bahçede çayı demliyor, sofranın ortasına peynirli böreği koyuyoruz. Yolunuz öğleden sonra düşerse bir tabak ev yemeğine, vaktiniz darsa bir bardak çaya bekleriz.',
  },
  gallery: {
    title: 'Yayla’dan kareler', prev: 'Önceki fotoğraf', next: 'Sonraki fotoğraf', zoom: 'Fotoğrafı büyüt',
    alts: {
      sofra: 'Sahanda yumurta, börek ve çayla temsili köy kahvaltısı',
      hakkimizda: 'Bahçedeki ahşap masada serpme köy kahvaltısı', herosection: 'Yayla Yemek Evi’nin taş duvarlı girişi',
      slide2: 'Güneş alan verandada değirmen taşı ve çiçekler', slide3: 'Ağaçların gölgesindeki masalar',
      slide4: 'Çiçekli avlu ve ahşap çardak', slide5: 'Salata ve patatesle servis edilen şnitzel', slide6: 'Bahçeye çıkan taş yol',
    },
  },
  reviews: {
    title: 'Misafir defteri', more: 'Google’da tüm yorumlar', prev: 'Önceki yorum', next: 'Sonraki yorum',
    quotes: ['Anne eli değmiş lezzetli yemeklerini, taptaze salatasını yemeden dönmeyin.', 'Sahibi, sizi eski bir dost gibi karşılayan inanılmaz derecede sıcak bir insandır.', 'Harika yemekler ve olağanüstü konukseverlik!'],
  },
  visit: {
    title: 'Soframıza bekleriz', address: 'Pamuklu Köyü, İskele', region: 'Kuzey Kıbrıs', location: 'Konum',
    hours: 'Çalışma saatleri', days: 'Salı – Pazar', monday: 'Pazartesi', closed: 'Kapalı',
    nowOpen: 'Şu an açık', nowClosed: 'Şu an kapalı', map: 'Haritayı göster', viewMap: 'Google Haritalar’da aç',
    book: 'Masanızı ayırtın', hint: 'Rezervasyon için bizi arayın. Özellikle hafta sonları gelmeden önce yer ayırtmanızı öneririz.',
    call: 'Hemen ara', copy: 'Numarayı kopyala', copied: 'Numara kopyalandı', manual: 'Kopyalamak için numarayı seçin',
  },
};
export type Translation = typeof tr;
