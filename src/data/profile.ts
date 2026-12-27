/**
 * SEMUA konten situs ada di file ini. Ubah teks di sini, komponen tidak perlu disentuh.
 * Teks berawalan "[Isi]" masih placeholder.
 */

export interface Link {
  label: string;
  href: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  summary: string;
  stack: string[];
}

export interface Project {
  title: string;
  year: string;
  summary: string;
  stack: string[];
  links: Link[];
}

export interface SkillGroup {
  title: string;
  items: string[];
}

/** Urutan di sini menentukan urutan menu, urutan halaman, dan penomoran bagian. */
export const sections = [
  { id: 'tentang', label: 'Tentang' },
  { id: 'pengalaman', label: 'Pengalaman' },
  { id: 'proyek', label: 'Proyek' },
  { id: 'keahlian', label: 'Keahlian' },
  { id: 'kontak', label: 'Kontak' },
] as const;

export type SectionId = (typeof sections)[number]['id'];

export const profile = {
  name: 'Aditya Nugraha',
  role: 'Software Developer',
  location: '[Isi] Kota, Indonesia',
  tagline: '[Isi] Satu kalimat tentang apa yang kamu bangun dan untuk siapa.',
  email: 'email@contoh.com',
  socials: [
    { label: 'GitHub', href: 'https://github.com/AdityaNugrahaPS' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  ] satisfies Link[],
};

export const about: string[] = [
  '[Isi] Latar belakang singkat, fokus utama, dan jenis masalah yang suka kamu kerjakan.',
  '[Isi] Cara kamu bekerja, apa yang sedang dipelajari, atau target berikutnya.',
];

export const experiences: Experience[] = [
  {
    role: '[Isi] Posisi',
    company: 'Nama Perusahaan',
    period: '2025 — Sekarang',
    summary: '[Isi] Tanggung jawab utama dan satu hasil yang bisa diukur.',
    stack: ['Teknologi 1', 'Teknologi 2'],
  },
  {
    role: '[Isi] Posisi',
    company: 'Nama Organisasi',
    period: '2023 — 2025',
    summary: '[Isi] Apa yang kamu kerjakan dan dampaknya.',
    stack: ['Teknologi 1', 'Teknologi 2'],
  },
];

export const projects: Project[] = [
  {
    title: '[Isi] Proyek Satu',
    year: '2026',
    summary: 'Masalah yang diselesaikan, peranmu, dan hasilnya dalam dua kalimat.',
    stack: ['Teknologi 1', 'Teknologi 2'],
    links: [{ label: 'Kode', href: 'https://github.com/AdityaNugrahaPS' }],
  },
  {
    title: '[Isi] Proyek Dua',
    year: '2025',
    summary: 'Masalah yang diselesaikan, peranmu, dan hasilnya dalam dua kalimat.',
    stack: ['Teknologi 1', 'Teknologi 2'],
    links: [],
  },
  {
    title: '[Isi] Proyek Tiga',
    year: '2025',
    summary: 'Masalah yang diselesaikan, peranmu, dan hasilnya dalam dua kalimat.',
    stack: ['Teknologi 1'],
    links: [],
  },
];

export const skillGroups: SkillGroup[] = [
  { title: 'Bahasa', items: ['[Isi] Bahasa 1', '[Isi] Bahasa 2'] },
  { title: 'Framework', items: ['[Isi] Framework 1', '[Isi] Framework 2'] },
  { title: 'Alat', items: ['[Isi] Alat 1', '[Isi] Alat 2'] },
];

export const contact = {
  message: '[Isi] Ajakan singkat: terbuka untuk kerja sama, lowongan, atau sekadar ngobrol.',
};
