export type DocumentCategory =
  | 'Semua'
  | 'AD/ART'
  | 'UU KM'
  | 'Peraturan DPM'
  | 'Rancangan UU';

export type DocumentStatus =
  | 'Disahkan'
  | 'Pembahasan Tingkat I'
  | 'Uji Publik'
  | 'Berlaku';

export interface JdihDocument {
  id: string;
  code: string;
  title: string;
  category: Exclude<DocumentCategory, 'Semua'>;
  status: DocumentStatus;
  year: number;
  ratifiedDate: string;
  commission: string;
  pageCount: number;
  fileSizeLabel: string;
  pdfPreviewUrl?: string;
  summary: string;
  keyClauses: string[];
  keywords: string[];
}

export type AgendaStatusFilter =
  | 'Semua'
  | 'Akan Datang'
  | 'Berlangsung'
  | 'Selesai';

export interface AgendaSession {
  id: string;
  title: string;
  dateLabel: string;
  timeLabel: string;
  location: string;
  type: 'Sidang Paripurna' | 'RDPU' | 'Rapat Komisi' | 'Uji Publik';
  status: Exclude<AgendaStatusFilter, 'Semua'>;
  leadBody: string;
  summary: string;
  openForPublic: boolean;
}

export interface CommissionProfile {
  id: string;
  shortName: string;
  fullName: string;
  chairperson: string;
  faculty: string;
  memberCount: number;
  mandate: string;
  priorities: string[];
}

export interface NewsArticle {
  id: string;
  title: string;
  category: string;
  publishedAt: string;
  readTime: string;
  author: string;
  excerpt: string;
  imageKey: 'paripurna' | 'ukt' | 'pemira' | 'none';
  imageAlt: string;
  paragraphs: string[];
}

export type AspirationCategory =
  | 'UKT & Keuangan'
  | 'Fasilitas Kampus'
  | 'Akademik'
  | 'Kemahasiswaan';

export type AspirationStatus =
  | 'Diterima'
  | 'Dikaji Komisi'
  | 'Ditindaklanjuti'
  | 'Selesai';

export interface AspirationItem {
  id: string;
  ticketCode: string;
  title: string;
  category: AspirationCategory;
  faculty: string;
  submitterName: string;
  isAnonymous: boolean;
  submittedAt: string;
  status: AspirationStatus;
  description: string;
  committeeNote?: string;
}

export interface LegislationBaseStats {
  ruuDisahkan: number;
  ruuTargetPeriod: string;
  baseAspirasiDitindaklanjuti: number;
  baseTotalAspirasiMasuk: number;
  rapatDigelar: number;
  periodeLabel: string;
  tingkatKehadiranPersen: number;
}

export const LEGISLATION_BASE_STATS: LegislationBaseStats = {
  ruuDisahkan: 18,
  ruuTargetPeriod: 'Periode 2026/2027',
  baseAspirasiDitindaklanjuti: 142,
  baseTotalAspirasiMasuk: 156,
  rapatDigelar: 34,
  periodeLabel: 'Masa Sidang I–III 2026',
  tingkatKehadiranPersen: 94,
};

export const FACULTY_OPTIONS: string[] = [
  'Fakultas Teknik',
  'Fakultas Ekonomi dan Bisnis',
  'Fakultas Hukum',
  'Fakultas Ilmu Sosial dan Ilmu Politik',
  'Fakultas Kedokteran',
  'Fakultas Ilmu Pendidikan',
  'Fakultas Sains dan Matematika',
  'Fakultas Ilmu Budaya',
];

export const ASPIRATION_CATEGORIES: AspirationCategory[] = [
  'UKT & Keuangan',
  'Fasilitas Kampus',
  'Akademik',
  'Kemahasiswaan',
];

