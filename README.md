# 🌿 Rayhon Milliy Taomlari — TMA (Telegram Mini App)

Mijoz paneli — React 18 + Vite + TailwindCSS + Zustand + Framer Motion

## 🚀 O'rnatish va ishga tushirish

```bash
# 1. Papkaga kiring
cd rayhon-tma

# 2. Kutubxonalarni o'rnating
npm install

# 3. Dev serverini ishga tushiring
npm run dev

# 4. Build qilish
npm run build
```

Keyin brauzerda: http://localhost:5173

## 📂 Fayl tuzilmasi

```
src/
├── api/           menuService.js     — Mock data
├── components/
│   ├── common/    LanguageSwitcher
│   ├── layout/    Header, TabBar, MobileLayout
│   ├── menu/      FoodCard, CategoryBar, SearchBar
│   ├── cart/      CartItem
│   └── feedback/  VoiceFeedback
├── hooks/
├── i18n/          uz.json, ru.json, en.json
├── pages/         Splash, Home, Cart, Feedback, Success
├── store/         useCartStore, useAppStore
└── lib/
```

## ✅ Funksiyalar

- 🌍 **3 til**: O'zbek, Rus, Ingliz (localStorage saqlash)
- 🍽️ **Menyu**: Kategoriyalar, qidiruv, 2-ustunli grid
- 👀 **Quick View**: Drawer uslubida batafsil ko'rish
- 🛒 **Smart Cart**: Zustand + persist, animatsiyalar
- 🎤 **Ovozli feedback**: MediaRecorder API bilan
- 🎉 **Success Page**: Konfetti animatsiyasi
- 📱 **Mobile-first**: Telegram Mini App UX
