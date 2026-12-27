# portfolio-website

Situs portofolio statis satu halaman, dibuat dengan [Astro](https://astro.build) dan TypeScript.

## Menjalankan

Butuh Node.js 22.23.4 atau lebih baru.

```bash
npm install
```

```bash
npm run dev
```

Untuk build produksi (hasilnya ada di `dist/`):

```bash
npm run build
```

Untuk memeriksa tipe data konten:

```bash
npm run check
```

## Mengubah konten

Semua teks ada di `src/data/profile.ts`. Teks berawalan `[Isi]` masih placeholder.
Nama perusahaan, teknologi, email, dan tautan LinkedIn juga masih contoh.

## Struktur

```
src/
  data/profile.ts     konten dan urutan bagian
  styles/tokens.css   warna, font, dan jarak (nilai tema)
  styles/global.css   gaya dasar
  layouts/            kerangka HTML
  components/         header, footer, dan tiap bagian halaman
  pages/index.astro   merangkai bagian sesuai urutan di profile.ts
```

## Menambah bagian baru

1. Tambahkan `{ id, label }` ke `sections` di `src/data/profile.ts`.
2. Buat komponennya di `src/components/` dengan pembungkus `<Section id="...">`.
3. Daftarkan di objek `views` di `src/pages/index.astro`.