export const JDIH_DOCUMENTS: JdihDocument[] = [
  {
    id: 'doc-adart-km-2025',
    code: 'AD/ART KM 2025',
    title: 'Anggaran Dasar dan Anggaran Rumah Tangga (AD/ART KM 2025)',
    category: 'AD/ART',
    status: 'Berlaku',
    year: 2025,
    ratifiedDate: 'Disahkan: Musyawarah Mahasiswa 2025',
    commission: 'Kongres Mahasiswa & Badan Legislasi',
    pageCount: 48,
    fileSizeLabel: '1,6 MB',
    pdfPreviewUrl:
      'https://drive.google.com/file/d/1oGk8EobdYlbunAUT7dp9h5tlF9TeL2Vw/preview',
    summary:
      'Konstitusi dan pedoman dasar organisasi kemahasiswaan tahun 2025 yang mengatur tata kelola kelembagaan, kewenangan legislasi, mekanisme pengawasan, serta hak dan kewajiban anggota Keluarga Mahasiswa.',
    keyClauses: [
      'Bab II AD: Penegasan asas kedaulatan mahasiswa, fungsi representasi dewan perwakilan, serta keterbukaan informasi kelembagaan.',
      'Bab IV AD: Pembagian mandat fungsi legislasi, pengawasan, penganggaran, dan advokasi aspirasi antar alat kelengkapan dewan.',
      'Bab VIII ART: Ketentuan tata laksana musyawarah mahasiswa, perubahan AD/ART, dan mekanisme ketetapan hukum organisasi.',
    ],
    keywords: [
      'ad/art',
      'ad/art km 2025',
      'anggaran dasar',
      'anggaran rumah tangga',
      'konstitusi',
      '2025',
    ],
  },
  {
    id: 'doc-adart-km-2024',
    code: 'AD/ART KM 2024',
    title: 'Anggaran Dasar dan Anggaran Rumah Tangga (AD/ART) Keluarga Mahasiswa Universitas Nusantara',
    category: 'AD/ART',
    status: 'Berlaku',
    year: 2024,
    ratifiedDate: 'Disahkan: 12 Mei 2024',
    commission: 'Kongres Mahasiswa & Komisi I',
    pageCount: 46,
    fileSizeLabel: '1,4 MB',
    summary:
      'Konstitusi tertinggi organisasi kemahasiswaan Universitas Nusantara yang mengatur kedaulatan mahasiswa, pembagian kekuasaan antara DPM, BEM, dan Lembaga Kemahasiswaan Fakultas, serta hak dan kewajiban anggota Keluarga Mahasiswa.',
    keyClauses: [
      'Pasal 3 AD: Kedaulatan tertinggi organisasi kemahasiswaan berada di tangan seluruh mahasiswa Universitas Nusantara dan dilaksanakan melalui Kongres Mahasiswa serta DPM.',
      'Pasal 14 AD: Dewan Perwakilan Mahasiswa memegang fungsi legislasi, pengawasan anggaran APB-KM, dan penyaluran aspirasi mahasiswa tingkat universitas.',
      'Pasal 29 ART: Perubahan AD/ART hanya dapat dilakukan melalui Sidang Istimewa Kongres Mahasiswa yang dihadiri sekurang-kurangnya dua pertiga delegasi fakultas.',
    ],
    keywords: ['ad/art', 'anggaran dasar', 'anggaran rumah tangga', 'konstitusi', 'kongres'],
  },
  {
    id: 'doc-art-amendemen-2025',
    code: 'TAP Kongres No. 02/2025',
    title: 'Amendemen Anggaran Rumah Tangga KM tentang Keterwakilan Fraksi Fakultas di DPM',
    category: 'AD/ART',
    status: 'Berlaku',
    year: 2025,
    ratifiedDate: 'Disahkan: 21 Juni 2025',
    commission: 'Kongres Mahasiswa & Badan Kehormatan',
    pageCount: 18,
    fileSizeLabel: '640 KB',
    summary:
      'Menyesuaikan formula alokasi kursi anggota DPM per daerah pemilihan fakultas secara proporsional berdasarkan jumlah mahasiswa aktif semester berjalan.',
    keyClauses: [
      'Pasal 11A ART: Setiap fakultas memperoleh minimal dua kursi perwakilan dan tambahan satu kursi untuk setiap kelipatan seribu lima ratus mahasiswa aktif.',
      'Pasal 12B ART: Anggota DPM wajib menyelenggarakan serap aspirasi konstituen fakultas minimal dua kali dalam satu masa sidang.',
    ],
    keywords: ['ad/art', 'amendemen', 'kursi', 'fraksi', 'dapil', 'fakultas'],
  },
  {
    id: 'doc-pemira-2026',
    code: 'RUU KM No. 05/2026',
    title: 'RUU Pemilihan Raya Mahasiswa (Pemira) Universitas Nusantara',
    category: 'Rancangan UU',
    status: 'Pembahasan Tingkat I',
    year: 2026,
    ratifiedDate: 'Target Pengesahan: 18 Desember 2026',
    commission: 'Komisi I & Pansus Pemira',
    pageCount: 34,
    fileSizeLabel: '980 KB',
    summary:
      'Mengatur tata kelola penyelenggaraan pemilihan umum raya mahasiswa yang jujur, langsung, bebas, rahasia, serta mengintegrasikan sistem e-voting terverifikasi berbasis akun mahasiswa resmi.',
    keyClauses: [
      'Pasal 12: Pembentukan Komisi Pemilihan Umum Mahasiswa (KPUM) dan Badan Pengawas Pemira secara independen melalui uji kelayakan terbuka di DPM.',
      'Pasal 27: Standarisasi audit keamanan sistem pemungutan suara elektronik (e-voting) minimal 14 hari sebelum hari pemungutan suara.',
      'Pasal 41: Batasan dana kampanye pasangan calon Ketua BEM dan transparansi laporan pengeluaran kampanye paling lambat 7 hari pasca pemungutan suara.',
    ],
    keywords: ['pemira', 'pemilihan raya', 'e-voting', 'kpum', 'kampanye', 'demokrasi'],
  },
  {
    id: 'doc-ukt-advokasi',
    code: 'RUU KM No. 04/2026',
    title: 'RUU Transparansi dan Mekanisme Banding Uang Kuliah Tunggal (UKT)',
    category: 'Rancangan UU',
    status: 'Uji Publik',
    year: 2026,
    ratifiedDate: 'Uji Publik s.d. 22 Desember 2026',
    commission: 'Komisi III (Advokasi & Aspirasi)',
    pageCount: 24,
    fileSizeLabel: '760 KB',
    summary:
      'Menetapkan standar pendampingan advokasi mahasiswa dalam pengajuan peninjauan ulang golongan UKT, cicilan biaya kuliah, dan keterbukaan alokasi subsidi silang tingkat fakultas.',
    keyClauses: [
      'Pasal 8: Hak setiap mahasiswa memperoleh pendampingan administratif resmi dari Tim Advokasi BEM dan DPM saat mengajukan banding UKT.',
      'Pasal 15: Kewajiban publikasi rekapitulasi kuota keringanan UKT per fakultas di awal semester secara terbuka.',
      'Pasal 19: Mekanisme tanggap darurat bagi mahasiswa terdampak musibah atau perubahan kondisi ekonomi mendadak.',
    ],
    keywords: ['ukt', 'biaya kuliah', 'banding', 'keringanan', 'keuangan', 'advokasi'],
  },
  {
    id: 'doc-tatib-2026',
    code: 'Peraturan DPM No. 02/2026',
    title: 'Peraturan DPM tentang Tata Tertib Sidang Paripurna dan Rapat Kerja',
    category: 'Peraturan DPM',
    status: 'Disahkan',
    year: 2026,
    ratifiedDate: 'Disahkan: 14 Oktober 2026',
    commission: 'Badan Kehormatan & Legislasi',
    pageCount: 28,
    fileSizeLabel: '820 KB',
    summary:
      'Pedoman resmi pelaksanaan Sidang Paripurna Triwulan, mekanisme kuorum, tata cara interupsi, pengambilan keputusan musyawarah mufakat maupun pemungutan suara, serta keterbukaan risalah sidang.',
    keyClauses: [
      'Pasal 5: Sidang Paripurna wajib terbuka untuk seluruh mahasiswa Universitas Nusantara kecuali rapat tertutup terkait sanksi etik personal.',
      'Pasal 18: Setiap rapat paripurna dan rapat dengar pendapat umum wajib mempublikasikan notulensi dan daftar hadir anggota dalam 3x24 jam.',
    ],
    keywords: ['tata tertib', 'sidang paripurna', 'kuorum', 'risalah', 'aturan sidang'],
  },
  {
    id: 'doc-kode-etik-2025',
    code: 'Peraturan DPM No. 01/2025',
    title: 'Peraturan DPM tentang Kode Etik dan Disiplin Kehadiran Anggota Dewan',
    category: 'Peraturan DPM',
    status: 'Berlaku',
    year: 2025,
    ratifiedDate: 'Disahkan: 9 April 2025',
    commission: 'Badan Kehormatan DPM',
    pageCount: 16,
    fileSizeLabel: '510 KB',
    summary:
      'Mengatur kewajiban kehadiran anggota dewan pada sidang paripurna dan rapat komisi, larangan konflik kepentingan dalam penganggaran ormawa, serta mekanisme sanksi etik bertingkat.',
    keyClauses: [
      'Pasal 7: Anggota DPM yang tidak menghadiri tiga kali sidang berturut-turut tanpa keterangan sah dikenakan teguran tertulis yang dipublikasikan Badan Kehormatan.',
      'Pasal 14: Anggota DPM dilarang merangkap jabatan sebagai pengurus inti harian di BEM Universitas maupun kepanitiaan pelaksana anggaran yang diawasinya.',
    ],
    keywords: ['kode etik', 'badan kehormatan', 'disiplin', 'sanksi', 'kehadiran'],
  },
  {
    id: 'doc-ormawa-2026',
    code: 'UU KM No. 01/2026',
    title: 'UU Keluarga Mahasiswa tentang Tata Kelola Ormawa dan UKM Kampus',
    category: 'UU KM',
    status: 'Berlaku',
    year: 2026,
    ratifiedDate: 'Disahkan: 20 Agustus 2026',
    commission: 'Komisi I (Legislasi)',
    pageCount: 38,
    fileSizeLabel: '1,1 MB',
    summary:
      'Payung hukum induk yang mengatur hubungan kelembagaan antara DPM, BEM Universitas, BEM Fakultas, Himpunan Mahasiswa Jurusan, dan Unit Kegiatan Mahasiswa (UKM).',
    keyClauses: [
      'Pasal 9: Pengakuan otonomi program kerja UKM dan himpunan jurusan selama tidak bertentangan dengan Anggaran Dasar Keluarga Mahasiswa.',
      'Pasal 24: Kewajiban penyampaian Laporan Pertanggungjawaban (LPJ) keuangan triwulanan berbasis bukti kuitansi terstandardisasi.',
    ],
    keywords: ['ormawa', 'ukm', 'bem', 'himpunan', 'keluarga mahasiswa', 'lpj'],
  },
  {
    id: 'doc-apbkm-2025',
    code: 'UU KM No. 06/2025',
    title: 'UU Keluarga Mahasiswa tentang Pokok-Pokok Pengelolaan Keuangan dan APB-KM',
    category: 'UU KM',
    status: 'Berlaku',
    year: 2025,
    ratifiedDate: 'Disahkan: 15 November 2025',
    commission: 'Komisi II (Pengawasan & Anggaran)',
    pageCount: 30,
    fileSizeLabel: '890 KB',
    summary:
      'Mengatur siklus penyusunan, pembahasan, penetapan, pelaksanaan, hingga audit pertanggungjawaban Anggaran Pendapatan dan Belanja Keluarga Mahasiswa setiap tahun anggaran.',
    keyClauses: [
      'Pasal 10: Rancangan APB-KM wajib diajukan oleh BEM Universitas kepada DPM paling lambat 30 hari sebelum dimulainya tahun kepengurusan baru.',
      'Pasal 22: Minimal 25% alokasi dana kemahasiswaan diprioritaskan untuk dukungan delegasi prestasi akademik, riset, dan pengabdian masyarakat.',
    ],
    keywords: ['apbkm', 'keuangan', 'anggaran', 'bem', 'delegasi', 'audit'],
  },
  {
    id: 'doc-ruang-aman',
    code: 'UU KM No. 03/2026',
    title: 'UU KM tentang Pencegahan Kekerasan dan Ruang Aman Mahasiswa',
    category: 'UU KM',
    status: 'Berlaku',
    year: 2026,
    ratifiedDate: 'Disahkan: 12 September 2026',
    commission: 'Komisi III & Satgas Mahasiswa',
    pageCount: 32,
    fileSizeLabel: '940 KB',
    summary:
      'Mengatur standar kode etik kegiatan pengaderan mahasiswa baru, ruang aman di organisasi kemahasiswaan, serta alur pelaporan dan pendampingan korban di tingkat kampus.',
    keyClauses: [
      'Pasal 6: Pelarangan keras segala bentuk perpeloncoan fisik, intimidasi verbal, dan kekerasan berbasis gender di seluruh kegiatan ormawa.',
      'Pasal 14: Pembentukan kanal pengaduan terenkripsi yang terintegrasi dengan Satgas PPKPT Universitas.',
    ],
    keywords: ['ruang aman', 'kekerasan', 'pengaderan', 'ospek', 'ppkpt', 'etik'],
  },
];

