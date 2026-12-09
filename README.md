# OWA kontent plan — dekabr 2026

Open Web Academy marketing jamoasi uchun dekabr oyining kontent kalendari: 15 ta karusel, 10 ta dumaloq video va 60 ta Stories. Jamoa har bir postning holatini belgilaydi, postlarni kalendarda boshqa kunga sudrab ko'chiradi va holat doskasida ustundan ustunga o'tkazadi.

## Tarkib

| Fayl | Vazifasi |
| --- | --- |
| `index.html` | Kirish sahifasi (login va parol) |
| `api/plan.js` | Kontent rejani faqat kirgan foydalanuvchiga ko'rsatadi: `/kalendar`, `/doska`, `/jadval`, `/karusel`, `/stories`, `/kampaniya`, `/auditoriya`, `/savollar` |
| `api/_page.js` | Reja sahifasining o'zi (avtomatik yaratilgan) |
| `api/login.js`, `api/logout.js`, `api/_auth.js` | Kirish va chiqish, 30 kunlik sessiya cookie |
| `api/status.js` | Holatlarni saqlaydigan API (Upstash Redis) |
| `vercel.json` | Sahifa manzillari |

Hech qanday build yoki `npm install` kerak emas.

## Vercelga joylash

1. [vercel.com/new](https://vercel.com/new) sahifasida shu repozitoriyni **Import** qiling. Framework: **Other**, boshqa sozlama kerak emas. **Deploy** tugmasini bosing.
2. **Settings → Environment Variables** bo'limida ikkita o'zgaruvchi qo'shing: `TEAM_USER` (login) va `TEAM_PASSWORD` (parol). Ularni repoga yozmang. Bu qadamsiz hech kim kira olmaydi.
3. Loyiha ichida **Storage → Create Database → Upstash (Redis)** ni tanlang, bepul tarifni oling va shu loyihaga ulang. Vercel `KV_REST_API_URL` va `KV_REST_API_TOKEN` o'zgaruvchilarini o'zi qo'shadi. Bu qadamsiz reja ochiladi, lekin holatlar saqlanmaydi.
4. **Deployments → Redeploy** qiling.

## Foydalanish

- Saytni ochganda kirish sahifasi chiqadi. Login va parol bilan kiring; brauzer 30 kun eslab qoladi. Chiqish tugmasi menyuning o'ng tomonida.
- Har bo'lim alohida sahifada; menyudan o'ting.
- Holatni tugmalar, katakchalar orqali bir nechtasini birdan yoki sudrab o'zgartirish mumkin.
- Boshqalarning o'zgarishlari har 15 soniyada yangilanadi.
- Parolni o'zgartirsangiz, hamma qaytadan kirishi kerak bo'ladi.
