// =========================================================
// BAGIAN 01 (UTAMA): PROJEK YANG SUDAH SAYA BUAT
// =========================================================
export const orgProjects = [
  {
    id: "PRJ-01",
    code: "PROJ.01",
    title: "PORTAL INFORMASI HIMPUNAN",
    category: "WEB PLATFORM // FULLSTACK",
    year: "2025",
    status: "DEPLOYED",
    role: "Lead Frontend & UI Architect",
    coverImage: "/images/org/projects/portal-himpunan.jpg",
    summary:
      "Website resmi organisasi sebagai pusat publikasi artikel, kalender program kerja, dan arsip dokumen pengurus.",
    details:
      "Dibangun untuk mempermudah akses informasi bagi mahasiswa serta menyatukan dokumentasi lintas divisi dalam satu antarmuka responsif.",
    techStack: ["React", "Tailwind CSS", "Motion", "REST API"],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com",
    highlights: [
      "Dashboard navigasi agenda & arsip proker terpusat",
      "Optimasi tampilan mobile untuk akses cepat mahasiswa",
      "Sistem komponen modular yang mudah dirawat pengurus baru",
    ],
  },
  {
    id: "PRJ-02",
    code: "PROJ.02",
    title: "LANDING PAGE EVENT & SEMINAR",
    category: "EVENT MICROSITE // UI/UX",
    year: "2025",
    status: "COMPLETED",
    role: "UI Designer & Developer",
    coverImage: "/images/org/projects/event-landing.jpg",
    summary:
      "Halaman kampanye interaktif untuk pendaftaran seminar nasional, lengkap dengan rundown, profil pembicara, dan FAQ.",
    details:
      "Dirancang selaras dengan identitas visual acara agar alur pendaftaran peserta cepat, jelas, dan terlihat profesional.",
    techStack: ["React", "Vite", "Tailwind CSS", "Figma"],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com",
    highlights: [
      "Struktur halaman konversi tinggi untuk pendaftaran peserta",
      "Integrasi tautan registrasi & rundown interaktif",
      "Animasi masuk halus tanpa membebani kecepatan muat",
    ],
  },
  {
    id: "PRJ-03",
    code: "PROJ.03",
    title: "SISTEM ARSIP & INVENTARIS DIVISI",
    category: "INTERNAL TOOL // PRODUCTIVITY",
    year: "2026",
    status: "ACTIVE",
    role: "Creator & Maintainer",
    coverImage: "/images/org/projects/arsip-divisi.jpg",
    summary:
      "Alat bantu internal untuk melacak kebutuhan perlengkapan, link desain, serta status progres tiap program kerja.",
    details:
      "Mengurangi kebingungan pencarian file lintas chat grup dengan sistem pengelompokan direktori dan status kerja yang rapi.",
    techStack: ["JavaScript", "React", "Local Storage", "UI System"],
    liveUrl: "",
    repoUrl: "https://github.com",
    highlights: [
      "Pencatatan cepat status tugas & tenggat waktu panitia",
      "Tautan terstruktur menuju aset desain & dokumentasi",
      "Antarmuka gelap kontras tinggi agar nyaman dipakai malam hari",
    ],
  },
  {
    id: "PRJ-04",
    code: "PROJ.04",
    title: "BRANDING & DESIGN SYSTEM KIT",
    category: "DESIGN SYSTEM // VISUAL IDENTITY",
    year: "2025–2026",
    status: "ARCHIVED",
    role: "Visual Designer",
    coverImage: "/images/org/projects/design-system.jpg",
    summary:
      "Kumpulan template feed Instagram, story, sertifikat, ID card, dan panduan warna resmi satu periode kepengurusan.",
    details:
      "Menjaga konsistensi visual seluruh publikasi organisasi dari awal periode hingga laporan pertanggungjawaban.",
    techStack: ["Figma", "Photoshop", "Canva", "Typography"],
    liveUrl: "",
    repoUrl: "",
    highlights: [
      "Panduan grid, palet warna, dan pasangan tipografi baku",
      "Lebih dari 40+ template siap pakai untuk tim media",
      "Mempercepat waktu produksi konten tiap mendekati acara",
    ],
  },
];

