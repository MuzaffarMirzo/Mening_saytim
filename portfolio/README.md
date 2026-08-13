# Muzaffar Boydadayev — Portfolio

AI Engineer · IT Mentor · IoT Specialist shaxsiy portfolio sayti.

## Ishga tushirish (lokal)

**Talab qilinadi:** Node.js 18+

```bash
npm install
npm run dev
```

## Production uchun build

```bash
npm run build
npm run preview
```

## Vercel'ga deploy qilish

1. Ushbu papkani GitHub repo sifatida yuklang (yoki to'g'ridan-to'g'ri Vercel CLI orqali deploy qiling).
2. https://vercel.com/new orqali repo'ni import qiling — Vercel Vite loyihasini avtomatik aniqlaydi (`vite.config.ts` mavjud, `vercel.json` ham qo'shilgan).
3. Yoki terminal orqali:
   ```bash
   npm i -g vercel
   vercel
   ```
4. Qo'shimcha environment o'zgaruvchilar shart emas — sayt to'liq statik (client-side) React ilovasi.
