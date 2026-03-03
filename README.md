# Astro JS Starter Template 🚀

Template eksklusif yang memadukan ekosistem Astro dengan UI modern. 

## 🛠️ Stack Teknologi

- **Astro** - Static Site Generator & SSR framework yang super cepat.
- **Tailwind CSS** - Utility-first CSS framework untuk styling yang cepat dan konsisten.
- **Vanilla Extract** - Type-safe, Zero-runtime CSS-in-TS untuk styling komponen terisolasi.
- **Three.js** - 3D library untuk membuat background interaktif dan partikel.
- **Anime.js** - Library animasi JavaScript yang ringan untuk menganimasikan elemen DOM dan Three.js.

## 📁 Struktur Direktori

- `src/layouts/Layout.astro`: Layout utama aplikasi dengan konfigurasi global CSS dan typography Tailwind.
- `src/pages/index.astro`: Halaman utama dengan hero section dan komponen 3D.
- `src/components/ThreeBackground.astro`: Komponen canvas Three.js modular untuk efek partikel interaktif.
- `src/styles/`: Direktori untuk styling Vanilla Extract (`.css.ts`) maupun file konfigurasi CSS.

## 🚀 Cara Menjalankan Project

1. Pastikan Anda berada di dalam folder project:
   ```bash
   cd e:\wamp64\www\kerjaan\astro-starter
   ```

2. Install semua dependencies:
   ```bash
   npm install
   ```

3. Jalankan development server:
   ```bash
   npm run dev
   ```

4. Buka browser dan arahkan ke `http://localhost:4321`

## 🎨 Kustomisasi

- **Warna & Tema:** Anda dapat mengubah konfigurasi warna Tailwind di `tailwind.config.mjs` atau `src/styles/global.css`.
- **Vanilla Extract:** Contoh penggunaan Vanilla Extract ada di `src/styles/button.css.ts` yang diterapkan di komponen tombol halaman utama.
- **Animasi Three.js:** Untuk memodifikasi partikel 3D, buka `src/components/ThreeBackground.astro` dan sesuaikan warna (hex) dan parameter geometri.