export const AGENDA_SESSIONS: AgendaSession[] = [
  {
    id: 'ag-paripurna-tw3',
    title: 'Sidang Paripurna Triwulan III: Laporan Pengawasan & Pengesahan RUU Pemira',
    dateLabel: '18 Desember 2026',
    timeLabel: '13.00 – 17.00 WIB',
    location: 'Auditorium Utama Gedung Student Center Lt. 3',
    type: 'Sidang Paripurna',
    status: 'Akan Datang',
    leadBody: 'Pimpinan DPM & Seluruh Fraksi Fakultas',
    summary:
      'Agenda utama meliputi penyampaian laporan evaluasi kinerja triwulan III BEM Universitas, pembacaan pandangan akhir fraksi, serta ketok palu pengesahan RUU Pemira 2026.',
    openForPublic: true,
  },
  {
    id: 'ag-rdpu-ukt',
    title: 'Rapat Dengar Pendapat Umum (RDPU): Evaluasi UKT & Fasilitas Parkir Kampus',
    dateLabel: '14 Desember 2026',
    timeLabel: '09.30 – 12.00 WIB',
    location: 'Ruang Rapat Komisi III, Student Center Lt. 2',
    type: 'RDPU',
    status: 'Akan Datang',
    leadBody: 'Komisi III (Advokasi & Aspirasi)',
    summary:
      'Forum dialog terbuka antara perwakilan mahasiswa dari 8 fakultas, tim advokasi BEM, dan Komisi III untuk menyusun naskah rekomendasi penyesuaian UKT semester genap.',
    openForPublic: true,
  },
  {
    id: 'ag-pansus-pemira',
    title: 'Rapat Kerja Pembahasan Daftar Inventarisasi Masalah (DIM) RUU Pemira',
    dateLabel: '11 Desember 2026',
    timeLabel: '15.30 – 18.00 WIB',
    location: 'Ruang Sidang Parlemen, Student Center Lt. 2',
    type: 'Rapat Komisi',
    status: 'Berlangsung',
    leadBody: 'Komisi I & Panitia Khusus Pemira',
    summary:
      'Finalisasi 42 butir DIM terkait syarat verifikasi bakal calon, masa kampanye digital, dan protokol audit e-voting bersama perwakilan UKM Pers Mahasiswa.',
    openForPublic: true,
  },
  {
    id: 'ag-audit-apbkm',
    title: 'Rapat Evaluasi Penyerapan Anggaran Organisasi Kemahasiswaan Triwulan III',
    dateLabel: '30 November 2026',
    timeLabel: '14.00 – 16.30 WIB',
    location: 'Ruang Sidang Komisi II, Student Center Lt. 2',
    type: 'Rapat Komisi',
    status: 'Selesai',
    leadBody: 'Komisi II (Pengawasan & Anggaran)',
    summary:
      'Telah menghasilkan Ketetapan DPM No. 07/2026 tentang percepatan pencairan dana delegasi lomba nasional dan publikasi laporan serapan anggaran bulanan.',
    openForPublic: true,
  },
];