// =========================================================
// BAGIAN 02: 6 FOLDER DESAIN YANG BERGERAK
// Hover: folder membuka & memperlihatkan sedikit isi foto desain
// Klik: membuka galeri gambar lengkap
// =========================================================
export const designFolders = [
  {
    id: "DIR-01",
    num: "01",
    tag: "PAMFLET",
    title: "Pamflet Acara",
    subtitle: "Publikasi utama seminar, webinar & open recruitment",
    countLabel: "9 DESIGNS",
    images: [
      {
        src: "/images/org/designs/pamflet-1.png",
        title: "Pamflet LKMM-PD",
        tool: "canva",
        desc: "Key visual utama publikasi seminar tahunan organisasi.",
      },
      {
        src: "/images/org/designs/pamflet-2.png",
        title: "Pamflet ISCT",
        tool: "Figma",
        desc: "Pamflet kegiatan mahasiswa ke BCA BLUE",
      },
      {
        src: "/images/org/designs/pamflet-3.png",
        title: "Sosialisasi ISCT",
        tool: "Canva",
        desc: "Pamflet sosialisasi ISCT.",
      },
      {
        src: "/images/org/designs/pamflet-4.png",
        title: "Pamflet open registration ISCT",
        tool: "Canva",
        desc: "Pendaftaran peserta ISCT.",
      },
      {
        src: "/images/org/designs/pamflet-5.png",
        title: "Pamflet Jelajah warung",
        tool: "Canva",
        desc: "Publikasi penyediaan jasa.",
      },
      {
        src: "/images/org/designs/pamflet-6.png",
        title: "Pamflet Himsika Bukber",
        tool: "Canva",
        desc: "Publikasi anggota Himsika untuk buka bersama.",
      },
      {
        src: "/images/org/designs/pamflet-7.png",
        title: "Pamflet Pendaftaran Got Talent Revoist 6.0",
        tool: "Canva",
        desc: "Publikasi pendaftaran untuk mengikuti kegiatan Got talent pada ulang tahun yang ke-6.",
      },
      {
        src: "/images/org/designs/pamflet-8.png",
        title: "Pamflet Sosialisasi Isgath",
        tool: "Canva",
        desc: "Publikasi pendaftaran sosialisasi Isgath.",
      },
      {
        src: "/images/org/designs/pamflet-9.png",
        title: "Pamflet Isgath",
        tool: "Canva",
        desc: "Publikasi kegiatan Isgath.",
      },
    ],
  },

  
  {
    id: "DIR-02",
    num: "02",
    tag: "BANNER",
    title: "Banner acara",
    subtitle: "Pemberitahuan proker atau agenda",
    countLabel: "4 DESIGNS",
    images: [
      {
        src: "/images/org/designs/banner-1.png",
        title: "Banner Proker ISCT",
        tool: "Figma",
        desc: "Pemberitahuan acara ISCT",
      },
      {
        src: "/images/org/designs/banner-2.png",
        title: "Banner Agenda Himsika Bukber",
        tool: "Canva",
        desc: "Pemberitahuan agenda Himsika Bukber kepada anggota ataupun demis.",
      },
      {
        src: "/images/org/designs/banner-3.png",
        title: "Banner Proker Musyawara Anggota VII",
        tool: "Canva",
        desc: "Pemberitahuan acara Musyawarah Anggota Himsika maupun demis.",
      },
      {
        src: "/images/org/designs/banner-4.png",
        title: "VBG Revoist 6.0",
        tool: "Canva",
        desc: "VBG Sosialisasi pada Proker Revoist 6.0.",
      },
    ],
  },
  {
    id: "DIR-03",
    num: "03",
    tag: "ID CARD",
    title: "ID Card & Merchandise",
    subtitle: "Identitas panitia, stiker komunitas",
    countLabel: "4 DESIGNS",
    images: [
      {
        src: "/images/org/designs/merch-1.png",
        title: "ID Card Panitia Revoist 6.0",
        tool: "Canva",
        desc: "Desain tanda pengenal dari panitia Revoist 6.0.",
      },
      {
        src: "/images/org/designs/merch-2.png",
        title: "ID Card Panitia Isgath",
        tool: "Canva",
        desc: "Desain tanda pengenal dari panitia Isgath.",
      },
      {
        src: "/images/org/designs/merch-3.png",
        title: "ID Card Panitia LKMM-PD",
        tool: "Canva",
        desc: "Desain tanda pengenal dari panitia LKMM-PD.",
      },
      {
        src: "/images/org/designs/merch-4.png",
        title: "ID Card Panitia Education Fair",
        tool: "Canva",
        desc: "Desain tanda pengenal dari panitia Education Fair.",
      },
      {
        src: "/images/org/designs/merch-5.png",
        title: "ID Card Panitia Study Club",
        tool: "Canva",
        desc: "Desain tanda pengenal dari panitia Study Club.",
      },
      {
        src: "/images/org/designs/merch-6.png",
        title: "ID Card Anggota Himsika",
        tool: "Canva",
        desc: "Desain tanda pengenal dari anggota Himsika.",
      },
      {
        src: "/images/org/designs/merch-7.png",
        title: "ID Card Anggota Himsika",
        tool: "Canva",
        desc: "Desain tanda pengenal dari anggota Himsika.",
      },
      {
        src: "/images/org/designs/merch-8.png",
        title: "Totebag Bussines Company",
        tool: "Canva",
        desc: "Desain totebag Bussines Company.",
      },
      {
        src: "/images/org/designs/merch-9.png",
        title: "Ganci Bussines Company",
        tool: "Canva",
        desc: "Desain ganci Bussines Company.",
      },
    ],
  },
  {
    id: "DIR-04",
    num: "04",
    tag: "FEED",
    title: "Feed Instagram & Story",
    subtitle: "Konten visual untuk publikasi sosial media organisasi",
    countLabel: "10 DESIGNS",
    images: [
      {
        src: "/images/org/designs/feed-1.jpg",
        title: "Close Batch 1 Business Company",
        tool: "Canva",
        desc: "Close Pre Order Business Company.",
      },
      {
        src: "/images/org/designs/feed-2.jpg",
        title: "Pengunguman hasil oprec Revoist 6.0",
        tool: "Canva",
        desc: "Pengumuman hasil seleksi organisasi.",
      },
      {
        src: "/images/org/designs/feed-3.jpg",
        title: "Revoist 6.0 Got Talent",
        tool: "Figma",
        desc: "Pengunguman pendaftaran Got Revoist 6.0.",
      },
      {
        src: "/images/org/designs/feed-4.jpg",
        title: "Slide Bumper & Cue Card",
        tool: "Figma",
        desc: "Layar pembuka LED dan kartu pegangan MC panggung.",
      },
    ],
  },
  {
    id: "DIR-05",
    num: "05",
    tag: "DOCS",
    title: "Sertifikat & Deck Proposal",
    subtitle: "Dokumen resmi sponsorship, pembicara & peserta",
    countLabel: "4 DESIGNS",
    images: [
      {
        src: "/images/org/designs/docs-1.jpg",
        title: "Sertifikat Peserta",
        tool: "Figma",
        desc: "Layout sertifikat formal dengan area penomoran otomatis.",
      },
      {
        src: "/images/org/designs/docs-2.jpg",
        title: "Plakat & Piagam Pembicara",
        tool: "Illustrator // Figma",
        desc: "Desain apresiasi eksklusif bagi pemateri & juri tamu.",
      },
      {
        src: "/images/org/designs/docs-3.jpg",
        title: "Pitch Deck Sponsorship",
        tool: "Figma",
        desc: "Presentasi benefit kerja sama bagi mitra & sponsor acara.",
      },
      {
        src: "/images/org/designs/docs-4.jpg",
        title: "Booklet Panduan Peserta",
        tool: "Figma",
        desc: "Guidebook tata tertib, jadwal, dan peta lokasi kegiatan.",
      },
    ],
  },
  {
    id: "DIR-06",
    num: "06",
    tag: "MOTION",
    title: "UI Shot & Motion Frame",
    subtitle: "Cuplikan storyboard video, thumbnail & eksplorasi UI",
    countLabel: "4 DESIGNS",
    images: [
      {
        src: "/images/org/designs/motion-1.jpg",
        title: "Thumbnail Aftermovie",
        tool: "Photoshop // CapCut",
        desc: "Cover video rekap kegiatan dengan focal point kuat.",
      },
      {
        src: "/images/org/designs/motion-2.jpg",
        title: "Frame Bumper Intro Logo",
        tool: "Alight Motion",
        desc: "Keyframe transisi pembuka logo untuk video teaser.",
      },
      {
        src: "/images/org/designs/motion-3.jpg",
        title: "Story Teaser Frame Set",
        tool: "Figma // CapCut",
        desc: "Rangkaian tampilan vertikal 9:16 untuk promosi cepat.",
      },
      {
        src: "/images/org/designs/motion-4.jpg",
        title: "Mockup Antarmuka Web",
        tool: "Figma",
        desc: "Eksplorasi konsep tampilan halaman portal & dashboard.",
      },
    ],
  },
];

