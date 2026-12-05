// Ҳамаи матни сайтро аз ҳамин файл иваз кунед.

const choniOshScreenshots = [
  { file: '01-home.png', alt: 'Чони Ош — саҳифаи асосӣ' },
  { file: '02-branches.png', alt: 'Чони Ош — интихоби филиал' },
  { file: '03-cart.png', alt: 'Чони Ош — сабад' },
  { file: '04-checkout.png', alt: 'Чони Ош — оформлениеи заказ' },
]

const sihkabobiShohonScreenshots = [
  { file: '01-home.png', alt: 'Сихкабоби Шоҳон — саҳифаи асосӣ' },
  { file: '02-menu.png', alt: 'Сихкабоби Шоҳон — меню' },
  { file: '03-cart.png', alt: 'Сихкабоби Шоҳон — сабад' },
  { file: '04-checkout.png', alt: 'Сихкабоби Шоҳон — checkout' },
]

const lavashGaysScreenshots = [
  { file: '01-home.png', alt: 'Лаваш Гайс — саҳифаи асосӣ' },
  { file: '02-menu.png', alt: 'Лаваш Гайс — меню' },
  { file: '03-combo.png', alt: 'Лаваш Гайс — комбо' },
  { file: '04-cart.png', alt: 'Лаваш Гайс — сабад' },
  { file: '05-checkout.png', alt: 'Лаваш Гайс — расмият додани фармоиш' },
]

