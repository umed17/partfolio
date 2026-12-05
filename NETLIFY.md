# Deploy дар Netlify — бе SMS (бо GitHub)

Лоиҳа **пурра барои Netlify тайёр аст**:

- `netlify.toml` — build + `dist/` + SPA redirect
- `public/_redirects` — backup барои роутинг
- Репо: `https://github.com/umed17/partfolio`

---

## Роҳ 1 — Бо GitHub *(тавсия, бе телефон)*

### 1. Netlify

1. Кушоед: **https://app.netlify.com/signup**
2. **Sign up with GitHub** (тугмаи GitHub, на телефон).
3. Иҷозат диҳед Netlify ба GitHub дастрасӣ дошта бошад.

### 2. Лоиҳаро import кунед

1. **Add new site → Import an existing project**
2. **Deploy with GitHub** → репозитории **`umed17/partfolio`**-ро интихоб кунед.
3. Танзимот **автоматӣ** аз `netlify.toml` мехонад:

| Майдон | Қимат |
| --- | --- |
| Branch | `main` |
| Build command | `npm run build` |
| Publish directory | `dist` |

4. **Deploy site** → 1–3 дақиқа интизор шавед.
5. Линк: `https://random-name.netlify.app`

### 3. Номи зебо (ихтиёрӣ)

**Site configuration → Domain management → Options → Edit site name**

Масалан: `umed-aripovv` → `https://umed-aripovv.netlify.app`

### 4. Пас аз deploy — `siteUrl`

Дар `src/data/site.js`:

```js
meta: {
  siteUrl: 'https://umed-aripovv.netlify.app',
}
```

Пуш ба GitHub — Netlify **автоматӣ** дубора build мекунад:

```bat
cd /d "C:\Users\умед17\Desktop\партфолио._umed_it__"
git add src/data/site.js
git commit -m "Set Netlify site URL"
git push
```

---

## Роҳ 2 — Бе GitHub (drag & drop)

Агар GitHub истифода намехоҳед:

```bat
cd /d "C:\Users\умед17\Desktop\партфолио._umed_it__"
npm.cmd run build
```

1. **Add new site → Deploy manually**
2. Папкаи **`dist`**-ро партоед.

Ҳар тағйир → боз `npm run build` → дубора upload.

---

## Чеклист

- [ ] Саҳифа кушода мешавад
- [ ] Скриншотҳо намоён аст
- [ ] WhatsApp кушода мешавад
- [ ] Дар телефон меню кор мекунад
- [ ] Линк дар Instagram bio гузошта шуд

## Instagram

**Edit profile → Website** → линки Netlify.

---

## Навсозии сайт (баъдҳо)

Кодро иваз кунед → `git push` (роҳ 1) ё `npm run build` + upload `dist` (роҳ 2).