/**
 * SEMUA teks situs ada di file ini. Ubah di sini, komponen tidak perlu disentuh.
 *
 * - Di bio dan poin pengalaman, apit kata kunci dengan **dua bintang** untuk menyorotnya.
 * - Isian kosong ('') otomatis disembunyikan atau diganti gambar pengganti.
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

export interface ExperienceGroup {
  label: string;
  items: Experience[];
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
  note: string;
  year: string;
  href: string;
}

export interface BigWord {
  text: string;
  image: string;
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
    description: 'Dikelompokkan, dari yang paling baru.',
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
    description: 'Sertifikasi dan kompetisi.',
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
  name: 'Aditya Nugraha Pratama Saiya',
  /** Dipakai di header dan inisial. */
  shortName: 'Aditya Nugraha',
  /** Pemenggalan baris nama besar di bagian pembuka. */
  nameLines: ['Aditya Nugraha', 'Pratama Saiya'],
  role: 'AI & Data Engineer',
  location: 'Pekanbaru, Indonesia',
  tagline: 'Saya membangun pipeline data, model machine learning, dan aplikasi AI berbasis RAG.',
  /** Kosong = tombol email disembunyikan. */
  email: 'adtvnus.developer@gmail.com',
  /** Contoh: '/foto.jpg'. Kosong = inisial nama. */
  photo: '',
  /** Contoh: '/cv.pdf'. Kosong = tombol CV disembunyikan. */
  cv: '',
  socials: [
    { label: 'GitHub', href: 'https://github.com/AdityaNugrahaPS' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/adityanugrahapratamasaiya' },
  ] satisfies Link[],
};

/** Teks berjalan di bawah bagian pembuka. */
export const marquee: string[] = [profile.role, 'Machine Learning', 'NLP', 'RAG & LLM', 'Data Pipeline'];

/**
 * Baris kata raksasa yang muncul saat sakelar di bagian pembuka dinyalakan.
 * Gambarnya disisipkan sebelum kata terakhir. Pakai gambar persegi berlatar transparan.
 */
export const bigWords: BigWord[] = [
  { text: 'Data Engineer', image: '/big-words/database.webp' },
  { text: 'Machine Learning', image: '/big-words/brain.webp' },
  { text: 'NLP', image: '/big-words/bubble.webp' },
  { text: 'RAG & LLM', image: '/big-words/robot.webp' },
  { text: 'Data Pipeline', image: '/big-words/pipeline.webp' },
];

export const about: string[] = [
  'Halo, saya Aditya, mahasiswa **Teknik Informatika Universitas Riau** dengan fokus pada data engineering dan machine learning.',
  'Saat ini saya menjadi **Data Engineer** di LPPM Universitas Riau dan memimpin Engineering Robotics Club. Di 2026 saya juga mengerjakan **chatbot WhatsApp berbasis RAG** di BPS Kota Pekanbaru dan **AI credit scoring** untuk koperasi syariah.',
];

