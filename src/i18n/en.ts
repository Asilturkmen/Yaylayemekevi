import type { Translation } from './tr';

export const en: Translation = {
  code: 'en', htmlLang: 'en', locale: 'en_GB', name: 'English', path: '/en/',
  seo: {
    title: 'Yayla Yemek Evi | Village breakfast & home cooking in Pamuklu',
    description: 'Find us in Pamuklu on the road to Karpaz for a Turkish village breakfast, handmade börek and home cooking. Explore our menu, opening hours and directions.',
    keywords: 'Karpaz, Pamuklu, İskele, North Cyprus, village breakfast, home cooking, Turkish breakfast',
  },
  nav: {
    main: 'Main navigation', footer: 'Footer navigation', skip: 'Skip to content', open: 'Open menu', close: 'Close',
    reserve: 'Book a table', language: 'Language', home: 'Home', menu: 'Menu', about: 'Our story', gallery: 'Gallery', contact: 'Contact',
  },
  hero: {
    place: 'Pamuklu Village, North Cyprus',
    tagline: 'A village breakfast to share and home-cooked meals under the trees on the road to Karpaz.',
    menu: 'Explore menu', directions: 'Directions', since: 'Since 2018', family: 'Family run',
  },
  menu: {
    labels: ['Breakfast', 'Soups', 'Mains', 'Snacks', 'Drinks'],
    title: 'At our table',
    categories: [
      {
        title: 'Breakfast', description: 'Village breakfast spread',
        dishes: [
          'Village bread, butter, tomatoes, cucumbers, black olives and cracked green olives (çakıstes)',
          'Braided cheese, cottage cheese and grilled halloumi',
          'Honey, pear molasses, three homemade jams and fruit',
          'Hot sauce, feta-filled pastry, fried eggs and chips',
          'Unlimited tea and Turkish coffee',
        ],
      },
      {
        title: 'Soups', description: 'Served with salad and olives.',
        dishes: ['Yoghurt soup', 'Chicken soup', 'Lentil soup'],
      },
      {
        title: 'Mains', description: 'Served with salad and chips.',
        dishes: ['Grilled meatballs', 'Chicken schnitzel', 'Grilled chicken', 'Meatballs and schnitzel'],
      },
      {
        title: 'Snacks', description: '',
        dishes: ['Small menemen', 'Large menemen', 'Omelette', 'Salad', 'Chips'],
      },
      {
        title: 'Drinks', description: '',
        dishes: ['Tea', 'Turkish coffee', 'Nescafé', 'Herbal tea', 'Water (0.5 L)', 'Ayran', 'Fruit juice', 'Iced tea', 'Cola', 'Fanta', 'Sprite', 'Sparkling mineral water'],
      },
    ],
  },
  about: {
    title: 'A family table in Karpaz',
    first: 'We opened Yayla Yemek Evi in Pamuklu in 2018. We brought recipes from the Black Sea coast and paired them with produce we grow here in Cyprus.',
    second: 'Each morning we brew tea in the garden and bring handmade börek to the table. Come by in the afternoon for a home-cooked meal or stop for a glass of tea on your way through.',
  },
  gallery: {
    title: 'Scenes from Yayla', prev: 'Previous photo', next: 'Next photo', zoom: 'Enlarge photo',
    alts: {
      sofra: 'Illustrative village breakfast with fried eggs, börek and tea', hakkimizda: 'Breakfast spread on a wooden garden table',
      herosection: 'Stone entrance to Yayla Yemek Evi', slide2: 'Millstone and flowers on the sunny veranda',
      slide3: 'Tables shaded by trees', slide4: 'Courtyard with flowers and a pergola', slide5: 'Chicken schnitzel with salad and chips', slide6: 'Stone path into the garden',
    },
  },
  reviews: {
    title: 'Guest book', more: 'All reviews on Google', prev: 'Previous review', next: 'Next review',
    quotes: ['Don’t leave without trying their delicious home cooking and wonderfully fresh salad.', 'The owner is incredibly warm and welcomes you like an old friend.', 'Great food and exceptional hospitality!'],
  },
  visit: {
    title: 'Join us at the table', address: 'Pamuklu Village, İskele', region: 'North Cyprus', location: 'Location',
    hours: 'Opening hours', days: 'Tuesday – Sunday', monday: 'Monday', closed: 'Closed',
    nowOpen: 'Open now', nowClosed: 'Closed now', map: 'Show map', viewMap: 'Open in Google Maps',
    book: 'Book a table', hint: 'Please call to reserve a table. We recommend booking ahead, especially at weekends.',
    call: 'Call now', copy: 'Copy number', copied: 'Number copied', manual: 'Select the number to copy it',
  },
};
