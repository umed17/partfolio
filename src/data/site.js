// Config — matнҳо дар src/i18n/translations.js

const choniOshScreenshots = [
  { file: '01-home.png', alt: 'Чони Ош' },
  { file: '02-branches.png', alt: 'Чони Ош' },
  { file: '03-cart.png', alt: 'Чони Ош' },
  { file: '04-checkout.png', alt: 'Чони Ош' },
]

const sihkabobiShohonScreenshots = [
  { file: '01-home.png', alt: 'Сихкабоби Шоҳон' },
  { file: '02-menu.png', alt: 'Сихкабоби Шоҳон' },
  { file: '03-cart.png', alt: 'Сихкабоби Шоҳон' },
  { file: '04-checkout.png', alt: 'Сихкабоби Шоҳон' },
]

const lavashGaysScreenshots = [
  { file: '01-home.png', alt: 'Лаваш Гайс' },
  { file: '02-menu.png', alt: 'Лаваш Гайс' },
  { file: '03-combo.png', alt: 'Лаваш Гайс' },
  { file: '04-cart.png', alt: 'Лаваш Гайс' },
  { file: '05-checkout.png', alt: 'Лаваш Гайс' },
]

const site = {
  profile: {
    displayName: 'umed.aripovv',
    logoText: 'umed.aripovv',
    role: 'Web Developer',
  },

  meta: {
    defaultLocale: 'tg',
    siteUrl: 'https://partfolio-rywa.netlify.app',
    ogImage: '/images/hero/01-home.png',
  },

  hero: {
    phoneScreenshots: choniOshScreenshots,
    phoneSlideIntervalMs: 4500,
  },

  projects: {
    items: [
      {
        id: 'choni-osh',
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

  contact: {
    whatsapp: {
      url: 'https://wa.me/message/E5T5R2W2CAV3F1',
    },
    instagram: {
      handle: 'umed.aripovv',
      url: 'https://instagram.com/_umed_it__',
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