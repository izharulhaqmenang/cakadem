export type AkdUnitId =
  | 'ketua-umum'
  | 'wakil-ketua'
  | 'sekretaris-jenderal'
  | 'bendahara'
  | 'badan-legislasi'
  | 'badan-aspirasi'
  | 'badan-anggaran'
  | 'badan-pengawasan';

export type PengawasanCommissionId = 'Komisi I' | 'Komisi II' | 'Komisi III';

export type AvatarKey =
  | 'ketua-dpm'
  | 'wakil-ketua'
  | 'sekjen'
  | 'bendahara'
  | 'komisi-a'
  | 'komisi-b'
  | 'monogram';

export interface AkdMember {
  id: string;
  name: string;
  role: string;
  fraksi: string;
  cohort: string;
  avatarKey: AvatarKey;
  initials: string;
  commission?: PengawasanCommissionId;
  duties: string[];
}

export interface PengawasanCommissionDetail {
  id: PengawasanCommissionId;
  title: string;
  subtitle: string;
  mandate: string;
}

export interface AkdUnit {
  id: AkdUnitId;
  tabLabel: string;
  group: 'Pimpinan Inti' | 'Badan Kelengkapan' | 'Badan Pengawasan';
  fullName: string;
  summary: string;
  mandatePoints: string[];
  hasCommissionTabs?: boolean;
  commissions?: PengawasanCommissionDetail[];
  members: AkdMember[];
}

