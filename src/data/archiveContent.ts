// ============================================================================
// KONTEN STATIS (HARDCODED) — WEBSITE PAMERAN ARCHIVE: ORIGIN OF IDEAS
// Urutan scroll:
// 1. Pengenalan ARCHIVE & Filosofi Logo / Warna
// 2. Official Wadah Pameran Arsitektur UNSOED
// 3. Tema Tahunan — Kode Tema: ORIGIN (Origin of Ideas)
// 4. Panel Gambar Iklan & Logo Sponsor (.webp)
// 5. Contact Person untuk Inquiry
// ============================================================================

export const SITE_META = {
  brand: 'ARCHIVE',
  themeCode: 'ORIGIN',
  themeFull: 'Origin of Ideas',
  dateLabel: '7–9 Desember',
  institution: 'Program Studi Arsitektur · Fakultas Teknik · Universitas Jenderal Soedirman',
  location: 'Purwokerto, Jawa Tengah',
};

export const INSTITUTION_LOGOS = [
  {
    id: 'ft-unsoed',
    name: 'Fakultas Teknik Universitas Jenderal Soedirman',
    shortName: 'FT UNSOED',
    src: '/assets/aistudio/Logo_FT_UNSOED_670eb06a.png',
    alt: 'Logo Fakultas Teknik Universitas Jenderal Soedirman',
  },
  {
    id: 'arsitektur-unsoed',
    name: 'Program Studi Arsitektur Universitas Jenderal Soedirman',
    shortName: 'Arsitektur UNSOED',
    src: '/assets/aistudio/Logo_Arsitektur_3_borderless_ceddf6fa.png',
    alt: 'Logo Program Studi Arsitektur Universitas Jenderal Soedirman',
  },
];

// ============================================================================
// 1. PENGENALAN ARCHIVE, LOGO & IDENTITAS VISUAL
// ============================================================================
export const ARCHIVE_INTRO = {
  kicker: 'Architecture + Eventory · Identitas & Wadah Gagasan',
  title: 'ARCHIVE',
  lead: 'Singkatan dari “architecture” dan “eventory” — ruang kolektif untuk menyimpan, mengolah, merayakan, dan mengembangkan gagasan arsitektur sekaligus rekam perjalanan karya.',
  etymology: [
    {
      word: 'Architecture',
      desc: 'Eksplorasi ruang, bentuk, fungsi, dan gagasan perancangan.',
    },
    {
      word: 'Eventory',
      desc: 'Ruang temu, pameran, dan inventori perjalanan ide arsitektur.',
    },
  ],
  aboutParagraphs: [
    'ARCHIVE bukan sekadar tempat menyimpan karya secara pasif, melainkan rekam perjalanan dari proses arsitektur itu sendiri.',
    'Nama ini menjadi identitas perhelatan pameran yang berkelanjutan untuk mendokumentasikan tumbuhnya gagasan arsitektur dari waktu ke waktu.',
  ],
  colorsTitle: 'Warna Utama & Ritme Panel',
  colorsDescription:
    'Perpaduan Deep Navy (#082052) dan Warm Ivory (#F8F0E5) digunakan secara selang-seling pada setiap panel untuk menjaga ritme visual yang elegan, profesional, dan harmonis.',
  colors: [
    {
      name: 'Deep Navy',
      hex: '#082052',
      meaning: 'Melambangkan ketegasan serta fondasi pemikiran dalam mengeksplorasi arsitektur.',
    },
    {
      name: 'Warm Ivory',
      hex: '#F8F0E5',
      meaning: 'Merepresentasikan ruang terbuka bagi lahirnya gagasan, inovasi, dan perspektif baru.',
    },
  ],
  logoTitle: 'Filosofi Logo ARCHIVE',
  logoIntro:
    'Logo ARCHIVE mengambil dua huruf utama yang membentuk satu alur gerak yang terbuka dan terus berlanjut.',
  logoParts: [
    {
      id: 'A' as const,
      label: '01. Huruf A (Bagian Kiri)',
      title: 'Sirkulasi Bebas yang Memiliki Alur',
      description:
        'Huruf A dibentuk dengan alur yang terbuka. Bentuk ini melambangkan sirkulasi bebas yang tetap memiliki alur, menggambarkan kebebasan dalam bergerak, berpikir, dan mengeksplorasi tanpa batasan.',
    },
    {
      id: 'V' as const,
      label: '02. Huruf V (Bagian Kanan)',
      title: 'Perjalanan yang Terus Berlanjut',
      description:
        'Huruf V dimaknai sebagai sebuah perjalanan yang belum menemukan tujuan akhir. Bentuknya menggambarkan proses pencarian arah, perjalanan yang terus berlanjut, serta keberanian untuk melangkah.',
    },
  ],
};

