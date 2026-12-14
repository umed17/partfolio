export const LOCALES = ['tg', 'ru', 'en']

export const LOCALE_LABELS = { tg: 'TJ', ru: 'RU', en: 'EN' }

export const LOCALE_HTML = { tg: 'tg', ru: 'ru', en: 'en' }

const shared = {
  profileName: 'Арипов Умед',
  profileNameLatin: 'Umed Aripov',
  projectNames: ['Чони Ош', 'Сихкабоби Шоҳон', 'Лаваш Гайс'],
}

const tg = {
  skipLink: 'Ба мундариҷа гузаштан',
  meta: {
    title: 'umed.aripovv — Сайтҳои фармоиши онлайн',
    description:
      'Сайтҳои замонавии фармоиши онлайн барои тарабхонаҳо, қаҳвахонаҳо ва мағозаҳо. Душанбе.',
  },
  nav: [
    { id: 'projects', label: 'Лоиҳаҳо' },
    { id: 'pricing', label: 'Нархҳо' },
    { id: 'about', label: 'Дар бораи ман' },
    { id: 'contact', label: 'Тамос' },
  ],
  header: {
    availability: 'Омода барои ҳамкорӣ',
    location: 'Душанбе',
    discuss: 'Муҳокима',
    menuOpen: 'Кушодани меню',
    menuClose: 'Пӯшидани меню',
  },
  hero: {
    eyebrow: 'Сайтҳо барои бизнес',
    title: 'Сайтҳое месозам, ки фармоиш меоранд.',
    subtitle:
      'Ман барои тарабхонаҳо, қаҳвахонаҳо ва мағозаҳо сайтҳои замонавии фармоиши онлайн месозам: меню ё каталог, сабад, қабул кардани заказ ва пардохт.',
    worksLink: 'Корҳо',
    primaryCta: 'Дидани лоиҳаҳо',
    secondaryCta: 'Ҳамкорӣ мекунем?',
  },
  projects: {
    kicker: 'Портфолио',
    title: 'Лоиҳаҳои интихобшуда',
    subtitle: 'Намунаҳои сайтҳои онлайн-заказ барои бизнес.',
    screenshotPlaceholder: 'Скриншоти лоиҳа',
    items: {
      'choni-osh': {
        category: 'Тарабхона · Онлайн-заказ',
        description:
          'Сомонаи фармоиши таомҳои миллӣ бо меню, сабад ва расондан.',
        tags: ['Menu', 'Cart', 'Delivery'],
      },
      'sihkabobi-shohon': {
        category: 'Кафе · Онлайн-заказ',
        description:
          'Менюи сихкабоб, интихоби порсия ва фармоиши зуд аз телефон.',
        tags: ['Responsive', 'Order Form', 'UI Design'],
      },
      'lavash-gays': {
        category: 'Фастфуд · Онлайн-заказ',
        description:
          'Каталоги фастфуд бо сабад, иловаҳо ба фармоиш ва пардохт.',
        tags: ['Catalog', 'Cart', 'Payment'],
      },
    },
  },
  pricing: {
    kicker: 'Нархҳои ибтидоӣ',
    title: 'Ба шумо чи лозим?',
    hint: 'Нархҳои ибтидоӣ. Пахш кунед.',
  },
  pricingTiers: [
    {
      id: 'site',
      label: 'СОМОНА',
      price: '$280',
      note: 'Тарҳ дар 2–3 рӯз — ройгон.',
      cta: 'Лоиҳаро муҳокима кунем',
    },
    {
      id: 'restaurant',
      label: 'РЕСТОРАН',
      price: '$500',
      note: '',
      cta: '',
    },
    {
      id: 'bot',
      label: 'БОТ',
      price: '$135',
      note: '',
      cta: '',
    },
    {
      id: 'crm',
      label: 'CRM',
      price: '$350',
      note: '',
      cta: '',
    },
  ],
  portfolioNote: {
    kicker: 'Шаффофият',
    title: 'Ин лоиҳаҳо — кори ҳақиқии ман',
    lead:
      'Чони Ош, Сихкабоби Шоҳон ва Лаваш Гайс — сайтҳое ҳастанд, ки ман худам барои ҳамин бизнесҳо сохтаам. Ман инҳоро дар портфолио гузоштаам, то ба соҳибони тарабхонаҳо равшан бошад: ин намунаи низомӣ нест, кори амалӣ аст.',
    paragraphs: [
      'Ба бизнеси Шумо ҳам метавонам ҳамин намуди сайт созам — меню ё каталог, сабад, қабули заказ ва пардохт.',
      'Муштарӣ фармоишро онлайн медиҳад: саволҳои такрорӣ кам мешаванд, кормандон вақти зиёдро барои зангҳои бемаҳдуд сарф намекунанд.',
      'Сайти дуруст метавонад фармоиш ва даромадро зиёд кунад.',
    ],
    cta: 'Барои бизнеси худ мехоҳед?',
  },
  about: {
    kicker: 'Дар бораи ман',
    title: 'Код барои рушди бизнес.',
    caption: shared.profileName,
    text:
      'Дар Душанбе зиндагӣ мекунам. Ба ман маъқул аст, ки тамоми роҳро худам тай мекунам — аз ғоя сари қаҳва то сомонаи тайёр. Ба бизнесҳо кӯмак мекунам, ки таом ва хидматро онлайн фурӯшанд — аз Instagram ва WhatsApp то сабад ва пардохт.',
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
  testimonials: {
    kicker: 'Андешаҳо',
    title: 'Андешаҳо',
    leave: 'Андеша гузоштан',
    items: [
      {
        id: '1',
        rating: 5,
        text:
          'Сайти фармоишро зуд тайёр карданд. Муштариён аз телефон фармоиш медиҳанд, зангҳо кам шуд.',
        author: 'Соҳиби тарабхона',
      },
      {
        id: '2',
        rating: 5,
        text:
          'Меню ва сабад барои кафе мо хеле қулай аст. Дизайн тоза ва осон барои истифода.',
        author: 'Кафе · Душанбе',
      },
    ],
  },
  contact: {
    kicker: 'Тамос',
    title: 'Барои бизнесатон сайти фармоиши онлайн лозим аст?',
    text: 'Ба ман дар WhatsApp нависед — идеяи шуморо муҳокима мекунем ва роҳи беҳтарини сохтани сайтро меёбем.',
    whatsapp: 'Навиштан дар WhatsApp',
    instagram: 'Instagram',
  },
  discuss: {
    stepOf: (n, total) => `${n} аз ${total}`,
    close: 'Пӯшидан',
    next: 'Давом',
    back: 'Бозгашт',
    submit: 'Фиристодан',
    successTitle: 'Ташаккур!',
    successText: 'Пайғом ба WhatsApp кушода мешавад — онро фиристед.',
    steps: [
      {
        title: 'ЧИ КОР КУНЕМ?',
        field: 'service',
        type: 'single',
        options: [
          { value: 'site', label: 'Сайт' },
          { value: 'landing', label: 'Landing Page' },
          { value: 'corporate', label: 'Сомонаи ширкат' },
          { value: 'store', label: 'Интернет-мағоза' },
          { value: 'webapp', label: 'Веб барнома' },
          { value: 'telegram', label: 'Telegram-бот' },
          { value: 'unknown', label: 'Намедонам' },
        ],
      },
      {
        title: 'ДАР БОРАИ ЛОИҲА',
        field: 'details',
        type: 'textarea',
        label: 'Чи кор кардан лозим аст',
        optional: 'ихтиёрӣ',
        placeholder:
          'Масалан: сайт барои қаҳвахона, то фармоиш онлайн қабул шавад',
      },
      {
        title: 'Барои Шумо ҳоло чӣ муҳимтар аст?',
        field: 'priority',
        type: 'single',
        options: [
          { value: 'speed', label: 'Суръат', hint: 'Зуд ҷорӣ кардан' },
          { value: 'quality', label: 'Сифат', hint: 'Бе шарм нишон додан' },
          { value: 'price', label: 'Нарх', hint: 'Дар доираи бюджет' },
        ],
      },
      {
        title: 'БЮДЖЕТ ЧИ ҚАДАР?',
        field: 'budget',
        type: 'single',
        options: [
          { value: 'under3k', label: 'то 3 000 сомонӣ' },
          { value: '3k-7k', label: '3 000–7 000 сомонӣ' },
          { value: '7k-15k', label: '7 000–15 000 сомонӣ' },
          { value: 'unknown', label: 'Ҳанӯз намедонам' },
        ],
      },
      {
        title: 'ЧИ ТАВР БА ШУМО ТАМОС ГИРАМ?',
        field: 'contact',
        type: 'contact',
        intro:
          'Канали дилхоҳро интихоб кунед ва рақам ё номи корбарии худро нависед — мо ба шумо муроҷиат мекунем.',
        nameLabel: 'Номи шумо',
        namePlaceholder: 'Ном',
        channelLabel: 'Канали тамос',
        contactHandleLabel: 'Тамоси шумо',
        channels: [
          {
            value: 'telegram',
            label: 'Telegram',
            placeholder: '@username ё линки Telegram',
          },
          {
            value: 'whatsapp',
            label: 'WhatsApp',
            placeholder: '+992 XX XXX XX XX',
          },
          {
            value: 'instagram',
            label: 'Instagram',
            placeholder: '@username',
          },
          {
            value: 'phone',
            label: 'Телефон',
            placeholder: '+992 XX XXX XX XX',
          },
        ],
      },
    ],
  },
  marquee: [
    'WEB DEVELOPER',
    'САЙТИ ФАРМОИШ',
    'ONLINE STORES',
    'MOBILE-FIRST',
    'UMED.ARIPOVV',
  ],
}

const ru = {
  skipLink: 'Перейти к содержимому',
  meta: {
    title: 'umed.aripovv — Сайты онлайн-заказа',
    description:
      'Современные сайты заказа для ресторанов, кафе и магазинов. Душанбе.',
  },
  nav: [
    { id: 'projects', label: 'Работы' },
    { id: 'pricing', label: 'Цены' },
    { id: 'about', label: 'Обо мне' },
    { id: 'contact', label: 'Контакты' },
  ],
  header: {
    availability: 'Открыт для проектов',
    location: 'Душанбе',
    discuss: 'Обсудить',
    menuOpen: 'Открыть меню',
    menuClose: 'Закрыть меню',
  },
  hero: {
    eyebrow: 'Сайты для бизнеса',
    title: 'Магазины и боты, которые работают на вас.',
    subtitle:
      'Делаю современные сайты онлайн-заказа для ресторанов, кафе и магазинов: меню или каталог, корзина, приём заказов и оплата.',
    worksLink: 'Работы',
    primaryCta: 'Смотреть работы',
    secondaryCta: 'Обсудить проект?',
  },
  projects: {
    kicker: 'Портфолио',
    title: 'Избранные проекты',
    subtitle: 'Примеры сайтов онлайн-заказа для бизнеса.',
    screenshotPlaceholder: 'Скриншот проекта',
    items: {
      'choni-osh': {
        category: 'Ресторан · Онлайн-заказ',
        description:
          'Сайт заказа национальных блюд с меню, корзиной и доставкой.',
        tags: ['Menu', 'Cart', 'Delivery'],
      },
      'sihkabobi-shohon': {
        category: 'Кафе · Онлайн-заказ',
        description: 'Меню с кебабом, выбор порции и быстрый заказ с телефона.',
        tags: ['Responsive', 'Order Form', 'UI Design'],
      },
      'lavash-gays': {
        category: 'Фастфуд · Онлайн-заказ',
        description:
          'Каталог фастфуда с корзиной, добавками к заказу и оплатой.',
        tags: ['Catalog', 'Cart', 'Payment'],
      },
    },
  },
  pricing: {
    kicker: 'Стартовые цены',
    title: 'Что вам нужно?',
    hint: 'Стартовые цены. Нажмите.',
  },
  pricingTiers: [
    {
      id: 'site',
      label: 'САЙТ',
      price: '$280',
      note: 'Макет за 2–3 дня — бесплатно.',
      cta: 'Обсудим проект',
    },
    {
      id: 'restaurant',
      label: 'РЕСТОРАН',
      price: '$500',
      note: '',
      cta: '',
    },
    {
      id: 'bot',
      label: 'БОТ',
      price: '$135',
      note: '',
      cta: '',
    },
    {
      id: 'crm',
      label: 'CRM',
      price: '$350',
      note: '',
      cta: '',
    },
  ],
  portfolioNote: {
    kicker: 'Прозрачность',
    title: 'Эти проекты — моя реальная работа',
    lead:
      'Чони Ош, Сихкабоби Шоҳон и Лаваш Гайс — сайты, которые я сам сделал для этих бизнесов. Я показываю их в портфолио, чтобы владельцам ресторанов было понятно: это не шаблон, а живой продукт.',
    paragraphs: [
      'Для вашего бизнеса могу сделать такой же сайт — меню или каталог, корзина, заказ и оплата.',
      'Клиент заказывает онлайн: меньше повторяющихся вопросов, меньше бесконечных звонков.',
      'Правильный сайт может заметно увеличить заказы и доход.',
    ],
    cta: 'Нужно для вашего бизнеса?',
  },
  about: {
    kicker: 'Обо мне',
    title: 'Код для роста бизнеса.',
    caption: 'Арипов Умед',
    text:
      'Живу в Душанбе. Мне нравится проходить весь путь сам — от идеи за кофе до готового сайта. Помогаю бизнесу продавать еду и услуги онлайн — от Instagram и WhatsApp до корзины и оплаты.',
    skillsTitle: 'Навыки',
    skills: [
      'HTML / CSS',
      'JavaScript',
      'React',
      'Online Stores',
      'UI / UX Design',
      'Mobile-first',
    ],
  },
  testimonials: {
    kicker: 'Отзывы',
    title: 'Мнения',
    leave: 'Оставить отзыв',
    items: [
      {
        id: '1',
        rating: 5,
        text:
          'Сайт заказа сделали быстро. Клиенты заказывают с телефона, звонков стало меньше.',
        author: 'Владелец ресторана',
      },
      {
        id: '2',
        rating: 5,
        text:
          'Меню и корзина для нашего кафе очень удобные. Чистый дизайн и простое использование.',
        author: 'Кафе · Душанбе',
      },
    ],
  },
  contact: {
    kicker: 'Контакты',
    title: 'Нужен сайт онлайн-заказа для вашего бизнеса?',
    text: 'Напишите в WhatsApp — обсудим идею и найдём лучший способ сделать сайт.',
    whatsapp: 'Написать в WhatsApp',
    instagram: 'Instagram',
  },
  discuss: {
    stepOf: (n, total) => `${n} из ${total}`,
    close: 'Закрыть',
    next: 'Дальше',
    back: 'Назад',
    submit: 'Отправить заявку',
    successTitle: 'Спасибо!',
    successText: 'Откроется WhatsApp — отправьте сообщение.',
    steps: [
      {
        title: 'ЧТО НУЖНО СДЕЛАТЬ?',
        field: 'service',
        type: 'single',
        options: [
          { value: 'site', label: 'Сайт' },
          { value: 'landing', label: 'Landing Page' },
          { value: 'corporate', label: 'Корпоративный сайт' },
          { value: 'store', label: 'Интернет-магазин' },
          { value: 'webapp', label: 'Web-приложение' },
          { value: 'telegram', label: 'Telegram-бот' },
          { value: 'unknown', label: 'Не знаю' },
        ],
      },
      {
        title: 'РАССКАЖИТЕ, ЧТО НУЖНО',
        field: 'details',
        type: 'textarea',
        label: 'Что нужно сделать',
        optional: 'необязательно',
        placeholder:
          'Например: сайт для кофейни, чтобы принимать заказы онлайн',
      },
      {
        title: 'ЧТО ДЛЯ ВАС СЕЙЧАС ВАЖНЕЕ?',
        field: 'priority',
        type: 'single',
        options: [
          { value: 'speed', label: 'Скорость', hint: 'Запуститься как можно скорее' },
          { value: 'quality', label: 'Качество', hint: 'Чтобы было не стыдно показать' },
          { value: 'price', label: 'Цена', hint: 'Уложиться в бюджет' },
        ],
      },
      {
        title: 'КАКОЙ БЮДЖЕТ?',
        field: 'budget',
        type: 'single',
        options: [
          { value: 'under3k', label: 'до 3 000 сомони' },
          { value: '3k-7k', label: '3 000–7 000 сомони' },
          { value: '7k-15k', label: '7 000–15 000 сомони' },
          { value: 'unknown', label: 'Пока не знаю' },
        ],
      },
      {
        title: 'КАК С ВАМИ СВЯЗАТЬСЯ?',
        field: 'contact',
        type: 'contact',
        intro:
          'Выберите канал и укажите свой контакт — мы напишем вам.',
        nameLabel: 'Как вас зовут',
        namePlaceholder: 'Ваше имя',
        channelLabel: 'Канал связи',
        contactHandleLabel: 'Ваш контакт',
        channels: [
          {
            value: 'telegram',
            label: 'Telegram',
            placeholder: '@username или ссылка',
          },
          {
            value: 'whatsapp',
            label: 'WhatsApp',
            placeholder: '+992 XX XXX XX XX',
          },
          {
            value: 'instagram',
            label: 'Instagram',
            placeholder: '@username',
          },
          {
            value: 'phone',
            label: 'Телефон',
            placeholder: '+992 XX XXX XX XX',
          },
        ],
      },
    ],
  },
  marquee: [
    'WEB DEVELOPER',
    'ОНЛАЙН-ЗАКАЗ',
    'ONLINE STORES',
    'MOBILE-FIRST',
    'UMED.ARIPOVV',
  ],
}

const en = {
  skipLink: 'Skip to content',
  meta: {
    title: 'umed.aripovv — Online ordering websites',
    description:
      'Modern online ordering sites for restaurants, cafés and shops. Dushanbe.',
  },
  nav: [
    { id: 'projects', label: 'Work' },
    { id: 'pricing', label: 'Pricing' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ],
  header: {
    availability: 'Open for projects',
    location: 'Dushanbe',
    discuss: 'Discuss',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
  },
  hero: {
    eyebrow: 'Sites for business',
    title: 'Shops and bots that work for you.',
    subtitle:
      'I build modern online ordering websites for restaurants, cafés and shops: menu or catalog, cart, order intake and payment.',
    worksLink: 'Work',
    primaryCta: 'View projects',
    secondaryCta: 'Let’s collaborate?',
  },
  projects: {
    kicker: 'Portfolio',
    title: 'Selected projects',
    subtitle: 'Online ordering sites built for real businesses.',
    screenshotPlaceholder: 'Project screenshot',
    items: {
      'choni-osh': {
        category: 'Restaurant · Online order',
        description:
          'National food ordering site with menu, cart and delivery.',
        tags: ['Menu', 'Cart', 'Delivery'],
      },
      'sihkabobi-shohon': {
        category: 'Café · Online order',
        description: 'Kebab menu, portion picker and quick mobile checkout.',
        tags: ['Responsive', 'Order Form', 'UI Design'],
      },
      'lavash-gays': {
        category: 'Fast food · Online order',
        description: 'Fast-food catalog with cart, add-ons and payment.',
        tags: ['Catalog', 'Cart', 'Payment'],
      },
    },
  },
  pricing: {
    kicker: 'Starting prices',
    title: 'What do you need?',
    hint: 'Starting prices. Tap to expand.',
  },
  pricingTiers: [
    {
      id: 'site',
      label: 'WEBSITE',
      price: '$280',
      note: 'Layout in 2–3 days — free.',
      cta: 'Discuss the project',
    },
    {
      id: 'restaurant',
      label: 'RESTAURANT',
      price: '$500',
      note: '',
      cta: '',
    },
    {
      id: 'bot',
      label: 'BOT',
      price: '$135',
      note: '',
      cta: '',
    },
    {
      id: 'crm',
      label: 'CRM',
      price: '$350',
      note: '',
      cta: '',
    },
  ],
  portfolioNote: {
    kicker: 'Transparency',
    title: 'These projects are my real work',
    lead:
      'Choni Osh, Sihkabobi Shohon and Lavash Gays are sites I built myself for these businesses. I show them so restaurant owners see it’s not a template — it’s production work.',
    paragraphs: [
      'I can build the same for your business — menu or catalog, cart, orders and payment.',
      'Customers order online: fewer repeated questions and fewer endless phone calls.',
      'A solid site can significantly increase orders and revenue.',
    ],
    cta: 'Want this for your business?',
  },
  about: {
    kicker: 'About',
    title: 'Code for business growth.',
    caption: 'Umed Aripov',
    text:
      'I live in Dushanbe. I like owning the full path — from an idea over coffee to a shipped website. I help businesses sell food and services online — from Instagram and WhatsApp to cart and payment.',
    skillsTitle: 'Skills',
    skills: [
      'HTML / CSS',
      'JavaScript',
      'React',
      'Online Stores',
      'UI / UX Design',
      'Mobile-first',
    ],
  },
  testimonials: {
    kicker: 'Reviews',
    title: 'Thoughts',
    leave: 'Leave a review',
    items: [
      {
        id: '1',
        rating: 5,
        text:
          'The ordering site was delivered quickly. Customers order from their phones; calls dropped.',
        author: 'Restaurant owner',
      },
      {
        id: '2',
        rating: 5,
        text:
          'Menu and cart for our café are very convenient. Clean design and easy to use.',
        author: 'Café · Dushanbe',
      },
    ],
  },
  contact: {
    kicker: 'Contact',
    title: 'Need an online ordering site for your business?',
    text: 'Message me on WhatsApp — we’ll discuss your idea and the best way to build.',
    whatsapp: 'Message on WhatsApp',
    instagram: 'Instagram',
  },
  discuss: {
    stepOf: (n, total) => `${n} of ${total}`,
    close: 'Close',
    next: 'Next',
    back: 'Back',
    submit: 'Send request',
    successTitle: 'Thank you!',
    successText: 'WhatsApp will open — send the message.',
    steps: [
      {
        title: 'WHAT DO YOU NEED?',
        field: 'service',
        type: 'single',
        options: [
          { value: 'site', label: 'Website' },
          { value: 'landing', label: 'Landing page' },
          { value: 'corporate', label: 'Corporate site' },
          { value: 'store', label: 'Online store' },
          { value: 'webapp', label: 'Web app' },
          { value: 'telegram', label: 'Telegram bot' },
          { value: 'unknown', label: 'Not sure' },
        ],
      },
      {
        title: 'TELL US WHAT YOU NEED',
        field: 'details',
        type: 'textarea',
        label: 'What to build',
        optional: 'optional',
        placeholder: 'e.g. a coffee shop site to take orders online',
      },
      {
        title: 'WHAT MATTERS MOST RIGHT NOW?',
        field: 'priority',
        type: 'single',
        options: [
          { value: 'speed', label: 'Speed', hint: 'Launch ASAP' },
          { value: 'quality', label: 'Quality', hint: 'Proud to show it' },
          { value: 'price', label: 'Price', hint: 'Stay on budget' },
        ],
      },
      {
        title: 'WHAT’S THE BUDGET?',
        field: 'budget',
        type: 'single',
        options: [
          { value: 'under3k', label: 'up to 3,000 somoni' },
          { value: '3k-7k', label: '3,000–7,000 somoni' },
          { value: '7k-15k', label: '7,000–15,000 somoni' },
          { value: 'unknown', label: 'Not sure yet' },
        ],
      },
      {
        title: 'HOW CAN WE REACH YOU?',
        field: 'contact',
        type: 'contact',
        intro:
          'Pick a channel and enter your handle or number — we’ll contact you.',
        nameLabel: 'Your name',
        namePlaceholder: 'Name',
        channelLabel: 'Contact channel',
        contactHandleLabel: 'Your contact',
        channels: [
          {
            value: 'telegram',
            label: 'Telegram',
            placeholder: '@username or link',
          },
          {
            value: 'whatsapp',
            label: 'WhatsApp',
            placeholder: '+992 XX XXX XX XX',
          },
          {
            value: 'instagram',
            label: 'Instagram',
            placeholder: '@username',
          },
          {
            value: 'phone',
            label: 'Phone',
            placeholder: '+992 XX XXX XX XX',
          },
        ],
      },
    ],
  },
  marquee: [
    'WEB DEVELOPER',
    'ONLINE ORDERING',
    'ONLINE STORES',
    'MOBILE-FIRST',
    'UMED.ARIPOVV',
  ],
}

export const translations = { tg, ru, en }

export function getProjectName(id, locale) {
  const names = {
    'choni-osh': { tg: 'Чони Ош', ru: 'Чони Ош', en: 'Choni Osh' },
    'sihkabobi-shohon': {
      tg: 'Сихкабоби Шоҳон',
      ru: 'Сихкабоби Шоҳон',
      en: 'Sihkabobi Shohon',
    },
    'lavash-gays': {
      tg: 'Лаваш Гайс',
      ru: 'Лаваш Гайс',
      en: 'Lavash Gays',
    },
  }
  return names[id]?.[locale] ?? id
}