export const AKD_UNITS: AkdUnit[] = [
  {
    id: 'ketua-umum',
    tabLabel: 'Ketua Umum (DPM)',
    group: 'Pimpinan Inti',
    fullName: 'Ketua Umum Dewan Perwakilan Mahasiswa',
    summary:
      'Pemegang mandat koordinasi tertinggi lembaga legislatif mahasiswa Universitas Nusantara yang memimpin jalannya Sidang Paripurna, mewakili DPM dalam forum eksternal, serta menjaga keselarasan kerja antarbadan dan komisi.',
    mandatePoints: [
      'Memimpin Sidang Paripurna Triwulan, Sidang Istimewa, dan Rapat Pimpinan DPM.',
      'Menandatangani naskah Undang-Undang KM dan Ketetapan DPM yang telah disahkan.',
      'Melaksanakan koordinasi strategis bersama Rektorat, Majelis Wali Amanat, dan BEM Universitas.',
    ],
    members: [
      {
        id: 'akd-ketum-1',
        name: 'Izharul Haq',
        role: 'Ketua Umum DPM',
        fraksi: '',
        cohort: 'Angkatan 2024',
        avatarKey: 'ketua-dpm',
        initials: 'IH',
        duties: [
          'Memimpin dan mengesahkan agenda persidangan paripurna serta rapat pimpinan.',
          'Mengkoordinasikan seluruh Alat Kelengkapan Dewan agar target legislasi dan pengawasan terpenuhi.',
          'Menjadi juru bicara resmi kelembagaan DPM Universitas Nusantara di tingkat universitas dan nasional.',
        ],
      },
      {
        id: 'akd-ketum-2',
        name: 'Daffa Aditya Mahendra',
        role: 'Staf Ahli Ketua Umum Bidang Hubungan Antarlembaga',
        fraksi: 'Fraksi Fakultas Ilmu Sosial dan Ilmu Politik',
        cohort: 'Angkatan 2023',
        avatarKey: 'monogram',
        initials: 'DA',
        duties: [
          'Menyiapkan naskah pertimbangan kebijakan dan protokol audiensi pimpinan dengan Rektorat.',
          'Menghimpun laporan capaian triwulanan dari setiap ketua badan dan komisi pengawasan.',
        ],
      },
    ],
  },
  {
    id: 'wakil-ketua',
    tabLabel: 'Wakil Ketua Umum',
    group: 'Pimpinan Inti',
    fullName: 'Wakil Ketua Umum Dewan Perwakilan Mahasiswa',
    summary:
      'Mendampingi Ketua Umum dalam mengoordinasikan operasional internal parlemen, memimpin supervisi kinerja Komisi I–III di bawah Badan Pengawasan, serta menggantikan peran pimpinan sidang apabila Ketua Umum berhalangan.',
    mandatePoints: [
      'Mengoordinasikan sinkronisasi jadwal kerja antara Badan Legislasi, Badan Aspirasi, dan Badan Anggaran.',
      'Melakukan supervisi langsung atas penyelesaian tindak lanjut rekomendasi pengawasan komisi.',
      'Memimpin rapat pimpinan teknis persiapan Uji Publik rancangan peraturan mahasiswa.',
    ],
    members: [
      {
        id: 'akd-waketum-1',
        name: 'Alya Nadhira Kusuma',
        role: 'Wakil Ketua Umum DPM',
        fraksi: 'Fraksi Fakultas Ekonomi dan Bisnis',
        cohort: 'Angkatan 2022',
        avatarKey: 'wakil-ketua',
        initials: 'AN',
        duties: [
          'Mengoordinasikan efektivitas kinerja seluruh Badan Kelengkapan dan Komisi Pengawasan.',
          'Memimpin rapat koordinasi lintas komisi terkait evaluasi kebijakan kemahasiswaan dan UKT.',
          'Menjalankan mandat pimpinan sidang paripurna apabila Ketua Umum berhalangan hadir.',
        ],
      },
      {
        id: 'akd-waketum-2',
        name: 'Tiara Puspita Sari',
        role: 'Koordinator Sekretariat Pimpinan & Protokoler',
        fraksi: 'Fraksi Fakultas Ilmu Budaya',
        cohort: 'Angkatan 2023',
        avatarKey: 'monogram',
        initials: 'TP',
        duties: [
          'Mengatur penjadwalan rapat pimpinan bersama pimpinan BEM dan pimpinan fakultas.',
          'Memantau ketercapaian indikator kinerja masa sidang di lingkungan pimpinan DPM.',
        ],
      },
    ],
  },
  {
    id: 'sekretaris-jenderal',
    tabLabel: 'Sekretaris Jenderal',
    group: 'Pimpinan Inti',
    fullName: 'Sekretaris Jenderal Dewan Perwakilan Mahasiswa',
    summary:
      'Penanggung jawab tata kelola administrasi persidangan, persuratan resmi lembaga, pendokumentasian risalah rapat, serta pengelolaan arsip produk hukum pada portal JDIH Kampus.',
    mandatePoints: [
      'Menyusun notulensi resmi, daftar hadir anggota, dan berita acara setiap Sidang Paripurna.',
      'Mengelola registrasi surat masuk/keluar, undangan RDPU, dan pengarsipan dokumen JDIH Kampus.',
      'Mengoordinasikan publikasi keterbukaan informasi publik bersama Biro Humas dan Media DPM.',
    ],
    members: [
      {
        id: 'akd-sekjen-1',
        name: 'Rakha Pradipta Nugraha',
        role: 'Sekretaris Jenderal DPM',
        fraksi: 'Fraksi Fakultas Teknik',
        cohort: 'Angkatan 2023',
        avatarKey: 'sekjen',
        initials: 'RP',
        duties: [
          'Bertanggung jawab atas tertib administrasi kesekretariatan, risalah sidang, dan penomoran ketetapan.',
          'Memastikan setiap produk hukum yang disahkan langsung terpublikasi pada JDIH Kampus dalam 3x24 jam.',
          'Mengelola sistem kearsipan digital dan korespondensi kelembagaan DPM Universitas Nusantara.',
        ],
      },
      {
        id: 'akd-sekjen-2',
        name: 'Hasna Kamilia Putri',
        role: 'Wakil Sekretaris Jenderal Bidang Risalah & JDIH',
        fraksi: 'Fraksi Fakultas Ilmu Pendidikan',
        cohort: 'Angkatan 2024',
        avatarKey: 'monogram',
        initials: 'HK',
        duties: [
          'Mencatat jalannya interupsi, daftar inventarisasi masalah, dan hasil pemungutan suara sidang.',
          'Mengakurasi metadata naskah UU KM dan Peraturan DPM sebelum diunggah ke portal publik.',
        ],
      },
    ],
  },
  {
    id: 'bendahara',
    tabLabel: 'Bendahara',
    group: 'Pimpinan Inti',
    fullName: 'Bendahara Dewan Perwakilan Mahasiswa',
    summary:
      'Mengelola perencanaan, pencairan, pembukuan, dan pelaporan pertanggungjawaban keuangan internal kesekretariatan serta kegiatan persidangan DPM Universitas Nusantara secara akuntabel.',
    mandatePoints: [
      'Menyusun Rencana Anggaran Biaya (RAB) operasional masa sidang dan kegiatan Uji Publik DPM.',
      'Memverifikasi kelengkapan bukti kuitansi dan menyusun Laporan Pertanggungjawaban keuangan triwulanan.',
      'Mempublikasikan ringkasan realisasi belanja operasional DPM sebagai bentuk teladan transparansi.',
    ],
    members: [
      {
        id: 'akd-bendahara-1',
        name: 'Salsabila Az-Zahra',
        role: 'Bendahara Umum DPM',
        fraksi: 'Fraksi Fakultas Ekonomi dan Bisnis',
        cohort: 'Angkatan 2023',
        avatarKey: 'bendahara',
        initials: 'SA',
        duties: [
          'Mengelola arus kas, pencairan dana sidang paripurna, RDPU, dan operasional sekretariat DPM.',
          'Menyusun laporan keuangan triwulanan terstandardisasi untuk diaudit pada Sidang Paripurna.',
          'Menjaga kepatuhan penggunaan anggaran sesuai UU KM tentang Pokok-Pokok Pengelolaan APB-KM.',
        ],
      },
      {
        id: 'akd-bendahara-2',
        name: 'Gilang Ramadhan Putra',
        role: 'Wakil Bendahara & Verifikator Berkas',
        fraksi: 'Fraksi Fakultas Sains dan Matematika',
        cohort: 'Angkatan 2024',
        avatarKey: 'monogram',
        initials: 'GR',
        duties: [
          'Melakukan verifikasi faktual nota belanja dan surat pertanggungjawaban panitia khusus DPM.',
          'Menyiapkan rekapitulasi laporan serapan anggaran bulanan untuk diarsipkan di sekretariat.',
        ],
      },
    ],
  },
  {
    id: 'badan-legislasi',
    tabLabel: 'Badan Legislasi',
    group: 'Badan Kelengkapan',
    fullName: 'Badan Legislasi (Baleg) DPM',
    summary:
      'Alat kelengkapan khusus yang merancang Program Legislasi Mahasiswa (Prolegma), menyusun naskah akademik rancangan undang-undang, serta mengharmonisasikan draf peraturan agar tidak tumpang tindih dengan AD/ART KM.',
    mandatePoints: [
      'Menetapkan daftar prioritas rancangan peraturan dalam Program Legislasi Mahasiswa tahunan.',
      'Melakukan harmonisasi teknik perancangan perundang-undangan terhadap seluruh RUU inisiatif.',
      'Menyelenggarakan Uji Publik draf RUU seperti RUU Pemira dan RUU Banding UKT bersama mahasiswa.',
    ],
    members: [
      {
        id: 'akd-baleg-1',
        name: 'Nadia Kusumawardhani',
        role: 'Ketua Badan Legislasi',
        fraksi: 'Fraksi Fakultas Hukum',
        cohort: 'Angkatan 2023',
        avatarKey: 'komisi-a',
        initials: 'NK',
        duties: [
          'Memimpin penyusunan Program Legislasi Mahasiswa dan rapat harmonisasi draf RUU KM.',
          'Mengawal penyelesaian 42 butir Daftar Inventarisasi Masalah (DIM) RUU Pemira 2026.',
          'Melaporkan perkembangan pembahasan tingkat I setiap RUU kepada Sidang Paripurna.',
        ],
      },
      {
        id: 'akd-baleg-2',
        name: 'Kevin Wijaya Kusuma',
        role: 'Wakil Ketua Badan Legislasi',
        fraksi: 'Fraksi Fakultas Ilmu Sosial dan Ilmu Politik',
        cohort: 'Angkatan 2023',
        avatarKey: 'monogram',
        initials: 'KW',
        duties: [
          'Mengoordinasikan penyusunan naskah akademik dan kajian yuridis rancangan peraturan mahasiswa.',
          'Memfasilitasi forum uji publik lintas UKM dan pers mahasiswa terhadap RUU prioritas.',
        ],
      },
      {
        id: 'akd-baleg-3',
        name: 'Clarissa Putri Maharani',
        role: 'Anggota Badan Legislasi',
        fraksi: 'Fraksi Fakultas Kedokteran',
        cohort: 'Angkatan 2024',
        avatarKey: 'monogram',
        initials: 'CP',
        duties: [
          'Menelaah kesesuaian pasal rancangan regulasi kemahasiswaan terhadap prinsip ruang aman kampus.',
          'Menyusun komparasi tata tertib persidangan serta kodifikasi peraturan JDIH Kampus.',
        ],
      },
    ],
  },
  {
    id: 'badan-aspirasi',
    tabLabel: 'Badan Aspirasi',
    group: 'Badan Kelengkapan',
    fullName: 'Badan Aspirasi Mahasiswa (BAM)',
    summary:
      'Garda terdepan penerimaan, verifikasi awal, dan pengelolaan portal E-Aspirasi Mahasiswa yang menyalurkan aduan UKT, fasilitas kampus, dan layanan akademik ke komisi terkait.',
    mandatePoints: [
      'Mengelola operasional harian sistem tiket E-Aspirasi dengan batas verifikasi maksimal 5 hari kerja.',
      'Menggelar jaring aspirasi langsung di delapan fakultas dan asrama mahasiswa.',
      'Menyusun peta isu prioritas mahasiswa untuk dibahas dalam Rapat Dengar Pendapat Umum (RDPU).',
    ],
    members: [
      {
        id: 'akd-bam-1',
        name: 'Bima Sakti Wicaksono',
        role: 'Ketua Badan Aspirasi',
        fraksi: 'Fraksi Fakultas Ilmu Pendidikan',
        cohort: 'Angkatan 2023',
        avatarKey: 'monogram',
        initials: 'BS',
        duties: [
          'Memimpin verifikasi, klasifikasi, dan distribusi tiket masuk E-Aspirasi kepada Komisi terkait.',
          'Menyelenggarakan survei kebutuhan fasilitas kampus dan forum serap aspirasi lintas fakultas.',
          'Memastikan pelapor menerima pembaruan status hingga tahap penyelesaian akhir.',
        ],
      },
      {
        id: 'akd-bam-2',
        name: 'Meisya Ayuningtyas',
        role: 'Sekretaris Badan Aspirasi',
        fraksi: 'Fraksi Fakultas Ilmu Budaya',
        cohort: 'Angkatan 2023',
        avatarKey: 'monogram',
        initials: 'MA',
        duties: [
          'Mengolah data statistik laporan E-Aspirasi per fakultas dan kategori isu setiap bulan.',
          'Menyusun bahan materi pengaduan mahasiswa untuk agenda RDPU bersama eksekutif kampus.',
        ],
      },
      {
        id: 'akd-bam-3',
        name: 'Arif Hidayatullah',
        role: 'Anggota Badan Aspirasi',
        fraksi: 'Fraksi Fakultas Teknik',
        cohort: 'Angkatan 2024',
        avatarKey: 'monogram',
        initials: 'AH',
        duties: [
          'Melakukan verifikasi faktual lapangan terhadap keluhan aksesibilitas, penerangan, dan ruang belajar.',
          'Mendampingi penyaluran aspirasi mahasiswa tingkat fakultas dan unit kegiatan mahasiswa.',
        ],
      },
    ],
  },
  {
    id: 'badan-anggaran',
    tabLabel: 'Badan Anggaran',
    group: 'Badan Kelengkapan',
    fullName: 'Badan Anggaran (Banggar) DPM',
    summary:
      'Bertugas membahas rancangan Anggaran Pendapatan dan Belanja Keluarga Mahasiswa (APB-KM) bersama eksekutif, menetapkan pagu alokasi dana UKM serta delegasi lomba, dan menyusun rekomendasi realokasi anggaran.',
    mandatePoints: [
      'Membahas dan menetapkan pagu Rancangan APB-KM sebelum tahun kepengurusan berjalan.',
      'Menjaga pemenuhan alokasi minimal 25% dana kemahasiswaan untuk riset dan delegasi prestasi.',
      'Mengkaji usulan perubahan anggaran antarpos program kerja BEM Universitas dan UKM.',
    ],
    members: [
      {
        id: 'akd-banggar-1',
        name: 'Bagas Prakoso Wibowo',
        role: 'Ketua Badan Anggaran',
        fraksi: 'Fraksi Fakultas Ekonomi dan Bisnis',
        cohort: 'Angkatan 2023',
        avatarKey: 'komisi-b',
        initials: 'BP',
        duties: [
          'Memimpin pembahasan rancangan APB-KM bersama Presiden BEM dan Menteri Keuangan BEM.',
          'Menetapkan standar kelayakan pagu dana operasional UKM dan dukungan delegasi lomba nasional.',
          'Menyampaikan nota kesepakatan postur anggaran kemahasiswaan dalam Sidang Paripurna.',
        ],
      },
      {
        id: 'akd-banggar-2',
        name: 'Intan Permata Sari',
        role: 'Wakil Ketua Badan Anggaran',
        fraksi: 'Fraksi Fakultas Sains dan Matematika',
        cohort: 'Angkatan 2023',
        avatarKey: 'monogram',
        initials: 'IP',
        duties: [
          'Menganalisis rasionalisasi RAB program kerja lembaga kemahasiswaan tingkat universitas.',
          'Memastikan transparansi jadwal pencairan dana prestasi mahasiswa di awal setiap bulan.',
        ],
      },
      {
        id: 'akd-banggar-3',
        name: 'Yoga Pranata Putra',
        role: 'Anggota Badan Anggaran',
        fraksi: 'Fraksi Fakultas Kedokteran',
        cohort: 'Angkatan 2024',
        avatarKey: 'monogram',
        initials: 'YP',
        duties: [
          'Mengevaluasi efektivitas penyerapan anggaran pengabdian masyarakat dan riset mahasiswa.',
          'Menyusun rekomendasi realokasi sisa anggaran tidak terserap untuk program prioritas.',
        ],
      },
    ],
  },
  {
    id: 'badan-pengawasan',
    tabLabel: 'Badan Pengawasan',
    group: 'Badan Pengawasan',
    fullName: 'Badan Pengawasan DPM (Komisi I, Komisi II, dan Komisi III)',
    summary:
      'Struktur pengawasan terpadu Dewan Perwakilan Mahasiswa yang terdiri atas tiga komisi kerja utama: Komisi I (Hukum & Konstitusi), Komisi II (Anggaran & Kelembagaan), serta Komisi III (Advokasi, UKT & Layanan Kampus).',
    mandatePoints: [
      'Mengawasi pelaksanaan AD/ART, UU KM, serta program kerja eksekutif mahasiswa secara berkala.',
      'Menindaklanjuti hasil audit kinerja melalui Rapat Kerja Komisi dan Ketetapan Sidang Paripurna.',
      'Membagi ruang lingkup pengawasan secara terstruktur melalui Komisi I, Komisi II, dan Komisi III.',
    ],
    hasCommissionTabs: true,
    commissions: [
      {
        id: 'Komisi I',
        title: 'Komisi I — Pengawasan Konstitusi, Hukum & Keorganisasian',
        subtitle: 'Fokus: Penegakan AD/ART, Tata Kelola Ormawa, dan Pengawasan Pemira',
        mandate:
          'Mengawasi kepatuhan seluruh lembaga eksekutif dan penyelenggara Pemilihan Raya (KPUM/Banwasra) terhadap AD/ART KM, UU Tata Kelola Ormawa, dan Peraturan Tata Tertib.',
      },
      {
        id: 'Komisi II',
        title: 'Komisi II — Pengawasan Program Kerja & Realisasi Anggaran',
        subtitle: 'Fokus: Audit APB-KM, Serapan Dana UKM, dan Delegasi Mahasiswa',
        mandate:
          'Memeriksa laporan pertanggungjawaban keuangan triwulanan BEM Universitas dan UKM, serta mengaudit kesesuaian realisasi belanja dengan Ketetapan APB-KM.',
      },
      {
        id: 'Komisi III',
        title: 'Komisi III — Pengawasan Layanan Akademik, UKT & Fasilitas Kampus',
        subtitle: 'Fokus: Advokasi UKT, Sarana Prasarana, dan Tindak Lanjut E-Aspirasi',
        mandate:
          'Mengawasi pelaksanaan kebijakan keringanan/banding UKT, jam layanan perpustakaan, fasilitas difabel, serta mengawal realisasi rekomendasi RDPU bersama pihak Rektorat.',
      },
    ],
    members: [
      {
        id: 'akd-k1-1',
        name: 'Nadia Kusumawardhani',
        role: 'Ketua Komisi I',
        fraksi: 'Fraksi Fakultas Hukum',
        cohort: 'Angkatan 2023',
        avatarKey: 'komisi-a',
        initials: 'NK',
        commission: 'Komisi I',
        duties: [
          'Mengawasi independensi Panitia Pemilihan Raya (KPUM) dan kesiapan audit e-voting mahasiswa.',
          'Melakukan uji kepatuhan peraturan internal BEM dan himpunan jurusan terhadap AD/ART KM.',
          'Memimpin Rapat Kerja pengawasan regulasi dan tata kelola keorganisasian.',
        ],
      },
      {
        id: 'akd-k1-2',
        name: 'Reza Pahlevi Akbar',
        role: 'Anggota Komisi I',
        fraksi: 'Fraksi Fakultas Ilmu Sosial dan Ilmu Politik',
        cohort: 'Angkatan 2024',
        avatarKey: 'monogram',
        initials: 'RP',
        commission: 'Komisi I',
        duties: [
          'Memantau pelaksanaan prinsip ruang aman dan pelarangan perpeloncoan pada kegiatan pengaderan.',
          'Menyusun catatan pengawasan terhadap surat keputusan eksekutif mahasiswa.',
        ],
      },
      {
        id: 'akd-k2-1',
        name: 'Bagas Prakoso Wibowo',
        role: 'Ketua Komisi II',
        fraksi: 'Fraksi Fakultas Ekonomi dan Bisnis',
        cohort: 'Angkatan 2023',
        avatarKey: 'komisi-b',
        initials: 'BP',
        commission: 'Komisi II',
        duties: [
          'Memimpin audit kinerja dan pemeriksaan LPJ keuangan triwulanan BEM Universitas serta UKM.',
          'Mengawasi kewajiban publikasi dasbor serapan dana delegasi prestasi setiap tanggal 5.',
          'Merumuskan Ketetapan DPM atas temuan evaluasi penyerapan anggaran kemahasiswaan.',
        ],
      },
      {
        id: 'akd-k2-2',
        name: 'Nindya Larasati Dewi',
        role: 'Anggota Komisi II',
        fraksi: 'Fraksi Fakultas Sains dan Matematika',
        cohort: 'Angkatan 2024',
        avatarKey: 'monogram',
        initials: 'NL',
        commission: 'Komisi II',
        duties: [
          'Memverifikasi bukti transaksi dan kesesuaian pos belanja kegiatan mahasiswa berbasis bukti digital.',
          'Mengevaluasi ketepatan waktu penyaluran dana dukungan lomba nasional dan riset.',
        ],
      },
      {
        id: 'akd-k3-1',
        name: 'Rizky Pratama Putra',
        role: 'Ketua Komisi III',
        fraksi: 'Fraksi Fakultas Ilmu Sosial dan Ilmu Politik',
        cohort: 'Angkatan 2023',
        avatarKey: 'monogram',
        initials: 'RP',
        commission: 'Komisi III',
        duties: [
          'Memimpin Rapat Dengar Pendapat Umum (RDPU) evaluasi UKT, fasilitas parkir, dan jam operasional perpustakaan.',
          'Mengawal penyelesaian tiket E-Aspirasi dari tahap Dikaji Komisi hingga tuntas ditindaklanjuti.',
          'Menyampaikan nota rekomendasi kebijakan langsung kepada Wakil Rektor Bidang Kemahasiswaan.',
        ],
      },
      {
        id: 'akd-k3-2',
        name: 'Siti Rahmawati Azzahra',
        role: 'Anggota Komisi III',
        fraksi: 'Fraksi Fakultas Ilmu Budaya',
        cohort: 'Angkatan 2023',
        avatarKey: 'monogram',
        initials: 'SR',
        commission: 'Komisi III',
        duties: [
          'Mengawasi tindak lanjut perbaikan aksesibilitas disabilitas di gedung perkuliahan bersama tim sarpras.',
          'Mendampingi advokasi mahasiswa dalam pengajuan cicilan dan peninjauan ulang golongan UKT.',
        ],
      },
    ],
  },
];
