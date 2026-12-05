# umed.aripovv — портфолио

Сайти портфолио барои web developer. **React + Vite**, CSS-и компонентӣ, забони асосӣ тоҷикӣ, дизайни light boutique.

## Скриптҳо

| Амал | Фармон |
| --- | --- |
| Таҳия | `npm run dev` |
| Санҷиш | `npm run lint` |
| Билд | `npm run build` |
| Санҷиши прод | `npm run preview:host` |

## Deploy

### Vercel (асосӣ)

Қадамҳои пурра: **[VERCEL.md](./VERCEL.md)**

Лоиҳа тайёр аст: `vercel.json`, `framework: vite`, `dist/`, SPA rewrites, cache барои расмҳо.

```bat
cd /d "C:\Users\умед17\Desktop\партфолио._umed_it__"
npx vercel login
npx vercel --prod
```

*(дар CMD; агар лозим бошад `npm.cmd` истифода баред)*

### Netlify (ихтиёрӣ)

**[DEPLOY.md](./DEPLOY.md)** — drag & drop папкаи `dist`.

## Маълумотро иваз кардан

Ҳама дар **`src/data/site.js`**:

- `profile` — ном, логотип
- `meta` — сарлавҳа, description, `siteUrl` (пас аз deploy)
- `hero`, `projects`, `portfolioNote`, `about`, `contact`
- `marquee`, `header`

Скриншотҳо:

- `public/images/hero/` — hero
- `public/images/shohon/` — Сихкабоби Шоҳон
- `public/images/lavash/` — Лаваш Гайс

## Сохтор

```
src/data/site.js       ← ҳамаи матнҳо
src/components/
public/images/
dist/                  ← пас аз build (инро deploy кунед)
```