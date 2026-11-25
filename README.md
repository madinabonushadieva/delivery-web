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
| Material UI v6 | Tugmalar (Button) |
| shadcn/ui (Base UI) | O'chirish tasdiqi dialog oynasi |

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

**3. Ishga tushirish**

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

---

## Foydalanish

### Kuryerlarni ko'rish

Hech qanday hisob kerak emas — `/couriers` sahifasiga o'ting, ro'yxat avtomatik yuklanadi.

### Qo'shish / Tahrirlash / O'chirish

Bu amallar uchun tizimga kirish kerak:

1. `/login` sahifasiga o'ting
2. **Ro'yxatdan o'tish** yorlig'ini tanlang — ism, email va parol (kamida 6 belgi) kiriting
3. Keyin **Kirish** yorlig'ida email va parol bilan kiring
4. `/couriers` sahifasida forma va tugmalar paydo bo'ladi

> O'chirish tugmasi bosilganda tasdiqlash oynasi chiqadi — tasodifiy o'chirishdan himoya.

---

## Loyiha tuzilmasi

```
src/
├── api.js                  # fetch asosida login/register so'rovlari
├── auth.jsx                # AuthContext — token saqlash
├── services/
│   └── courierService.js   # Axios bilan CRUD so'rovlari
├── pages/
│   ├── Home.jsx
│   ├── Couriers.jsx
│   └── Login.jsx
└── components/
    ├── Navbar.jsx
    ├── Footer.jsx
    ├── CourierCard.jsx     # Kuryer kartasi
    ├── CourierForm.jsx     # Qo'shish/tahrirlash formasi
    ├── DeleteDialog.jsx    # shadcn dialog — o'chirish tasdiqi
    └── ui/                 # shadcn komponentlari
```

---

## Build (ishlab chiqarish versiyasi)

```bash
npm run build
```

`dist/` papkasida tayyor fayllar hosil bo'ladi. Istalgan static hosting'ga (Netlify, Vercel, GitHub Pages) joylash mumkin.

---

## Litsenziya

MIT