export const COMMISSIONS: CommissionProfile[] = [
  {
    id: 'komisi-1',
    shortName: 'Komisi I',
    fullName: 'Komisi I — Legislasi & Konstitusi Mahasiswa',
    chairperson: 'Nadia Kusumawardhani',
    faculty: 'Fakultas Hukum (Angkatan 2023)',
    memberCount: 9,
    mandate:
      'Menyusun, mengkaji, dan memharmonisasi Rancangan Undang-Undang Keluarga Mahasiswa (RUU KM), Peraturan DPM, serta mengawal kesiapan regulasi Pemilihan Raya Mahasiswa.',
    priorities: [
      'Penyelesaian RUU Pemira 2026 dan aturan teknis e-voting',
      'Kodifikasi produk hukum JDIH Kampus periode 2022–2026',
      'Pendampingan harmonisasi AD/ART Ormawa dan UKM baru',
    ],
  },
  {
    id: 'komisi-2',
    shortName: 'Komisi II',
    fullName: 'Komisi II — Pengawasan Program & Anggaran (APB-KM)',
    chairperson: 'Bagas Prakoso Wibowo',
    faculty: 'Fakultas Ekonomi dan Bisnis (Angkatan 2023)',
    memberCount: 8,
    mandate:
      'Melaksanakan fungsi pengawasan terhadap kebijakan dan serapan Anggaran Pendapatan dan Belanja Keluarga Mahasiswa (APB-KM) oleh eksekutif mahasiswa serta lembaga kemahasiswaan.',
    priorities: [
      'Audit triwulanan serapan dana kegiatan BEM Universitas',
      'Publikasi dasbor keterbukaan dana delegasi prestasi mahasiswa',
      'Evaluasi standar pelaporan keuangan berbasis bukti digital',
    ],
  },
  {
    id: 'komisi-3',
    shortName: 'Komisi III',
    fullName: 'Komisi III — Advokasi, UKT & Aspirasi Mahasiswa',
    chairperson: 'Rizky Pratama Putra',
    faculty: 'Fakultas Ilmu Sosial dan Ilmu Politik (Angkatan 2023)',
    memberCount: 10,
    mandate:
      'Menghimpun, memverifikasi, dan mengawal tindak lanjut aspirasi mahasiswa terkait keringanan UKT, fasilitas penunjang perkuliahan, asrama, serta layanan akademik kampus.',
    priorities: [
      'Pengawalan hasil RDPU peninjauan golongan UKT semester genap',
      'Koordinasi perbaikan penerangan, aksesibilitas difabel, dan Wi-Fi gedung kuliah',
      'Pengelolaan sistem tiket E-Aspirasi dengan target respons maksimal 5 hari kerja',
    ],
  },
  {
    id: 'bk',
    shortName: 'Badan Kehormatan',
    fullName: 'Badan Kehormatan & Penegakan Etik Parlemen',
    chairperson: 'Siti Rahmawati Azzahra',
    faculty: 'Fakultas Ilmu Budaya (Angkatan 2023)',
    memberCount: 5,
    mandate:
      'Menjaga martabat, disiplin kehadiran, dan integritas seluruh anggota Dewan Perwakilan Mahasiswa sesuai Kode Etik serta Peraturan Tata Tertib Sidang Paripurna.',
    priorities: [
      'Pemantauan rekapitulasi kehadiran anggota dalam sidang dan rapat komisi',
      'Penanganan pengaduan dugaan pelanggaran etik anggota dewan secara objektif',
      'Publikasi rapor kinerja kehadiran fraksi setiap triwulan',
    ],
  },
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'news-paripurna-triwulan',
    title:
      'DPM Universitas Nusantara Gelar Sidang Paripurna Triwulan III Bahas Finalisasi RUU Pemira dan Serapan APB-KM',
    category: 'Sidang Paripurna',
    publishedAt: '10 Desember 2026',
    readTime: '4 menit baca',
    author: 'Biro Hubungan Masyarakat & Media DPM',
    excerpt:
      'Seluruh fraksi fakultas menyepakati percepatan uji publik RUU Pemilihan Raya Mahasiswa 2026 serta mewajibkan keterbukaan laporan serapan anggaran delegasi mahasiswa setiap awal bulan.',
    imageKey: 'paripurna',
    imageAlt:
      'Anggota Dewan Perwakilan Mahasiswa sedang memimpin Sidang Paripurna Triwulan di ruang auditorium kampus',
    paragraphs: [
      'Dewan Perwakilan Mahasiswa (DPM) Universitas Nusantara menyelenggarakan rangkaian rapat persiapan Sidang Paripurna Triwulan III di Auditorium Student Center. Agenda utama sidang mencakup evaluasi kinerja eksekutif mahasiswa serta pembahasan tingkat I terhadap draf Rancangan Undang-Undang Pemilihan Raya Mahasiswa (RUU Pemira) Tahun 2026.',
      'Ketua Komisi I, Nadia Kusumawardhani, menegaskan bahwa revisi aturan Pemira tahun ini berfokus pada jaminan independensi penyelenggara serta audit keamanan sistem e-voting sebelum masa pemungutan suara dibuka. Seluruh masukan dari pers mahasiswa dan himpunan jurusan telah dihimpun ke dalam 42 poin Daftar Inventarisasi Masalah.',
      'Selain agenda legislasi, Sidang Paripurna juga menetapkan rekomendasi pengawasan anggaran dari Komisi II agar pencairan dana dukungan delegasi lomba nasional dan internasional dapat diproses maksimal 10 hari kerja dengan transparansi status pelacakan bagi mahasiswa pengusul.',
    ],
  },
  {
    id: 'news-rdpu-ukt',
    title:
      'Komisi III Himpun 142 Aspirasi Mahasiswa Terkait Skema Banding UKT dan Penambahan Jam Operasional Perpustakaan',
    category: 'Advokasi & Aspirasi',
    publishedAt: '6 Desember 2026',
    readTime: '3 menit baca',
    author: 'Komisi III DPM Universitas Nusantara',
    excerpt:
      'Hasil serap aspirasi lintas fakultas menyoroti perlunya prosedur banding UKT yang lebih ringkas serta perpanjangan jam layanan ruang baca hingga pukul 22.00 WIB menjelang pekan ujian akhir.',
    imageKey: 'ukt',
    imageAlt:
      'Perwakilan mahasiswa dan anggota Komisi III berdiskusi dalam rapat dengar pendapat umum di ruang rapat kampus',
    paragraphs: [
      'Melalui kanal E-Aspirasi dan dialog tatap muka di delapan fakultas, Komisi III mencatat sebanyak 142 aspirasi mahasiswa telah masuk dan ditindaklanjuti dalam bentuk nota kebijakan resmi kepada pimpinan universitas dan BEM.',
      'Dua isu dengan jumlah laporan tertinggi adalah penyederhanaan berkas pengajuan peninjauan ulang golongan Uang Kuliah Tunggal (UKT) serta kebutuhan ruang belajar kolektif dengan akses listrik dan internet stabil pada malam hari selama masa Ujian Akhir Semester.',
      'Hasil Rapat Dengar Pendapat Umum (RDPU) bersama perwakilan advokasi tiap fakultas akan dibawa langsung dalam audiensi resmi dengan Wakil Rektor Bidang Kemahasiswaan dan Keuangan pada pekan mendatang.',
    ],
  },
  {
    id: 'news-jdih-terpadu',
    title:
      'Portal JDIH Kampus Resmi Diluncurkan: Seluruh Produk Hukum Keluarga Mahasiswa Kini Terbuka untuk Publik',
    category: 'Keterbukaan Informasi',
    publishedAt: '29 November 2026',
    readTime: '3 menit baca',
    author: 'Pusat Data & Informasi Legislasi DPM',
    excerpt:
      'Mahasiswa kini dapat menelusuri Undang-Undang KM, Rancangan UU dalam tahap uji publik, hingga Ketetapan Sidang Paripurna secara instan melalui fitur pencarian dokumen cepat.',
    imageKey: 'pemira',
    imageAlt:
      'Suasana pelataran Gedung Pusat Kegiatan Mahasiswa dengan papan informasi publik yang rapi pada sore hari',
    paragraphs: [
      'Sebagai wujud komitmen parlemen mahasiswa yang akuntabel, DPM Universitas Nusantara meresmikan pembaruan portal Jaringan Dokumentasi dan Informasi Hukum (JDIH) Kampus yang terintegrasi di halaman utama situs web parlemen.',
      'Melalui sistem pengarsipan terstruktur ini, setiap anggota Keluarga Mahasiswa maupun pengurus Unit Kegiatan Mahasiswa dapat membaca ringkasan pasal pokok, memantau status pembahasan RUU, serta mengunduh naskah regulasi PDF tanpa prosedur birokrasi yang rumit.',
      'DPM juga membuka ruang tanggapan tertulis pada setiap RUU yang berstatus Uji Publik agar proses legislasi kampus benar-benar partisipatif dan mencerminkan kebutuhan riil mahasiswa.',
    ],
  },
  {
    id: 'news-rapor-fraksi',
    title:
      'Badan Kehormatan Rilis Rapor Kehadiran Triwulan III dengan Capaian Partisipasi Rapat Anggota Sebesar 94%',
    category: 'Badan Kehormatan',
    publishedAt: '22 November 2026',
    readTime: '2 menit baca',
    author: 'Badan Kehormatan DPM',
    excerpt:
      'Transparansi kehadiran anggota dewan dalam 34 rapat kerja dan sidang paripurna dipublikasikan secara berkala guna menjaga akuntabilitas mandat konstituen fakultas.',
    imageKey: 'none',
    imageAlt: 'Ringkasan rapor kinerja dan kehadiran fraksi DPM Universitas Nusantara',
    paragraphs: [
      'Badan Kehormatan DPM Universitas Nusantara mempublikasikan evaluasi kedisiplinan anggota sepanjang masa sidang triwulan III. Dari total 34 agenda sidang paripurna, RDPU, dan rapat komisi yang digelar, rata-rata tingkat kehadiran anggota dewan mencapai 94%.',
      'Ketua Badan Kehormatan, Siti Rahmawati Azzahra, menyampaikan bahwa publikasi rapor kinerja ini menjadi bentuk pertanggungjawaban langsung para wakil mahasiswa kepada pemilih di masing-masing fakultas.',
    ],
  },
];