// ============================================================================
// 2. OFFICIAL WADAH PAMERAN ARSITEKTUR UNSOED
// ============================================================================
export const OFFICIAL_UNSOED = {
  index: '02. Penyelenggara Resmi',
  heading: 'Wadah Pameran Resmi Arsitektur UNSOED',
  description:
    'ARCHIVE hadir sebagai wadah pameran resmi Program Studi Arsitektur, Fakultas Teknik, Universitas Jenderal Soedirman. Diselenggarakan pada 7–9 Desember, pameran ini menjadi panggung terbuka bagi mahasiswa Arsitektur UNSOED untuk memamerkan perjalanan proses berpikir, eksplorasi studio, serta karya perancangan kepada publik.',
  details: [
    { label: 'Institusi', value: 'Program Studi Arsitektur · Fakultas Teknik UNSOED' },
    { label: 'Jadwal Pameran', value: '7–9 Desember' },
    { label: 'Lokasi', value: 'Purwokerto, Jawa Tengah' },
  ],
};

// ============================================================================
// 3. TEMA TAHUNAN — KODE TEMA: ORIGIN
// ============================================================================
export const ORIGIN_THEME = {
  index: '03. Tema Tahunan · Kode Tema: ORIGIN',
  code: 'ORIGIN',
  heading: 'Origin of Ideas',
  statement:
    'Tema ini ingin menyoroti bahwa arsitektur tak langsung tercipta dalam bentuk bangunan, melainkan berawal dari ide, pengamatan, dan proses berpikir. Melalui Origin of Ideas, ARCHIVE mengapresiasi proses lahir dan berkembangnya gagasan menjadi karya, sekaligus menjadi refleksi bagi Program Studi Arsitektur yang masih berada pada tahap awal untuk membangun identitas, kreativitas, dan fondasi pemikiran arsitektur.',
  pillars: [
    {
      code: '01',
      title: 'Pengamatan & Kepekaan',
      description:
        'Membaca konteks tapak, aktivitas manusia, dan persoalan lingkungan sebelum menarik garis pertama.',
    },
    {
      code: '02',
      title: 'Proses Berpikir & Sketsa',
      description:
        'Merawat eksplorasi konseptual, studi massa, diagram sirkulasi, dan dialog kritis di dalam studio.',
    },
    {
      code: '03',
      title: 'Fondasi Identitas Karya',
      description:
        'Membangun pijakan kreativitas kolektif bagi Program Studi Arsitektur UNSOED yang tengah bertumbuh.',
    },
  ],
};

// ============================================================================
// 4. PANEL GAMBAR IKLAN & LOGO SPONSOR (.WEBP)
// Ganti path `src` di bawah ini dengan file .webp milik Anda di public/assets/sponsors/
// ============================================================================
export interface SponsorAdItem {
  id: string;
  title: string;
  src: string;
  alt: string;
  caption: string;
}

export interface SponsorLogoItem {
  id: string;
  name: string;
  src: string;
  alt: string;
}