const site = {
  profile: {
    displayName: 'umed.aripovv',
    logoText: 'umed.aripovv',
    role: 'Web Developer',
  },

  meta: {
    title: 'umed.aripovv — Сайтҳои фармоиши онлайн',
    description:
      'Сайтҳои замонавии фармоиши онлайн барои тарабхонаҳо, қаҳвахонаҳо ва мағозаҳо. Портфолио: Чони Ош, Сихкабоби Шоҳон, Лаваш Гайс.',
    lang: 'tg',
    /** Пас аз deploy URL-и сайтро нависед, мисол: https://umed-aripovv.netlify.app */
    siteUrl: '',
    ogImage: '/images/hero/01-home.png',
  },

  nav: [
    { id: 'projects', label: 'Лоиҳаҳо' },
    { id: 'about', label: 'Дар бораи ман' },
    { id: 'contact', label: 'Тамос' },
  ],

  header: {
    availability: 'Омода барои ҳамкорӣ',
    location: 'Душанбе',
  },

  marquee: {
    items: [
      'WEB DEVELOPER',
      'САЙТИ ФАРМОИШ',
      'ONLINE STORES',
      'MOBILE-FIRST',
      'UI / UX',
      'UMED.ARIPOVV',
    ],
  },

  hero: {
    eyebrow: 'Сайтҳо барои бизнес',
    title: 'Сайтҳое месозам, ки фармоиш меоранд.',
    subtitle:
      'Ман барои тарабхонаҳо, қаҳвахонаҳо ва мағозаҳо сайтҳои замонавии фармоиши онлайн месозам: меню ё каталог, сабад, қабул кардани заказ ва пардохт.',
    primaryCta: { label: 'Дидани лоиҳаҳо', href: '#projects' },
    secondaryCta: { label: 'Ҳамкорӣ мекунем?', href: '#contact' },
    /** Скриншотҳо дар public/images/hero/ — барои иваз кардан танҳо номи файлро тағйир диҳед */
    phoneScreenshots: choniOshScreenshots,
    phoneSlideIntervalMs: 4500,
  },

  projects: {
    title: 'Лоиҳаҳои интихобшуда',
    subtitle: 'Намунаҳои сайтҳои онлайн-заказ барои бизнес.',
    screenshotPlaceholder: 'Скриншоти лоиҳа',
    items: [
      {
        id: 'choni-osh',
        name: 'Чони Ош',
        category: 'Тарабхона · Онлайн-заказ',
        description:
          'Сомонаи фармоиши таомҳои миллӣ бо меню, сабад ва расондан.',
        tags: ['Menu', 'Cart', 'Delivery'],
        technologies: ['React', 'Vite', 'CSS'],
        screenshotFolder: 'hero',
        screenshots: choniOshScreenshots,
        shotFit: 'contain',
        screenTone: 'cream',
        slideIntervalMs: 4500,
        screenshot: '',
        liveDemo: '',
        github: '',
      },
      {
        id: 'sihkabobi-shohon',
        name: 'Сихкабоби Шоҳон',
        category: 'Кафе · Онлайн-заказ',
        description:
          'Менюи сихкабоб, интихоби порсия ва фармоиши зуд аз телефон.',
        tags: ['Responsive', 'Order Form', 'UI Design'],
        technologies: ['React', 'Vite', 'CSS'],
        screenshotFolder: 'shohon',
        screenshots: sihkabobiShohonScreenshots,
        shotFit: 'cover-top',
        screenTone: 'rose',
        slideIntervalMs: 4500,
        screenshot: '',
        liveDemo: '',
        github: '',
      },
      {
        id: 'lavash-gays',
        name: 'Лаваш Гайс',
        category: 'Фастфуд · Онлайн-заказ',
        description:
          'Каталоги фастфуд бо сабад, иловаҳо ба фармоиш ва пардохт.',
        tags: ['Catalog', 'Cart', 'Payment'],
        technologies: ['React', 'Vite', 'CSS'],
        screenshotFolder: 'lavash',
        screenshots: lavashGaysScreenshots,
        shotFit: 'cover-top',
        screenTone: 'warm',
        slideIntervalMs: 4500,
        screenshot: '',
        liveDemo: '',
        github: '',
      },
    ],
  },

  portfolioNote: {
    kicker: 'Шаффофият',
    title: 'Ин лоиҳаҳо — кори ҳақиқии ман',
    lead:
      'Чони Ош, Сихкабоби Шоҳон ва Лаваш Гайс — сайтҳое ҳастанд, ки ман худам барои ҳамин бизнесҳо сохтаам. Ман инҳоро дар портфолио гузоштаам, то ба соҳибони тарабхонаҳо равшан бошад: ин намунаи низомӣ нест, кори амалӣ аст.',
    paragraphs: [
      'Ба бизнеси Шумо ҳам метавонам ҳамин намуди сайт созам — меню ё каталог, сабад, қабули заказ ва пардохт.',
      'Муштарӣ фармоишро онлайн медиҳад: саволҳои такрорӣ кам мешаванд, кормандон дигар вақти зиёдро барои зангҳои бемаҳдуд сарф намекунанд.',
      'Сайти дуруст метавонад фармоиш ва даромадро то ҳадди 10 маротиба зиёд кунад.',
    ],
    projectNames: ['Чони Ош', 'Сихкабоби Шоҳон', 'Лаваш Гайс'],
    cta: { label: 'Барои бизнеси худ мехоҳед?', href: '#contact' },
  },

  about: {
    title: 'Код барои рушди бизнес.',
    text: 'Ман web developer ҳастам. Ба бизнесҳо кӯмак мекунам, ки маҳсулот ва таомҳои худро онлайн фурӯшанд ва ба муштариён осонтар хизмат расонанд. Ҳар сайт барои истифода дар телефон тарҳрезӣ мешавад — зеро бисёр муштариён аз Instagram ва WhatsApp меоянд.',
    skillsTitle: 'Маҳоратҳо',
    skills: [
      'HTML / CSS',
      'JavaScript',
      'React',
      'Online Stores',
      'UI / UX Design',
      'Mobile-first',
    ],
  },

  contact: {
    title: 'Барои бизнесатон сайти фармоиши онлайн лозим аст?',
    text: 'Ба ман дар WhatsApp нависед — идеяи шуморо муҳокима мекунем ва роҳи беҳтарини сохтани сайтро меёбем.',
    whatsapp: {
      url: 'https://wa.me/message/E5T5R2W2CAV3F1',
      label: 'Навиштан дар WhatsApp',
    },
    instagram: {
      handle: 'umed.aripovv',
      url: 'https://instagram.com/_umed_it__',
      label: 'Навиштан дар Instagram',
    },
    email: '',
    telegram: '',
  },
}

export default site

export function screenshotSrc(filename) {
  if (!filename) return ''
  return `/images/screenshots/${filename}`
}