export const INITIAL_ASPIRATIONS: AspirationItem[] = [
  {
    id: 'asp-088',
    ticketCode: 'ASP-2026-088',
    title: 'Perpanjangan Jam Operasional Ruang Baca Perpustakaan Pusat Saat Pekan UAS',
    category: 'Fasilitas Kampus',
    faculty: 'Fakultas Ilmu Sosial dan Ilmu Politik',
    submitterName: 'Dimas Arya Pratama',
    isAnonymous: false,
    submittedAt: '9 Desember 2026',
    status: 'Ditindaklanjuti',
    description:
      'Mahasiswa membutuhkan akses ruang belajar bersama hingga pukul 22.00 WIB selama dua minggu masa Ujian Akhir Semester agar tidak menumpuk di area selasar fakultas.',
    committeeNote:
      'Komisi III telah mengirimkan surat rekomendasi resmi kepada Kepala UPT Perpustakaan; jadwal uji coba perpanjangan layanan dibahas 15 Desember.',
  },
  {
    id: 'asp-087',
    ticketCode: 'ASP-2026-087',
    title: 'Peninjauan Ulang Berkas Pengajuan Cicilan UKT Semester Genap',
    category: 'UKT & Keuangan',
    faculty: 'Fakultas Teknik',
    submitterName: 'Anonim',
    isAnonymous: true,
    submittedAt: '7 Desember 2026',
    status: 'Dikaji Komisi',
    description:
      'Mohon penyederhanaan syarat surat keterangan penghasilan bagi mahasiswa yang orang tuanya bekerja di sektor informal ketika mengajukan cicilan UKT.',
    committeeNote:
      'Dimasukkan ke dalam daftar pembahasan utama RDPU Evaluasi UKT tanggal 14 Desember 2026.',
  },
  {
    id: 'asp-086',
    ticketCode: 'ASP-2026-086',
    title: 'Transparansi Kuota & Jadwal Pencairan Dana Delegasi Lomba Nasional',
    category: 'Kemahasiswaan',
    faculty: 'Fakultas Sains dan Matematika',
    submitterName: 'Aulia Rahma',
    isAnonymous: false,
    submittedAt: '4 Desember 2026',
    status: 'Selesai',
    description:
      'Tim delegasi olimpiade sains sering kesulitan memantau progres verifikasi proposal dana kegiatan kemahasiswaan sebelum tanggal keberangkatan.',
    committeeNote:
      'Selesai diakomodasi melalui TAP DPM No. 07/2026 tentang kewajiban publikasi serapan dana delegasi setiap awal bulan.',
  },
  {
    id: 'asp-085',
    ticketCode: 'ASP-2026-085',
    title: 'Perbaikan Aksesibilitas Jalur Landai & Lift Gedung Kuliah Bersama B',
    category: 'Akademik',
    faculty: 'Fakultas Ilmu Pendidikan',
    submitterName: 'Fajar Nugroho',
    isAnonymous: false,
    submittedAt: '1 Desember 2026',
    status: 'Diterima',
    description:
      'Lift sisi barat Gedung Kuliah Bersama B sering mengalami gangguan sehingga menyulitkan mahasiswa disabilitas menuju ruang kelas lantai 3 dan 4.',
    committeeNote:
      'Laporan diteruskan ke Komisi III untuk verifikasi lapangan bersama tim sarana prasarana universitas.',
  },
];