export const SPONSOR_SHOWCASE = {
  index: '04. Sponsor & Mitra Pameran',
  heading: 'Iklan & Logo Sponsor',
  description:
    'Apresiasi kepada para mitra dan sponsor yang mendukung terselenggaranya Pameran Arsitektur ARCHIVE: Origin of Ideas.',
  adsHeading: 'Ruang Iklan Mitra',
  ads: [
    {
      id: 'ad-1',
      title: 'Panel Iklan Mitra 01',
      src: '/assets/sponsors/iklan-1.webp',
      alt: 'Gambar iklan sponsor ARCHIVE 01',
      caption: 'Slot file: /assets/sponsors/iklan-1.webp',
    },
    {
      id: 'ad-2',
      title: 'Panel Iklan Mitra 02',
      src: '/assets/sponsors/iklan-2.webp',
      alt: 'Gambar iklan sponsor ARCHIVE 02',
      caption: 'Slot file: /assets/sponsors/iklan-2.webp',
    },
  ] as SponsorAdItem[],
  logosHeading: 'Didukung Oleh',
  logos: [
    {
      id: 'sponsor-1',
      name: 'Sponsor 01',
      src: '/assets/sponsors/logo-1.webp',
      alt: 'Logo Sponsor 01',
    },
    {
      id: 'sponsor-2',
      name: 'Sponsor 02',
      src: '/assets/sponsors/logo-2.webp',
      alt: 'Logo Sponsor 02',
    },
    {
      id: 'sponsor-3',
      name: 'Sponsor 03',
      src: '/assets/sponsors/logo-3.webp',
      alt: 'Logo Sponsor 03',
    },
    {
      id: 'sponsor-4',
      name: 'Sponsor 04',
      src: '/assets/sponsors/logo-4.webp',
      alt: 'Logo Sponsor 04',
    },
    {
      id: 'sponsor-5',
      name: 'Sponsor 05',
      src: '/assets/sponsors/logo-5.webp',
      alt: 'Logo Sponsor 05',
    },
    {
      id: 'sponsor-6',
      name: 'Sponsor 06',
      src: '/assets/sponsors/logo-6.webp',
      alt: 'Logo Sponsor 06',
    },
    {
      id: 'sponsor-7',
      name: 'Sponsor 07',
      src: '/assets/sponsors/logo-7.webp',
      alt: 'Logo Sponsor 07',
    },
    {
      id: 'sponsor-8',
      name: 'Sponsor 08',
      src: '/assets/sponsors/logo-8.webp',
      alt: 'Logo Sponsor 08',
    },
  ] as SponsorLogoItem[],
};

// ============================================================================
// 5. CONTACT PERSON (INQUIRY)
// ============================================================================
export const CONTACT_INFO = {
  index: '05. Inquiry & Informasi Acara',
  heading: 'Contact Person',
  description:
    'Untuk pertanyaan seputar penyelenggaraan pameran, kunjungan, maupun kerja sama sponsorship ARCHIVE: Origin of Ideas, silakan menghubungi narahubung resmi panitia.',
  contacts: [
    {
      id: 'cp-1',
      role: 'Narahubung Acara & Kemitraan 1',
      name: '[Nama Narahubung 1]',
      detail: '+62 8xx-xxxx-xxxx',
      note: 'WhatsApp / Telepon',
    },
    {
      id: 'cp-2',
      role: 'Narahubung Acara & Kemitraan 2',
      name: '[Nama Narahubung 2]',
      detail: '+62 8xx-xxxx-xxxx',
      note: 'WhatsApp / Telepon',
    },
    {
      id: 'email',
      role: 'Email Resmi Panitia',
      name: 'ARCHIVE Arsitektur UNSOED',
      detail: 'archive.arsiunsoed@example.com',
      note: 'Surat Elektronik',
    },
    {
      id: 'instagram',
      role: 'Media Sosial Resmi',
      name: 'Instagram',
      detail: '@archive.arsiunsoed',
      note: 'Informasi & Dokumentasi',
    },
  ],
};
