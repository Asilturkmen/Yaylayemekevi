import type { Translation } from './tr';

export const en: Translation = {
  code: 'en',
  htmlLang: 'en',
  locale: 'en_GB',
  name: 'English',
  short: 'EN',
  path: '/en/',

  seo: {
    title: 'Yayla Yemek Evi | Village breakfast in Pamuklu, North Cyprus',
    description:
      'Stop for a village breakfast or a home-cooked meal in Pamuklu, on the road to Karpaz. ' +
      'Open Tuesday to Sunday, 8 am to midnight. Call +90 533 847 10 10.',
    keywords:
      'village breakfast, Turkish breakfast, Pamuklu, Iskele, Karpaz, North Cyprus, home cooking, restaurant',
  },

  weekdays: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],

  nav: {
    main: 'Main menu',
    skip: 'Skip to content',
    open: 'Open page menu',
    close: 'Close',
    language: 'Language',
    menu: 'Menu',
    garden: 'Our garden',
    about: 'About us',
    reserve: 'Book a table',
    call: 'Call',
  },

  status: {
    hours: '08:00 – 24:00',
    openUntilMidnight: 'Open until midnight',
    open: 'Open now',
    closed: (time, day = 'today') => `Closed · Opens ${day} at ${time}`,
  },

  hero: {
    title: ['More tea', 'before you go?'],
    tagline: 'Natural flavours and a village breakfast spread await you in Pamuklu, surrounded by nature',
    menu: 'See the menu',
    directions: 'Directions',
    imageAlt: 'A man is getting up, car keys in hand, as someone sets another glass of tea in front of him.',
  },

  menu: {
    title: 'Menu',
    label: 'Menu sections',
    breakfast: {
      title: 'Breakfast',
      items: [
        ['yumurta', 'Eggs in a copper pan'],
        ['borek', 'Su böreği (layered pastry)'],
        ['hellim', 'Grilled halloumi'],
        ['beyaz-peynir', 'White cheese'],
        ['orgu-peyniri', 'Braided cheese'],
        ['tereyagi', 'Butter'],
        ['bal', 'Honey'],
        ['recel', 'Three kinds of homemade jam'],
        ['pekmez', 'Pear molasses'],
        ['aci-sos', 'Hot sauce'],
        ['siyah-zeytin', 'Black olives'],
        ['cakistes', 'Cracked green olives'],
        ['domates', 'Tomatoes'],
        ['salatalik', 'Cucumber'],
        ['patates', 'Chips'],
        ['ekmek', 'Village bread'],
        ['meyve', 'Fruit'],
        ['kahve', 'Turkish coffee'],
        ['cay', 'Unlimited tea'],
      ],
    },
    dishes: [
      {
        title: 'Main dishes',
        note: 'Served with salad and chips',
        items: [
          ['kofte', 'Grilled köfte'],
          ['snitzel', 'Chicken schnitzel'],
          ['izgara-tavuk', 'Grilled chicken'],
          ['kofte-snitzel', 'Köfte and schnitzel'],
        ],
      },
      {
        title: 'Soups',
        note: 'Served with salad and olives',
        items: [
          ['mercimek-corbasi', 'Lentil soup'],
          ['yogurt-corbasi', 'Yoghurt soup'],
          ['tavuk-corbasi', 'Chicken soup'],
        ],
      },
      {
        title: 'Light meals',
        note: 'Choose a small or large menemen.',
        items: [
          ['menemen', 'Menemen'],
          ['omlet', 'Omelette'],
          ['salata', 'Salad'],
          ['patates', 'Chips'],
        ],
      },
    ],
  },

  review: {
    score: '4.9',
    count: '450+ reviews on Google',
  },

  garden: {
    title: 'Our garden',
    intro: 'If there’s a group of you, try one of the long tables.',
    photos: [
      ['avlu', 'Purple flowers grow beside the wooden pergola in the stone-paved courtyard.'],
      ['yol', 'A stone path leads under hanging green branches to tables in the shade.'],
      ['kahvalti', 'Cheese, jam, fried potatoes and tea sit on a wooden table in front of the trees.'],
      ['findik', 'Tea, a bowl of hazelnuts and a pink rabbit-shaped nutcracker sit on a kilim-patterned tablecloth.'],
      ['ev', 'A wooden Yayla Yemek Evi sign hangs over the door of the stone house.'],
    ],
  },

  about: {
    title: ['Weren’t we', 'just leaving?'],
    text: 'Our recipes come from the Black Sea region. We cook with Cypriot ingredients and grow some of them ourselves.',
    directions: 'Get directions',
    imageAlt: 'The two guests are laughing at the same table, the car keys beside the empty tea glasses.',
  },

  footer: {
    line: 'See you next time.',
    pages: 'On this page',
    follow: 'Get in touch',
    language: 'Language',
    email: 'Email',
    note: 'AI created both tea scenes and the table on the menu. The food images were made by AI from photos of our own dishes.',
    credit: 'Developed by {dev}',
  },
};
