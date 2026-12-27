import { defineConfig } from 'astro/config';

export default defineConfig({
  // Setelah punya domain, aktifkan baris ini (dipakai untuk URL kanonis & Open Graph).
  // site: 'https://domainkamu.com',

  vite: {
    build: {
      // Peramban tertua yang didukung. CSS yang lebih baru, seperti light-dark() untuk mode gelap,
      // diterjemahkan untuk versi ini. Tanpa daftar ini, warnanya hilang di peramban lama.
      cssTarget: ['chrome104', 'edge104', 'firefox104', 'safari15.4', 'ios15.4'],
    },
  },
});
