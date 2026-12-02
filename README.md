# Delivery Dashboard

Kuryerlar va buyurtmalarni boshqarish uchun veb-ilova (frontend).

## Texnologiyalar

- React + Vite
- Axios
- Tailwind CSS
- Material UI (MUI)
- shadcn/ui
- i18next (uz / ru / en)

## O'rnatish

1. `npm install`
2. `.env.example` dan nusxa olib `.env` yarating va ichiga API manzilini yozing:
   ```
   VITE_API_URL=http://localhost:3000
   ```
3. `npm run dev`

## Imkoniyatlar

- Kuryerlar CRUD (qo'shish, tahrirlash, o'chirish, qidiruv, transport filtri)
- Buyurtmalar CRUD (jadval, qidiruv, status filtri, to'lov holati)
- O'zgartirish/o'chirish tugmalari faqat tizimga kirgan (tokenli) foydalanuvchiga ko'rinadi
- Uch tilli interfeys: o'zbek, rus, ingliz
- Responsive (mobil) dizayn

## Loyiha tuzilmasi

```
src/
├── api/          # axios instance va xato matnlari
├── components/   # UI komponentlar (bo'limlar, dialoglar, jadval)
├── pages/        # sahifalar (Home, Dashboard, Login, NotFound)
├── services/     # API so'rovlari (auth, kuryerlar, buyurtmalar)
└── i18n/         # tarjima fayllari (uz, ru, en)
```
