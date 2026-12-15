# ArenaKita

Platform turnamen olahraga, dikembangkan dari wireframe Figma.

## Menjalankan

```
npm install
npm run dev
```

Buka http://localhost:5173. Untuk versi produksi: `npm run build`, hasilnya ada di folder `dist`.

## Teknologi

Vue 3 (Composition API, `<script setup>`), Vue Router, Tailwind CSS 4, Font Awesome, Vite.

## Halaman

| Rute | Halaman |
|---|---|
| `/` | Beranda |
| `/turnamen` | Daftar turnamen: pencarian, filter, paginasi |
| `/turnamen/:id` | Detail: Informasi, Jadwal, Klasemen, Bagan |
| `/daftar` | Formulir pendaftaran tim |
| `/tentang` | Tentang |
| `/kontak` | Kontak |
| `/login` | Login panitia (demo) |
| `/dashboard` | Dashboard panitia |

## Struktur

- `src/views` halaman
- `src/components` komponen yang dipakai ulang
- `src/data` data contoh
- `src/lib/jadwal.js` menghitung jadwal, klasemen, dan bagan dari skor
- `src/stores/arena.js` state aplikasi, disimpan di `localStorage`

Semua tim, lokasi, dan kontak adalah data contoh. Belum ada server: pendaftaran dan skor
tersimpan di browser masing-masing. Untuk mengembalikan data awal, hapus kunci
`arenakita:v1` di localStorage.
