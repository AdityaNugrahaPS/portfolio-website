/**
 * SEMUA teks situs ada di file ini. Ubah di sini, komponen tidak perlu disentuh.
 *
 * - Teks berawalan "[Isi]" masih placeholder.
 * - Di bio dan poin pengalaman, apit kata kunci dengan **dua bintang** untuk menyorotnya.
 * - Isian kosong ('') otomatis disembunyikan atau diganti placeholder.
 * - File foto, gambar proyek, dan CV ditaruh di folder public/, lalu ditulis dengan awalan "/".
 */

export interface Link {
  label: string;
  href: string;
}

export interface Experience {
  title: string;
  org: string;
  period: string;
  highlights: string[];
}

export interface Project {
  title: string;
  subtitle: string;
  role: string;
  period: string;
  summary: string;
  stack: string[];
  image: string;
  repo: string;
  live: string;
}

export interface Certificate {
  category: string;
  title: string;
  issuer: string;
  year: string;
  href: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

/** Urutan di sini menentukan urutan menu, urutan halaman, dan penomoran bagian. */
export const sections = [
  {
    id: 'tentang',
    nav: 'Tentang',
    title: 'Tentang Saya',
    description: 'Latar belakang dan fokus saya, secara singkat.',
  },
  {
    id: 'pengalaman',
    nav: 'Pengalaman',
    title: 'Pengalaman & Pendidikan',
    description: 'Diurutkan dari yang paling baru.',
  },
  {
    id: 'keahlian',
    nav: 'Keahlian',
    title: 'Alat & Bahasa',
    description: 'Yang saya pakai, dikelompokkan.',
  },
  {
    id: 'proyek',
    nav: 'Proyek',
    title: 'Proyek',
    description: 'Beberapa pekerjaan pilihan.',
  },
  {
    id: 'sertifikat',
    nav: 'Sertifikat',
    title: 'Sertifikat & Prestasi',
    description: 'Sertifikasi, kompetisi, dan penghargaan.',
  },
  {
    id: 'kontak',
    nav: 'Kontak',
    title: 'Mari Terhubung',
    description: '',
  },
] as const;

export type SectionId = (typeof sections)[number]['id'];

export const profile = {
  name: 'Aditya Nugraha',
  role: 'Software Developer',
  location: '[Isi] Kota, Indonesia',
  tagline: '[Isi] Satu kalimat tentang apa yang kamu bangun dan untuk siapa.',
  email: 'email@contoh.com',
  /** Contoh: '/foto.jpg'. Kosong = inisial nama. */
  photo: '',
  /** Contoh: '/cv.pdf'. Kosong = tombol CV disembunyikan. */
  cv: '',
  socials: [
    { label: 'GitHub', href: 'https://github.com/AdityaNugrahaPS' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  ] satisfies Link[],
};

/** Teks berjalan di bawah bagian pembuka. */
export const marquee: string[] = [profile.role, profile.name, 'Portfolio'];

export const about: string[] = [
  'Halo, saya **Aditya Nugraha**, seorang **software developer**. [Isi] Latar belakang pendidikan dan fokus utama, misalnya **backend** atau **mobile**.',
  '[Isi] Apa yang sedang kamu kerjakan atau pelajari sekarang, dan peluang seperti apa yang kamu cari.',
];

export const experiences: Experience[] = [
  {
    title: '[Isi] Posisi',
    org: 'Nama Perusahaan',
    period: '2025 — Sekarang',
    highlights: [
      '[Isi] Tanggung jawab utama, dengan **teknologi** yang dipakai.',
      '[Isi] Satu hasil yang bisa diukur, misalnya **30% lebih cepat**.',
    ],
  },
  {
    title: '[Isi] Peran',
    org: 'Nama Organisasi atau Program',
    period: '2024 — 2025',
    highlights: ['[Isi] Apa yang kamu kerjakan dan dampaknya.'],
  },
  {
    title: '[Isi] Jurusan',
    org: 'Nama Kampus atau Sekolah',
    period: '2021 — 2025',
    highlights: ['[Isi] Fokus studi, mata kuliah penting, atau **prestasi**.'],
  },
];

export const skillGroups: SkillGroup[] = [
  { title: 'Bahasa', items: ['[Isi] Bahasa 1', '[Isi] Bahasa 2', '[Isi] Bahasa 3'] },
  { title: 'Framework', items: ['[Isi] Framework 1', '[Isi] Framework 2'] },
  { title: 'Alat & Platform', items: ['[Isi] Alat 1', '[Isi] Alat 2', '[Isi] Alat 3'] },
];

/** Kalimat besar di antara bagian keahlian dan proyek. Kosong = disembunyikan. */
export const quote: string = '[Isi] Kutipan atau prinsip kerja favoritmu';

export const projects: Project[] = [
  {
    title: '[Isi] Proyek Satu',
    subtitle: 'Satu baris tentang produknya',
    role: '[Isi] Peranmu',
    period: '2026',
    summary: 'Masalah yang diselesaikan, apa yang kamu bangun, dan hasilnya dalam dua atau tiga kalimat.',
    stack: ['Teknologi 1', 'Teknologi 2', 'Teknologi 3'],
    image: '',
    repo: 'https://github.com/AdityaNugrahaPS',
    live: '',
  },
  {
    title: '[Isi] Proyek Dua',
    subtitle: 'Satu baris tentang produknya',
    role: '[Isi] Peranmu',
    period: '2025',
    summary: 'Masalah yang diselesaikan, apa yang kamu bangun, dan hasilnya dalam dua atau tiga kalimat.',
    stack: ['Teknologi 1', 'Teknologi 2'],
    image: '',
    repo: '',
    live: '',
  },
  {
    title: '[Isi] Proyek Tiga',
    subtitle: 'Satu baris tentang produknya',
    role: '[Isi] Peranmu',
    period: '2025',
    summary: 'Masalah yang diselesaikan, apa yang kamu bangun, dan hasilnya dalam dua atau tiga kalimat.',
    stack: ['Teknologi 1', 'Teknologi 2'],
    image: '',
    repo: '',
    live: '',
  },
];

export const certificates: Certificate[] = [
  { category: 'Sertifikasi', title: '[Isi] Nama Sertifikat', issuer: 'Nama Penerbit', year: '2026', href: '' },
  { category: 'Kompetisi', title: '[Isi] Nama Lomba', issuer: 'Nama Penyelenggara', year: '2025', href: '' },
  { category: 'Penghargaan', title: '[Isi] Nama Penghargaan', issuer: 'Nama Pemberi', year: '2025', href: '' },
];

export const contact = {
  message: '[Isi] Ajakan singkat: terbuka untuk kerja sama, lowongan, atau sekadar ngobrol.',
};

/** Label tombol dan teks antarmuka. */
export const ui = {
  skipToContent: 'Lompat ke konten',
  menu: 'Menu',
  navLabel: 'Navigasi utama',
  viewProjects: 'Lihat proyek',
  contactMe: 'Hubungi saya',
  downloadCv: 'Unduh CV',
  code: 'Kode',
  live: 'Live',
  view: 'Lihat',
  backToTop: 'Kembali ke atas',
};
