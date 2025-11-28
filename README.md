## CineVerse

Zamonaviy glassmorphism uslubida yozilgan statik kino katalogi. Loyiha HTML, CSS va vanilla JS yordamida qurilgan bo‘lib, 500 ta avtomatik generatsiya qilingan kino ma’lumotlarini o‘z ichiga oladi.

### Xususiyatlar
- Bosh sahifa: hero, yangi/mashhur gridlar, 4K posterlarni ko‘rsatuvchi glassmorphic dizayn.
- Global qidiruv: har bir sahifada modal qidiruv (janr, kategoriya, rejissor bo‘yicha real-vaqt filtr).
- Kinolar sahifasi: qidiruv, janr va format bo‘yicha filtr, yil/reyting sort, watchlist va "Yana yuklash" lazy rendering.
- Kino tafsilotlari: URL `?id` parametri, premiera sanasi, kategoriya, treyler iframe va watchlist tugmasi.
- Aloqa va ro‘yxatdan o‘tish sahifalari: premium UI, form validatsiyasi, localStorage saqlash.
- Watchlist va ro‘yxatdan o‘tgan foydalanuvchilar localStorage’da saqlanadi.

### Ishga tushirish
1. Reponi yuklab oling yoki papkani oching.
2. Har qanday statik serverga ehtiyoj yo‘q; `index.html` faylini brauzerda ochish kifoya.
3. `movies.html` sahifasida 500 ta kino asta-sekin yuklanadi (20 tadan).

### Tuzilma
- `index.html`, `movies.html`, `movie.html`, `about.html`, `contact.html`, `register.html`
- `style.css` — umumiy dizayn, global qidiruv, register hero va responsive qoidalar.
- `movies-data.js` — 500 ta kino/serial ma’lumoti (kategoriya, premiyera sanasi, 4K posterlar).
- `app.js` — sahifa logikasi, filtrlar, watchlist, form validatsiyasi.

### Litsenziya
Ma’lumotlar ta’limiy maqsadlarda yaratilgan; real API integratsiyasi yo‘q.

