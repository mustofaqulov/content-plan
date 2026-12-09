# OWA kontent plan — dekabr 2026

Open Web Academy marketing jamoasi uchun dekabr oyining kontent kalendari: 15 ta karusel, 10 ta dumaloq video va 60 ta Stories. Jamoa har bir postning holatini belgilaydi, postlarni kalendarda boshqa kunga sudrab ko'chiradi va holat doskasida ustundan ustunga o'tkazadi.

## Tarkib

| Fayl | Vazifasi |
| --- | --- |
| `index.html` | Butun sahifa: kalendar, holat doskasi, jadval, karusel turlari, Stories, kampaniyalar, KPI |
| `api/status.js` | Holatlarni saqlaydigan API (Vercel funksiyasi, Upstash Redis) |

Hech qanday build yoki `npm install` kerak emas.

## Vercelga joylash

1. [vercel.com/new](https://vercel.com/new) sahifasida shu repozitoriyni **Import** qiling. Framework: **Other**, boshqa sozlama kerak emas. **Deploy** tugmasini bosing.
2. Loyiha ichida **Storage → Create Database → Upstash (Redis)** ni tanlang, bepul tarifni oling va shu loyihaga ulang. Vercel `KV_REST_API_URL` va `KV_REST_API_TOKEN` o'zgaruvchilarini o'zi qo'shadi.
3. **Settings → Environment Variables** bo'limida ikkita o'zgaruvchi qo'shing: `TEAM_USER` (login) va `TEAM_PASSWORD` (parol). Login va parolni jamoaga alohida ayting, ularni repoga yozmang.
4. **Deployments → Redeploy** qiling.

2–4-qadamlarsiz sahifa ochiladi, lekin faqat ko'rish uchun ishlaydi.

## Foydalanish

- Sahifaning "Kunma-kun reja" bo'limida ismingiz va jamoa parolini kiriting. Ular shu brauzerda eslab qolinadi.
- Holatni tugmalar, katakchalar orqali bir nechtasini birdan yoki sudrab o'zgartirish mumkin.
- Boshqalarning o'zgarishlari har 15 soniyada yangilanadi.

Sayt manzilini bilgan har kim holatlarni ko'ra oladi, o'zgartirish esa faqat parol bilan.
