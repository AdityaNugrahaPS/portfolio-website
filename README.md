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

Semua teks ada di `src/data/profile.ts`.

| Keperluan | Caranya |
| --- | --- |
| Email | Isi `profile.email`. Kosong berarti tombol email tidak tampil |
| Foto | Taruh di `public/`, lalu isi `profile.photo`, mis. `'/foto.jpg'` (rasio 4:5) |
| CV | Taruh di `public/`, lalu isi `profile.cv`, mis. `'/cv.pdf'` |
| Gambar proyek | Taruh di `public/`, lalu isi `image` pada proyek (rasio 16:9) |
| Tombol Kode / Live | Isi `repo` / `live`. Kosong berarti tombol tidak tampil |
| Menyorot kata | Apit dengan dua bintang: `**kata**` (bio dan poin pengalaman) |
| Kutipan besar | Isi `quote`. Kosong berarti tidak tampil |
| Kata raksasa di pembuka | Ubah `bigWords` (lihat [Mode heboh](#mode-heboh)) |

## Animasi

Memakai [Motion](https://motion.dev). Semuanya diatur di `src/components/Motion.astro` dan dipasang lewat atribut:

- `data-reveal`: elemen dan isinya baru tampil saat masuk layar.
- `data-motion="..."`: jenis geraknya, di elemen yang sama atau di elemen di dalamnya.

| Gerak | Kesan | Dipakai di |
| --- | --- | --- |
| `stick` | Ditempel seperti kertas | Kartu |
| `stamp` | Dicap seperti stempel | Nomor, label, tahun |
| `rise` | Naik dari balik tepi | Judul bagian |
| `draw` | Garis ditarik | Garis judul dan linimasa |
| `fade` | Memudar masuk | Teks pendek dan tombol |
| `pop` | Muncul beruntun (diam di HP) | Keping keahlian |
| `align` | Bergeser sampai lurus, tanpa memudar | Nama dan tagline |

Kecepatan dan pantulan diatur di `springs`. Pengunjung yang mengaktifkan "kurangi gerakan" di perangkatnya
melihat halaman tanpa animasi.

Supaya tetap ringan, yang dipakai hanya `spring()` (dihitung saat build) dan `inView()` (±0,5 KB).
Fungsi `animate()` sengaja tidak dipakai: versi mini-nya menambah ±5 KB, versi lengkapnya ±29 KB.

## Mode gelap

Halaman mengikuti mode perangkat pengunjung dan bisa diganti lewat tombol di header. Pilihannya diingat di peramban itu.

Warna kedua mode ditulis berdampingan di `src/styles/tokens.css`: `light-dark(terang, gelap)`.

| Variabel | Dipakai untuk |
| --- | --- |
| `--page` | Latar halaman |
| `--paper` | Kartu dan tombol |
| `--ink` | Tulisan dan garis |
| `--shade` | Bayangan keras |
| `--brown` | Bidang yang selalu gelap (pita, Kontak, footer) dan tulisan di atas warna terang |
| `--cream` | Tulisan di atas `--brown`, sama di kedua mode |

Untuk bagian baru, pakai variabel ini dan bukan kode warna langsung, supaya ikut berubah.
Kalau `--page` diganti, samakan juga `theme-color` di `src/layouts/BaseLayout.astro`.

## Mode heboh

Sakelar di bawah nama memunculkan baris kata raksasa yang meluncur menutup bagian pembuka.
Semuanya ada di `src/components/BigWords.astro`.

| Mengubah | Di mana |
| --- | --- |
| Kata dan gambarnya | `bigWords` di `src/data/profile.ts`. Gambar disisipkan sebelum kata terakhir |
| Tulisan sakelar | `ui.partyMode` di file yang sama. Kalau lebih panjang, lebarkan `--width` di `.switch` |
| Kemiringan dan letak gambar | `layout` di `BigWords.astro` |

Gambarnya di `public/big-words/`: persegi 384 × 384 piksel, WebP, latar transparan, masing-masing ±13 KB.
Kelimanya dibuat khusus untuk situs ini, bukan aset orang lain.

Supaya tetap ringan, sakelarnya kotak centang biasa yang dibaca CSS, tanpa JavaScript, dan gambarnya baru
diunduh saat sakelar disentuh. Di HP gambarnya tidak punya gerakan sendiri.

## Struktur

```
src/
  data/profile.ts     konten, urutan bagian, dan label tombol
  styles/tokens.css   warna kedua mode, font, garis, bayangan, dan jarak
  styles/global.css   gaya dasar, tombol, dan kartu
  layouts/            kerangka HTML
  components/         header, footer, dan tiap bagian halaman
  pages/index.astro   merangkai bagian sesuai urutan di profile.ts
public/
  big-words/          gambar untuk Mode heboh
```

## Menambah bagian baru

1. Tambahkan `{ id, nav, title, description }` ke `sections` di `src/data/profile.ts`.
2. Buat komponennya di `src/components/` dengan pembungkus `<Section id="...">`.
3. Daftarkan di objek `views` di `src/pages/index.astro`.
4. Judulnya otomatis bergerak. Untuk kartunya, tambahkan `data-reveal data-motion="stick"`.

Urutan `sections` menentukan urutan menu, urutan halaman, dan penomoran.
