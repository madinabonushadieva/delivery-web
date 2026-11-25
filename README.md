# 🛵 Delivery Web

Kuryerlarni boshqarish uchun React ilovasi. Ro'yxatga olish, kirish va kuryerlar bo'yicha to'liq CRUD (qo'shish, ko'rish, tahrirlash, o'chirish) funksiyalari mavjud.

**Demo backend:** https://delivery-api-c2y8.onrender.com

---

## Texnologiyalar

| Vosita | Maqsad |
|---|---|
| React 18 + Vite | UI framework va build tool |
| React Router v6 | Sahifalar orasida navigatsiya |
| Axios | HTTP so'rovlar (GET, POST, PUT, DELETE) |
| Tailwind CSS v4 | Stillar |
| Material UI v9 | Forma (TextField), Button, Alert, Snackbar — yagona `theme.js` orqali |
| shadcn/ui (Base UI) | Dialog, Card, Badge, Input, Label, Skeleton |

---

## Ishga tushirish

### Talablar

Kompyuteringizda quyidagilar o'rnatilgan bo'lishi kerak:

- [Node.js](https://nodejs.org) — v18 yoki undan yuqori
- npm (Node.js bilan birga keladi)

Tekshirish:

```bash
node -v
npm -v
```

### Qadamlar

**1. Repozitoriyani klonlash**

```bash
git clone https://github.com/USERNAME/delivery-web.git
cd delivery-web
```

**2. Kutubxonalarni o'rnatish**

```bash
npm install
```

**3. (ixtiyoriy) API manzili**

`.env.example` ni `.env` ga nusxalang va `VITE_API_URL` ni o'zgartiring. Berilmasa demo backend ishlatiladi.

**4. Ishga tushirish**

```bash
npm run dev
```

Brauzerda oching: [http://localhost:5173](http://localhost:5173)

---

## Sahifalar

| Yo'l | Sahifa | Tavsif |
|---|---|---|
| `/` | Bosh sahifa | Xizmat haqida ma'lumot |
| `/couriers` | Kuryerlar | Ro'yxat ko'rish, qo'shish, tahrirlash, o'chirish |
| `/login` | Kirish | Ro'yxatdan o'tish va tizimga kirish |
| `*` | 404 | Topilmagan sahifa |

---

## Foydalanish

### Kuryerlarni ko'rish

Hech qanday hisob kerak emas — `/couriers` sahifasiga o'ting, ro'yxat avtomatik yuklanadi.

### Qo'shish / Tahrirlash / O'chirish

Bu amallar uchun tizimga kirish kerak:

1. `/login` sahifasiga o'ting
2. **Ro'yxatdan o'tish** yorlig'ini tanlang — ism, email va parol (kamida 6 belgi) kiriting
3. Keyin **Kirish** yorlig'ida email va parol bilan kiring
4. `/couriers` sahifasida **Yangi kuryer** tugmasi, **Tahrirlash** va **O'chirish** tugmalari paydo bo'ladi

Forma maydonlari tekshiriladi (ism, email, telefon, transport). Muvaffaqiyatli amaldan keyin xabar (Snackbar) chiqadi. Sessiya tugasa (401) foydalanuvchi avtomatik chiqariladi.

> O'chirish tugmasi bosilganda tasdiqlash oynasi chiqadi — tasodifiy o'chirishdan himoya.

---

## Loyiha tuzilmasi

```
src/
├── api.js                  # yagona axios klient (token + 401 ni ushlash)
├── auth.jsx                # AuthContext — token saqlash, sessiya tugashi
├── theme.js                # Material UI temasi (ranglar index.css bilan bir xil)
├── services/
│   ├── courierService.js   # Kuryerlar CRUD
│   └── authService.js      # login / register
├── pages/
│   ├── Home.jsx
│   ├── Couriers.jsx
│   └── Login.jsx
└── components/
    ├── Navbar.jsx
    ├── Footer.jsx
    ├── CourierCard.jsx         # shadcn Card + Badge, MUI Button
    ├── CourierFormDialog.jsx   # Qo'shish/tahrirlash (MUI TextField + validatsiya)
    ├── DeleteDialog.jsx        # O'chirish tasdiqi
    └── ui/                     # shadcn komponentlari (button, dialog, card, badge, input, label, skeleton)
```

---

## Stillash qoidalari

- Ranglar faqat `src/index.css` dagi CSS o'zgaruvchilarida (`--brand`, `--night` ...) — Tailwind (`bg-brand`), shadcn (`--primary`) va MUI (`theme.js`) bir xil paletdan foydalanadi.
- MUI stillari `mui` CSS layerida, shuning uchun Tailwind klasslari ularni `!important`siz bosib o'ta oladi.

## Build (ishlab chiqarish versiyasi)

```bash
npm run build
```

`dist/` papkasida tayyor fayllar hosil bo'ladi. Istalgan static hosting'ga (Netlify, Vercel, GitHub Pages) joylash mumkin.

---

## Litsenziya

MIT