export const experienceGroups: ExperienceGroup[] = [
  {
    label: 'Kerja & Magang',
    items: [
      {
        title: 'Data Engineer',
        org: 'LPPM Universitas Riau · Riset',
        period: 'Apr 2026 — Sekarang',
        highlights: [
          'Mengambil data rumah sakit dari SIRS Kementerian Kesehatan dengan **Python** (Requests, BeautifulSoup): 3.304 data dengan 802 fitur.',
          'Membangun pipeline **ETL** yang menghasilkan dataset bersih berisi **3.292 rumah sakit × 785 fitur** tanpa nilai kosong.',
          'Meringkas 488 fitur menjadi **35 faktor laten** dengan EFA (KMO hingga 0,981) sebagai masukan klasterisasi K-Means.',
        ],
      },
      {
        title: 'Scrum Master AI & Design Researcher',
        org: 'Infinite Learning Indonesia · Magang, Batam',
        period: 'Feb — Jun 2026',
        highlights: [
          'Memimpin divisi AI **KoopCare**, ekosistem digital koperasi syariah, dan memfasilitasi Agile/Scrum untuk tim Data Engineering, ML, dan MLOps.',
          'Meriset kebutuhan anggota dan staf koperasi, lalu menerjemahkannya menjadi prioritas produk dan spesifikasi fitur AI.',
          'Mengawal pengembangan **AI credit scoring** pengganti penilaian pinjaman manual, selaras dengan Admin Dashboard dan aplikasi mobile.',
        ],
      },
      {
        title: 'Artificial Intelligence Engineer',
        org: 'BPS Kota Pekanbaru · Magang',
        period: 'Feb — Jun 2026',
        highlights: [
          'Meluncurkan **chatbot WhatsApp berbasis RAG** (WAHA, n8n, pgvector, Gemini, Docker) yang melayani pertanyaan statistik dari publik.',
          'Membangun pipeline yang mengindeks publikasi PDF BPS ke basis data vektor untuk pencarian semantik.',
          'Merancang otomasi n8n dengan AI Agent dan BPS Web API, memangkas waktu respons manual menjadi **di bawah 15 detik**.',
          'Membuat admin dashboard full-stack (**React + Vite**, **FastAPI**) untuk mengelola dokumen dan memantau chatbot.',
        ],
      },
      {
        title: 'Data Scientist',
        org: 'Home Credit Indonesia × Rakamin Academy · Magang, Remote',
        period: 'Jan — Feb 2026',
        highlights: [
          'Membangun model prediksi risiko kredit (Logistic Regression, Random Forest) dengan EDA dan feature engineering; nilai **90,92/100**.',
          'Menyusun Credit Scorecard Model beserta visualisasi data dan rekomendasi bisnis.',
        ],
      },
      {
        title: 'Google Student Ambassador',
        org: 'Google for Education · Paruh waktu',
        period: 'Jun 2025 — Feb 2026',
        highlights: [
          'Memimpin sesi belajar teknologi Google di kampus serta membuat video edukasi dan media digital untuk program literasi digital.',
        ],
      },
    ],
  },
  {
    label: 'Organisasi',
    items: [
      {
        title: 'Ketua',
        org: 'Engineering Robotics Club, Universitas Riau',
        period: 'Nov 2025 — Sekarang',
        highlights: [
          'Memimpin **26 anggota** di 3 divisi, memperluas kegiatan ke kompetisi AI/data science, dan menggelar workshop robotika, keamanan siber, dan IoT.',
        ],
      },
      {
        title: 'Ketua Klub Olimpiade Matematika',
        org: 'MAN 1 Pekanbaru',
        period: 'Jun 2021 — Des 2022',
        highlights: [
          'Membimbing **15 siswa** dalam matematika lanjutan dan merancang latihan intensif kompetisi; kemampuan analitis naik 10–15%.',
        ],
      },
    ],
  },
  {
    label: 'Pendidikan',
    items: [
      {
        title: 'S1 Teknik Informatika',
        org: 'Universitas Riau, Pekanbaru',
        period: 'Agu 2023 — Sekarang',
        highlights: ['IPK **3,79** dari 4,00.'],
      },
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  { title: 'Bahasa', items: ['Python', 'SQL', 'JavaScript'] },
  {
    title: 'AI / ML',
    items: [
      'Machine Learning',
      'Deep Learning',
      'NLP',
      'Computer Vision',
      'RAG',
      'LLM',
      'Predictive Modeling',
      'Credit Scoring',
    ],
  },
  {
    title: 'Framework',
    items: ['TensorFlow', 'Keras', 'Scikit-learn', 'Hugging Face Transformers', 'FastAPI', 'React.js', 'OpenCV'],
  },
  {
    title: 'Data',
    items: [
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Seaborn',
      'PostgreSQL',
      'MongoDB',
      'Supabase pgvector',
      'Vector Database',
    ],
  },
  {
    title: 'Tools & Platform',
    items: [
      'Git',
      'GitHub',
      'Docker',
      'n8n',
      'WAHA',
      'Supabase',
      'Google Colab',
      'Jupyter Notebook',
      'Gemini AI',
      'Groq / Llama',
      'Google Cloud',
    ],
  },
  {
    title: 'Metodologi',
    items: ['Agile', 'Scrum', 'MLOps', 'ETL', 'REST API', 'Semantic Search', 'Production Deployment'],
  },
];

/** Kalimat besar di antara bagian keahlian dan proyek. Kosong = disembunyikan. */
export const quote: string = '';

export const projects: Project[] = [
  {
    title: 'Chatbot WhatsApp BPS',
    subtitle: 'Tanya data statistik lewat WhatsApp',
    role: 'AI Engineer (magang)',
    period: '2026',
    summary:
      'Chatbot berbasis RAG yang menjawab pertanyaan statistik dari publik, lengkap dengan pipeline publikasi PDF dan admin dashboard.',
    stack: ['n8n', 'WAHA', 'pgvector', 'Gemini AI', 'Docker', 'FastAPI', 'React'],
    image: '',
    repo: '',
    live: '',
  },
  {
    title: 'KoopCare AI Credit Scoring',
    subtitle: 'Penilaian kredit untuk koperasi syariah',
    role: 'Scrum Master AI',
    period: '2026',
    summary:
      'Model untuk pelaku usaha mikro yang belum terjangkau bank, dilatih pada 307.000+ data (AUC-ROC 0,7656, Gini 0,5312) dan dipakai sebagai rekomendasi pinjaman.',
    stack: ['Python', 'Scikit-learn', 'Pandas'],
    image: '',
    repo: '',
    live: '',
  },
  {
    title: 'Analisis Sentimen Isu Parlemen',
    subtitle: 'NLP pada tweet berbahasa Indonesia',
    role: '',
    period: '',
    summary:
      '10.000+ tweet dikumpulkan, 9.139 dilabeli ke 3 kelas dengan IndoBERT/RoBERTa, lalu 6 model dilatih. Akurasi terbaik 82,6% dengan AUC 0,946.',
    stack: ['Python', 'NLP', 'Scikit-learn', 'Hugging Face'],
    image: '',
    repo: '',
    live: '',
  },
];

export const certificates: Certificate[] = [
  {
    category: 'Sertifikasi',
    title: 'Project-Based Internship: Data Scientist',
    issuer: 'Home Credit Indonesia via Rakamin Academy',
    note: 'Nilai 90,92/100',
    year: '2026',
    href: '',
  },
  {
    category: 'Sertifikasi',
    title: 'Gemini Certified University Student',
    issuer: 'Google for Education',
    note: 'Berlaku sampai Okt 2028',
    year: '2025',
    href: '',
  },
  {
    category: 'Sertifikasi',
    title: 'Database Programming with SQL',
    issuer: 'Oracle Academy',
    note: '',
    year: '2025',
    href: '',
  },
  {
    category: 'Kompetisi',
    title: '2nd Runner-up Individual Math Competition',
    issuer: 'Olimpiade Matematika Nasional ke-22, FKIP Universitas Riau',
    note: '',
    year: '2022',
    href: '',
  },
  {
    category: 'Kompetisi',
    title: 'Semifinalis Pekan Seni Bermatematika XIX',
    issuer: 'Himatika FMIPA Universitas Andalas',
    note: 'Tingkat nasional',
    year: '2022',
    href: '',
  },
  {
    category: 'Kompetisi',
    title: '1st Runner-up Matematika Terintegrasi',
    issuer: 'Kompetisi Sains Madrasah, Kementerian Agama RI',
    note: 'Tingkat kota',
    year: '2021',
    href: '',
  },
];

export const contact = {
  message: 'Punya pertanyaan atau ide proyek seputar data dan AI? Hubungi saya lewat tautan di bawah.',
};

/** Label tombol dan teks antarmuka. */
export const ui = {
  skipToContent: 'Lompat ke konten',
  menu: 'Menu',
  navLabel: 'Navigasi utama',
  darkMode: 'Mode gelap',
  partyMode: 'Mode heboh',
  viewProjects: 'Lihat proyek',
  contactMe: 'Hubungi saya',
  downloadCv: 'Unduh CV',
  code: 'Kode',
  live: 'Live',
  view: 'Lihat',
  backToTop: 'Kembali ke atas',
};
