# Deploy — umed.aripovv portfolio

**Netlify (тавсия):** [NETLIFY.md](./NETLIFY.md)

## 1. Тайёрӣ (ҳама ҷо якхела)

```bash
npm install
npm run lint
npm run build
npm run preview:host
```

Дар браузер кушоед: `http://127.0.0.1:4173`

Агар ҳама чиз дуруст бошад, файлиҳои тайёр дар **`dist/`** ҳастанд.

---

## 2. Netlify (осонтарин — бе git)

1. Дар [app.netlify.com](https://app.netlify.com) сабти ном кунед.
2. **Sites → Add new site → Deploy manually**.
3. Папкаи **`dist`**-ро drag & drop кунед.
4. URL медиҳад, мисол: `https://random-name.netlify.app`
5. **Site settings → Domain management** → номи дилхоҳ (агар дастрас бошад).

Файли `netlify.toml` ва `public/_redirects` аллакай барои SPA танзим шудаанд.

### Netlify бо Git (ихтиёрӣ)

1. Лоиҳаро дар GitHub гузоред.
2. Netlify → **Import from Git**.
3. Build command: `npm run build`
4. Publish directory: `dist`

---

## 3. Vercel

Ҳамаи қадамҳо: **[VERCEL.md](./VERCEL.md)**

---

## 4. Пас аз deploy

Дар `src/data/site.js`:

```js
meta: {
  siteUrl: 'https://YOUR-SITE.netlify.app',
}
```

Пас `npm run build` ва дубора upload кунед — барои Instagram/WhatsApp preview (og:image) беҳтар мешавад.

Линкро дар **Instagram bio** гузоред.

---

## Чеклист

- [ ] `npm run build` бе хато
- [ ] Скриншотҳо намоиш мешаванд (hero + 3 лоиҳа)
- [ ] Тугмаи WhatsApp кушода мешавад
- [ ] Дар телефон (mobile) меню кор мекунад
- [ ] `siteUrl` пур карда шуд (баъд аз аввалин deploy)