// =========================================================
// BAGIAN 03: ARSIP FOTO SETIAP PROKER (BANYAK FOTO)
// Tampilan berbeda (Vault / Dossier Horizontal)
// Hover: menyebarkan banyak foto sekaligus
// Klik: membuka grid seluruh foto proker + mode zoom
// =========================================================
export const prokerVaults = [
  {
    id: "VK-01",
    vaultNo: "VAULT 01",
    title: "SEMINAR & WORKSHOP TEKNOLOGI",
    division: "DIVISI ACARA & MEDIA KREATIF",
    date: "MARET 2025",
    role: "Kreatif & Dokumentasi Visual",
    summary:
      "Dokumentasi lengkap mulai dari persiapan panggung, registrasi peserta, sesi materi, hingga foto bersama seluruh panitia.",
    photos: [
      { src: "/images/org/proker/seminar-01.jpg", caption: "Persiapan venue & cek sound pagi hari" },
      { src: "/images/org/proker/seminar-02.jpg", caption: "Antrean meja registrasi peserta" },
      { src: "/images/org/proker/seminar-03.jpg", caption: "Sambutan ketua pelaksana & pembukaan" },
      { src: "/images/org/proker/seminar-04.jpg", caption: "Sesi pemaparan materi utama" },
      { src: "/images/org/proker/seminar-05.jpg", caption: "Antusiasme peserta saat sesi tanya jawab" },
      { src: "/images/org/proker/seminar-06.jpg", caption: "Praktik langsung & diskusi meja" },
      { src: "/images/org/proker/seminar-07.jpg", caption: "Penyerahan plakat & sertifikat pemateri" },
      { src: "/images/org/proker/seminar-08.jpg", caption: "Penutupan & foto bersama seluruh peserta" },
      { src: "/images/org/proker/seminar-09.jpg", caption: "Tim panitia di balik layar" },
      { src: "/images/org/proker/seminar-10.jpg", caption: "Evaluasi ringan pasca-acara selesai" },
    ],
  },
  {
    id: "VK-02",
    vaultNo: "VAULT 02",
    title: "MAKRAB & KADERISASI ANGGOTA BARU",
    division: "PSDM & KOORDINASI LAPANGAN",
    date: "AGUSTUS 2025",
    role: "Panitia Inti & Publikasi",
    summary:
      "Rangkaian kegiatan penyambutan anggota baru, dinamika kelompok, sesi bonding malam, hingga pengukuhan angkatan.",
    photos: [
      { src: "/images/org/proker/makrab-01.jpg", caption: "Apel keberangkatan & briefing peserta" },
      { src: "/images/org/proker/makrab-02.jpg", caption: "Perjalanan bersama menuju lokasi acara" },
      { src: "/images/org/proker/makrab-03.jpg", caption: "Sesi perkenalan antar divisi" },
      { src: "/images/org/proker/makrab-04.jpg", caption: "Games kekompakan tim di lapangan" },
      { src: "/images/org/proker/makrab-05.jpg", caption: "Makan bersama seluruh peserta & panitia" },
      { src: "/images/org/proker/makrab-06.jpg", caption: "Sharing pengalaman alumni & pengurus" },
      { src: "/images/org/proker/makrab-07.jpg", caption: "Malam keakraban & pentas seni" },
      { src: "/images/org/proker/makrab-08.jpg", caption: "Sesi api unggun & refleksi malam" },
      { src: "/images/org/proker/makrab-09.jpg", caption: "Foto bersama sunrise pagi hari" },
    ],
  },
  {
    id: "VK-03",
    vaultNo: "VAULT 03",
    title: "PELATIHAN INTERNAL & UPGRADING",
    division: "INTERNAL & PENGEMBANGAN SKILL",
    date: "NOVEMBER 2025",
    role: "Mentor Desain & Eksekusi",
    summary:
      "Dokumentasi sesi upgrading rutin pengurus mengenai manajemen acara, alur kerja kolaborasi, serta produksi media visual.",
    photos: [
      { src: "/images/org/proker/upgrading-01.jpg", caption: "Pembukaan kelas upgrading rutin" },
      { src: "/images/org/proker/upgrading-02.jpg", caption: "Diskusi studi kasus bersama pengurus" },
      { src: "/images/org/proker/upgrading-03.jpg", caption: "Demo workflow desain & template cepat" },
      { src: "/images/org/proker/upgrading-04.jpg", caption: "Pendampingan teknis tiap kelompok" },
      { src: "/images/org/proker/upgrading-05.jpg", caption: "Presentasi hasil mini project peserta" },
      { src: "/images/org/proker/upgrading-06.jpg", caption: "Review & umpan balik antar divisi" },
      { src: "/images/org/proker/upgrading-07.jpg", caption: "Sesi santai & coffee break" },
      { src: "/images/org/proker/upgrading-08.jpg", caption: "Foto dokumentasi akhir sesi" },
    ],
  },
  {
    id: "VK-04",
    vaultNo: "VAULT 04",
    title: "BAKTI SOSIAL & PENUTUPAN PERIODE",
    division: "HUMAS, SOSIAL & LPJ",
    date: "FEBRUARI 2026",
    role: "Tim Media & Laporan Akhir",
    summary:
      "Momen kegiatan pengabdian masyarakat, penyerahan donasi, serta sidang laporan pertanggungjawaban akhir tahun kepengurusan.",
    photos: [
      { src: "/images/org/proker/baksos-01.jpg", caption: "Pengumpulan & pengemasan paket donasi" },
      { src: "/images/org/proker/baksos-02.jpg", caption: "Persiapan logistik menuju lokasi baksos" },
      { src: "/images/org/proker/baksos-03.jpg", caption: "Penyerahan simbolis bersama perwakilan" },
      { src: "/images/org/proker/baksos-04.jpg", caption: "Aktivitas interaktif bersama warga sekitar" },
      { src: "/images/org/proker/baksos-05.jpg", caption: "Distribusi bantuan tahap kedua" },
      { src: "/images/org/proker/baksos-06.jpg", caption: "Rapat persiapan sidang laporan akhir" },
      { src: "/images/org/proker/baksos-07.jpg", caption: "Pemaparan LPJ satu periode penuh" },
      { src: "/images/org/proker/baksos-08.jpg", caption: "Serah terima jabatan & apresiasi" },
      { src: "/images/org/proker/baksos-09.jpg", caption: "Foto keluarga besar kabinet periode ini" },
    ],
  },
];