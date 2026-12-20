# Happy Birthday Digital Card — React Edition

Kartu ucapan ulang tahun digital interaktif yang telah dikonversi ke **React + Vite** dengan nuansa warna mewah:

- **Champagne Beige**: `#F2E5C6`
- **Sand Gold**: `#F2D9A0`
- **Burgundy**: `#75162D`
- **Dark Maroon**: `#560B18`
- **Deep Wine**: `#3B010B`

---

## Fitur Utama

- **Opening Editorial**: Header tanggal elegan dengan garis tipografi Sand Gold (tanpa badge).
- **Gift Box 3D**: Kotak hadiah Burgundy/Dark Maroon dengan pita Sand Gold, kilauan, getaran layar, dan confetti.
- **Interactive Calendar**: Kalender otomatis sesuai tahun & bulan di konfigurasi, dengan tombol tanggal spesial untuk memunculkan kejutan kecil.
- **Closing Letter Card**: Kartu penutup berbingkai garis tipis emas yang rapi.
- **Love Letter View**: Animasi hujan hati & formasi hati `"I love you"` dengan kartu pesan interaktif (klik tombol, panah keyboard, atau swipe di HP).
- **Responsive Design**: Nyaman dibuka di desktop, tablet, maupun ponsel.

---

## Menjalankan Proyek

```bash
npm install
npm run dev
```

Untuk build produksi:

```bash
npm run build
npm run preview
```

---

## Kustomisasi

Semua teks, nama, tanggal, kalender, dan daftar pesan terpusat di [src/config.js](src/config.js):

```javascript
export const CONFIG = {
  name: "[nama]",
  nickname: "[nama]",
  date: "January 31",
  monthYear: "January 2025",
  year: 2025,
  monthIndex: 0, // 0 = Januari, 1 = Februari, dst.
  specialDay: 31,
  author: "dari seseorang yang peduli",
};
```

---

## Struktur Proyek

```text
index.html
package.json
vite.config.js
src/
  main.jsx
  App.jsx
  config.js
  index.css
  components/
    ParticleCanvas.jsx
    ProgressDots.jsx
    OpeningSection.jsx
    GiftSection.jsx
    HeartSection.jsx
    ClosingSection.jsx
    LovePage.jsx
```
