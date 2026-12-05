# Deploy дар Vercel — qadam ba qadam

Лоиҳа барои **Vercel** тайёр аст (`vercel.json`, build, SPA, расмҳо).

---

## Роҳ A — аз браузер (бо GitHub) *(тавсия)*

### 1. Лоиҳаро дар GitHub гузоред

Агар ҳанӯз git надоред, дар **CMD**:

```bat
cd /d "C:\Users\умед17\Desktop\партфолио._umed_it__"
git init
git add .
git commit -m "Portfolio ready for Vercel"
```

Баъд дар [github.com](https://github.com) → **New repository** → ном (мисол `umed-portfolio`).

GitHub дастурҳоро нишон медиҳад — онҳоро иҷро кунед (`git remote add`, `git push`).

### 2. Vercel

1. Кушоед: [https://vercel.com/signup](https://vercel.com/signup) (бо GitHub ворид шавед).
2. **Add New… → Project**.
3. Репозитории `umed-portfolio`-ро интихоб кунед → **Import**.
4. Танзимот автоматӣ мешавад *(Vite)*:

| Майдон | Қимат |
| --- | --- |
| Framework Preset | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |

5. **Deploy** → 1–2 дақиқа интизор шавед.
6. Линк: `https://nome-i-loihai.vercel.app`

---

## Роҳ B — бе GitHub (танҳо CMD)

Дар **CMD** (на PowerShell, агар npm мушкил дошта бошад):

```bat
cd /d "C:\Users\умед17\Desktop\партфолио._umed_it__"
npm.cmd install
npx vercel login
npx vercel
```

- Аввалин бор саволҳо: **Set up and deploy?** → **Y**
- **Which scope?** → ҳисоби шумо
- **Link to existing project?** → **N**
- **Project name?** → `umed-aripovv` (ё дилхоҳ)
- **In which directory is your code?** → Enter (ҷорӣ)

Барои **версияи асосӣ (production)**:

```bat
npx vercel --prod
```

Линк дар terminal намоиш дода мешавад.

---

## Пас аз deploy

Дар `src/data/site.js`:

```js
meta: {
  siteUrl: 'https://YOUR-NAME.vercel.app',
}
```

Баъд:

```bat
npm.cmd run build
git add . && git commit -m "Update siteUrl" && git push
```

*(Роҳ B: дубора `npx vercel --prod`)*

Ин барои preview дар Instagram/WhatsApp беҳтар аст.

---

## Санҷиш

- [ ] Саҳифа кушода мешавад
- [ ] Скриншотҳо (`/images/...`) кор мекунанд
- [ ] WhatsApp кушода мешавад
- [ ] Дар телефон меню кор мекунад

## Хатогиҳои маъмул

| Мушкил | Ҳал |
| --- | --- |
| `npm` дар PowerShell | **CMD** + `npm.cmd` истифода баред |
| Саҳифаи саҳиф 404 | `vercel.json` аллакай ҳаст — redeploy кунед |
| Расмҳо нест | `public/images/` бояд дар репо бошад, пас `npm run build` |