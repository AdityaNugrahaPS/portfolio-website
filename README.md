# portfolio-website

Situs portofolio statis satu halaman, dibuat dengan [Astro](https://astro.build) dan TypeScript.
Gayanya *neo-brutalism* hangat: krem dan cokelat tua, judul Anton, isi Work Sans, garis tegas, dan bayangan keras.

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

## Mengisi konten

Semua teks ada di `src/data/profile.ts`. Teks berawalan `[Isi]` masih placeholder.
Nama perusahaan, teknologi, tahun, email, dan tautan LinkedIn juga masih contoh.

| Keperluan | Caranya |
| --- | --- |
| Foto | Taruh di `public/`, lalu isi `profile.photo`, mis. `'/foto.jpg'` (rasio 4:5) |
| CV | Taruh di `public/`, lalu isi `profile.cv`, mis. `'/cv.pdf'` |
| Gambar proyek | Taruh di `public/`, lalu isi `image` pada proyek (rasio 16:9) |
| Tombol Kode / Live | Isi `repo` / `live`. Kosong berarti tombol tidak tampil |
| Menyorot kata | Apit dengan dua bintang: `**kata**` (bio dan poin pengalaman) |
| Kutipan besar | Isi `quote`. Kosong berarti tidak tampil |

## Struktur

```
src/
  data/profile.ts     konten, urutan bagian, dan label tombol
  styles/tokens.css   warna, font, garis, bayangan, dan jarak
  styles/global.css   gaya dasar, tombol, dan kartu
  layouts/            kerangka HTML
  components/         header, footer, dan tiap bagian halaman
  pages/index.astro   merangkai bagian sesuai urutan di profile.ts
```

## Menambah bagian baru

1. Tambahkan `{ id, nav, title, description }` ke `sections` di `src/data/profile.ts`.
2. Buat komponennya di `src/components/` dengan pembungkus `<Section id="...">`.
3. Daftarkan di objek `views` di `src/pages/index.astro`.

Urutan `sections` menentukan urutan menu, urutan halaman, dan penomoran.
