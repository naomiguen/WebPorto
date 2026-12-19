// ===== Folder foto =====
// Semua foto ada di dalam folder public/, satu folder per pengalaman.
// Menambah foto: taruh file-nya di folder yang sesuai, lalu tulis nama file-nya di daftar foto
// (photosIn(...)) pada GALLERY_DATA di bawah, dan jalankan:  npm run thumbs
const FOTO = {
  profil         : "/profil",
  pendidikan     : "/pendidikan/sman1-panti",
  magangBmkg     : "/magang-asisten/bmkg",
  beasiswaBi     : "/beasiswa/bank-indonesia",
  pmk            : "/organisasi/pmk-persekutuan",
  kadepHmif      : "/organisasi/hmif-kadep",
  badanManajerial: "/organisasi/km-badan-manajerial",
  pemandu        : "/organisasi/pemandu-lkmm",
  staffHmif      : "/organisasi/hmif-staff",
  staffMagang    : "/organisasi/hmif-staff-magang",
  ppLkmm12       : "/kepanitiaan/pp-lkmm-xii",
  cerdasGenbi    : "/kepanitiaan/cerdas-kebanksentralan-genbi",
  decathlon      : "/kepanitiaan/decathlon-pmk-2025",
  infinite4      : "/kepanitiaan/infinite-vol4",
  mcMaba         : "/kepanitiaan/mc-maba-informatika-2024",
  retreat        : "/kepanitiaan/retreat-pmk-2024",
  hutKm          : "/kepanitiaan/hut-km-2024",
  spinEtam       : "/kepanitiaan/spin-etam-2024",
  infinite3      : "/kepanitiaan/infinite-vol3",
  projek         : "/projek",
};

// photosIn(FOTO.pmk, "a.jpeg", "b.jpeg")  ->  [{ src: "/organisasi/pmk-persekutuan/a.jpeg" }, ...]
// Foto yang diberi keterangan ditulis sebagai objek: { src: "c.jpeg", caption: "Keterangan" }
const photosIn = (folder, ...files) =>
  files.map((f) => (typeof f === "string" ? { src: `${folder}/${f}` } : { ...f, src: `${folder}/${f.src}` }));

// seq("foto", 3)  ->  ["foto1.jpeg", "foto2.jpeg", "foto3.jpeg"]   (untuk nama berurutan)
const seq = (prefix, count, ext = "jpeg") =>
  Array.from({ length: count }, (_, i) => `${prefix}${i + 1}.${ext}`);

export const PROFILE = {
  name: "Naomi Ratna Marisaha Guen",
  photo: `${FOTO.profil}/fotoku.jpg`,
  // File untuk tombol "Download CV". CV baru: timpa file ini di public/cv/ (tanpa alamat, nomor WA, dan tanggal lahir).
  cv: "/cv/CV-Naomi-Ratna-Marisaha-Guen.pdf",
  about: "Mahasiswa tingkat akhir S1 Informatika Institut Teknologi Kalimantan (IPK 3,64) dan Penerima Beasiswa Bank Indonesia 2026 dengan fokus pada machine learning dan data science. Berpengalaman mengembangkan model klasifikasi cuaca berbasis ANN dan AutoML di BMKG, didukung kemampuan pengembangan web full-stack untuk membawa model ke aplikasi yang siap digunakan. Aktif dalam organisasi dan kepanitiaan kampus serta terbiasa bekerja terstruktur.",
};

// highlights bersifat opsional: daftar { label, value } yang tampil di bawah deskripsi (mis. IPK, tugas akhir).
export const EDUCATION = [
  {
    year: "Agustus 2023 - April 2027 (perkiraan)",
    major: "S1 Informatika",
    institution: "Institut Teknologi Kalimantan",
    description: "Berfokus pada pengembangan teknologi web dan penerapan machine learning, kecerdasan buatan, serta data science.",
    highlights: [
      { label: "IPK", value: "3,64/4,00" },
      { label: "Tugas Akhir", value: "Klasifikasi Kejadian Hujan di Wilayah Sepinggan Menggunakan Algoritma AutoGluon" },
    ],
    image: "https://cdn-web.ruangguru.com/file-uploader/09f4d595-174f-432a-b891-850e872a1373.jpeg"
  },
  {
    year: "2020 - 2023",
    major: "Jurusan MIPA",
    institution: "SMAN 1 Panti",
    description: "Lulusan Jurusan MIPA serta peraih nilai tertinggi pada mata pelajaran Kimia dan Fisika.",
    image: `${FOTO.pendidikan}/sma.jpeg`
  }
];

// Pengalaman kerja, magang & asisten (terbaru di atas). `key` dipakai untuk mencocokkan terjemahan English di constants/en.js.
// type: "intern" | "teaching" | "lab" | "tutor" (menentukan ikon). points & description bersifat opsional.
export const WORK_EXPERIENCE = [
  {
    key: "tutor-keness",
    type: "tutor",
    period: "Oktober 2026 - Sekarang",
    role: "Tutor Part Time",
    organization: "Bimbel Keness",
    points: [
      "Menyusun materi sesuai kurikulum dan mengajar tatap muka siswa jenjang SD hingga SMA/SMK.",
      "Membuat laporan bulanan perkembangan belajar siswa.",
    ],
  },
  {
    key: "ta-struktur-data",
    type: "teaching",
    period: "Agustus - Desember 2026",
    role: "Asisten Dosen Struktur Data",
    organization: "Institut Teknologi Kalimantan",
    points: [
      "Membantu dosen dalam pelaksanaan perkuliahan dan mendampingi 90 mahasiswa dalam memahami konsep struktur data, seperti algoritma pengurutan (bubble sort), linked list, dan binary search tree.",
      "Mendampingi mahasiswa dalam menyelesaikan tugas pemrogramannya.",
    ],
  },
  {
    key: "ta-pcd",
    type: "teaching",
    period: "Agustus - Desember 2026",
    role: "Asisten Dosen Pengolahan Citra Digital",
    organization: "Institut Teknologi Kalimantan",
    points: [
      "Mendampingi 90 mahasiswa dalam praktikum pengolahan citra digital berbasis Python, mulai dari eksplorasi data citra (EDA) dan preprocessing hingga pemilihan teknik pengolahan yang sesuai dengan kondisi citra.",
      "Menilai notebook tugas praktikum mahasiswa.",
    ],
  },
  {
    key: "bmkg-intern",
    type: "intern",
    gallery: "magang-bmkg", // slug halaman dokumentasi di GALLERY_DATA
    period: "Januari - Mei 2026",
    role: "Web Developer & Machine Learning Intern",
    organization: "BMKG - Stasiun Meteorologi Kelas I Sultan Aji Muhammad Sulaiman Sepinggan",
    location: "Balikpapan, Kalimantan Timur",
    points: [
      "Mengembangkan model klasifikasi cuaca menggunakan Artificial Neural Network (ANN) dan Automated Machine Learning (AutoML), mulai dari pengolahan data observasi stasiun hingga evaluasi model, untuk mendukung akurasi prediksi cuaca.",
      "Mengembangkan sistem web fungsional berbasis React.js dan JavaScript, mengintegrasikan Supabase (PostgreSQL) sebagai layanan backend dan manajemen database.",
      "Membantu perancangan model Enterprise Architecture untuk menyelaraskan proses bisnis operasional dengan sistem IT di tingkat stasiun.",
    ],
  },
  {
    key: "lab-fisika",
    type: "lab",
    period: "September - Desember 2025",
    role: "Asisten Laboratorium Fisika I",
    organization: "Institut Teknologi Kalimantan",
    location: "Balikpapan, Kalimantan Timur",
    points: [
      "Membimbing dan mengawasi lebih dari 100 mahasiswa dalam sesi praktikum Fisika I, khususnya pada modul Kalorimeter dan Konstanta Pegas.",
      "Memandu pengumpulan data eksperimen dan analisis kuantitatif agar mahasiswa dapat menginterpretasikan hasil secara akurat.",
      "Memastikan penggunaan peralatan laboratorium yang tepat dan kepatuhan terhadap protokol keselamatan.",
      "Menilai dan memberikan umpan balik terstruktur pada laporan praktikum untuk memperkuat kemampuan penulisan ilmiah mahasiswa.",
    ],
  },
];

// Beasiswa & pencapaian. Tambahkan entri baru di sini (lomba, sertifikasi, dll.).
// `key` dipakai untuk mencocokkan terjemahan English di constants/en.js.
export const ACHIEVEMENTS = [
  {
    key: "beasiswa-bi",
    gallery: "beasiswa-bank-indonesia", // slug halaman dokumentasi di GALLERY_DATA
    badge: "Beasiswa",
    year: "2026",
    title: "Penerima Beasiswa Bank Indonesia (Pendidikan Kebanksentralan)",
    issuer: "Bank Indonesia",
  },
];

// Terbaru di atas. `image` opsional: kalau dikosongkan, kartunya tampil tanpa foto.
export const ORGANIZATIONS = [
  {
    year: "Mei 2026 - Sekarang",
    role: "Sekretaris Divisi Pendidikan dan Kebudayaan",
    organization: "GenBI ITK",
    description: "Menyusun proposal kegiatan dan Rencana Anggaran Biaya (RAB) untuk program kerja divisi, mendokumentasikan rapat dalam notulensi, serta mengelola administrasi dan persuratan divisi.",
    image: `${FOTO.beasiswaBi}/divisipendikbud2.jpeg`,
  },
  {
    year: "Maret 2026 - Sekarang",
    role: "Kepala Departemen Persekutuan",
    organization: "Persekutuan Mahasiswa Kristen (PMK)",
    description: "Memimpin Departemen Persekutuan dengan merencanakan, mengoordinasikan, dan mengawasi program departemen sesuai tujuan dan nilai organisasi. Mengorganisir kegiatan persekutuan, program pengembangan rohani, dan inisiatif pembangunan komunitas antar anggota. Memantau dan mengevaluasi pelaksanaan program kerja secara berkala untuk memastikan efektivitas dan perbaikan berkelanjutan.",
    image: `${FOTO.pmk}/organogram1.jpeg`, // foto sampul kartu (opsional)
  },
  {
    year: "Maret 2026 - Sekarang",
    role: "Kepala Divisi Eksternal",
    organization: "Badan Manajerial KM ITK",
    description: "Memimpin divisi dalam merencanakan dan menjalankan program kerja yang berhubungan dengan pihak eksternal kampus, serta membangun dan menjaga relasi dengan organisasi dan mitra di luar kampus.",
    image: `${FOTO.badanManajerial}/kadiv-eksternal.jpeg`,
  },
  {
    year: "2024 - Sekarang",
    role: "Pemandu LKMM ITK",
    organization: "PEMANDU LKMM ITK",
    description: "Merancang konsep pelatihan di ITK dan menjadi pemateri pada kegiatan LKMM Pra-TD, LKMM TD, dan PP LKMM sebagai upaya pengembangan kepemimpinan dan manajerial mahasiswa.",
    image: `${FOTO.pemandu}/pemandu.jpeg`
  },
  {
    year: "Agustus 2025 - Maret 2026",
    role: "Kepala Departemen Dalam Negeri HMIF ITK",
    organization: "HMIF ITK",
    description: "Memimpin perancangan dan pengawasan program kerja departemen sesuai pedoman organisasi HMIF ITK. Bertanggung jawab atas pengelolaan internal organisasi, koordinasi anggota dan antar divisi, serta evaluasi pelaksanaan program kerja secara rutin.",
    image: `${FOTO.kadepHmif}/kadep-hmif.jpeg`
  },
  {
    year: "2025",
    role: "Staff Badan Manajerial",
    organization: "KM ITK",
    description: "Bertanggung jawab mencari dan menyediakan pemateri dalam kegiatan PMO dan PDO setiap himpunan di ITK",
    image: `${FOTO.badanManajerial}/bmj.jpeg`
  },
  {
    year: "2024 - 2025",
    role: "Staff Departemen Dalam Negeri HMIF",
    organization: "HMIF ITK",
    description: "Bertanggung jawab atas perencanaan dan pelaksanaan beberapa program kerja, seperti Syukuran Wisuda dan Sekolah Sidang.",
    image: `${FOTO.staffHmif}/staff_hmif.JPG`
  },
  {
    year: "April 2024 - September 2024",
    role: "Staff Magang Departemen Dalam Negeri HMIF",
    organization: "HMIF ITK",
    description: "Menjadi MC pada acara syukuran wisuda HMIF.",
    image: `${FOTO.staffMagang}/staff_magang.jpeg`
  }
];

// Terbaru di atas. `image` opsional: kalau dikosongkan, kartunya tampil tanpa foto.
// `wide: true` untuk banner atau foto ramai 16:9: ditampilkan utuh, sisi kiri-kanannya tidak terpotong.
export const COMMITTEES = [
  {
    year: "Oktober 2026 - Sekarang",
    role: "Sekretaris dan Bendahara",
    event: "PP LKMM XII ITK",
    description: "Mengelola dana kegiatan dari kampus, menyusun Rencana Anggaran Belanja (RAB) bersama koordinator antar divisi, serta mencatat aliran dana secara transparan. Menyusun proposal, surat, LPJ, dan SPJ kegiatan, lalu melaporkannya kepada unit keuangan kampus.",
    image: `${FOTO.ppLkmm12}/ring-one.jpeg`,
    wide: true,
  },
  {
    year: "Oktober 2026 - Sekarang",
    role: "Sekretaris 1",
    event: "Cerdas Kebanksentralan GenBI Balikpapan",
    description: "Mengelola administrasi kesekretariatan panitia, mulai dari penyusunan proposal kegiatan hingga persuratan, serta mendokumentasikan setiap rapat dalam notulensi sebagai acuan keputusan dan tindak lanjut kepanitiaan.",
    image: `${FOTO.cerdasGenbi}/panitia.jpeg`,
    wide: true,
  },
  {
    year: "2025",
    role: "Staff Ahli Divisi Acara",
    event: "Decathlon PMK ITK",
    description: "Bertanggung jawab dalam merancang konsep kreatif dan menyusun rundown kegiatan secara detail, serta mengoordinasikan seluruh elemen acara untuk memastikan pelaksanaan berjalan tepat waktu dan sesuai dengan rencana yang telah ditetapkan",
    image: `${FOTO.decathlon}/Decathlon.JPG`
  },
  {
    year: "2025",
    role: "Staff Ahli Divisi Acara",
    event: "Infinite Vol.4",
    description: "Merancang konsep Expo Kerja Praktik Informatika dan pameran karya mata kuliah IoT, Game, serta Deep Learning sebagai media publikasi karya mahasiswa dan sarana promosi Program Studi Informatika.",
    image: `${FOTO.infinite4}/expo_infinite.jpg`
  },
  {
    year: "September 2024",
    role: "Master of Ceremony (MC)",
    event: "Penyambutan Mahasiswa Baru Informatika 2024",
    description: "Menyusun skrip MC dan memandu jalannya acara penyambutan mahasiswa baru Informatika dari pembukaan hingga penutupan, serta menjaga alur dan suasana acara tetap kondusif.",
    image: `${FOTO.mcMaba}/mc.jpeg`,
  },
  {
    year: "2024",
    role: "Staf Divisi Acara",
    event: "Retreat PMK ITK 2024",
    description: "Bertanggung jawab atas perancangan konsep dan tema acara bagi mahasiswa baru se-Institut Teknologi Kalimantan, termasuk desain permainan indoor dan outdoor serta pengelolaan pembagian kelompok peserta secara terstruktur.",
    image: `${FOTO.retreat}/retreat.jpeg`
  },
  {
    year: "2024",
    role: "Staf Divisi Dana Usaha",
    event: "HUT KM ITK 2024",
    description: "Bertanggung jawab atas penyusunan laporan penjualan serta pengembangan strategi penjualan untuk mencapai target yang telah ditetapkan.",
    image: `${FOTO.hutKm}/hut_km.jpeg`
  },
  {
    year: "2024",
    role: "Staf Divisi Acara",
    event: "SPIn ETAM ITK 2024",
    description: "Menjadi LO dalam kegiatan SPIn ETAM sebagai penghubung komunikasi dengan peserta, memastikan penyampaian informasi yang akurat, serta berkontribusi dalam perancangan gerakan flashmob dan penyusunan kode papermob untuk rangkaian acara penyambutan mahasiswa baru Institut Teknologi Kalimantan.",
    image: `${FOTO.spinEtam}/Spin_etam.jpeg`
  },
  {
    year: "2023",
    role: "Staf Divisi Acara",
    event: "INFINITE Vol.3",
    description: "Menyusun Term of Reference (TOR) InfoTech EXPO INFINITE Vol. 3 serta berperan dalam pemasangan dekorasi dan memastikan seluruh elemen acara tertata dengan rapi",
    image: `${FOTO.infinite3}/expo.jpeg`
  },
];

// label & period opsional (tampil sebagai badge). `image` opsional: projek tanpa gambar tampil sebagai kartu teks
// di baris paling atas. Tombol demo/repo muncul kalau demoLink / githubLink(s) diisi.
export const PROJECTS = [
  {
    title: "Klasifikasi Kejadian Hujan di Wilayah Sepinggan",
    label: "Tugas Akhir",
    period: "2026 - Sekarang",
    tech: ["Python", "AutoGluon", "Feature Engineering", "METAR & Radiosonde"],
    description: "Model klasifikasi kejadian hujan untuk 12 jam ke depan di Stasiun Sepinggan menggunakan AutoGluon, dengan data METAR dan Radiosonde periode 2022–2025 serta curah hujan satelit GPM. Feature engineering dirancang untuk menggabungkan data METAR per jam dengan data Radiosonde, termasuk fitur lag historis. Model dievaluasi dengan pembagian data kronologis 70/15/15 menggunakan precision, recall, F1-score, dan confusion matrix.",
    isPrivate: false
  },
  {
    title: "Deteksi Anomali Citra Medis dengan Continual Diffusion Model",
    label: "Tugas Besar Deep Learning",
    period: "2026",
    tech: ["PyTorch", "Hugging Face Diffusers", "Stable Diffusion", "LoRA"],
    description: "Mereplikasi dan mengadaptasi Continual Diffusion Model for Anomaly Detection (CDAD, CVPR 2025) berbasis Stable Diffusion untuk citra MRI tumor otak dan histopatologi kanker serviks. LoRA, iSVD, gradient projection, dan AMN diimplementasikan menggunakan PyTorch dan Hugging Face Diffusers di Google Colab.",
    isPrivate: false
  },
  {
    title: "CIVA - Citation Intelligence & Verification Assistant",
    label: "Capstone Project",
    period: "2026",
    tech: ["FastAPI", "Streamlit", "Sentence-BERT", "Scikit-learn", "XGBoost"],
    description: "Aplikasi web untuk mendeteksi referensi palsu pada daftar pustaka, dikerjakan bersama tim 3 orang. Sistem akhir mencapai F1-score 0,99 pada uji umum (196 referensi) dan 0,97 pada uji manipulasi (220 referensi). Dataset referensi asli berisi 6.000 jurnal dari 26 bidang ilmu dan 5.894 buku dari OpenLibrary. Logistic Regression, Random Forest, dan XGBoost dibandingkan pada embedding judul dan penulis (Sentence-BERT multilingual) dengan validasi silang StratifiedGroupKFold; Logistic Regression terpilih (ROC-AUC 0,72), dikalibrasi dengan Platt scaling, lalu diintegrasikan ke backend FastAPI.",
    githubLink: "https://github.com/naomiguen/civa",
    isPrivate: false
  },
  {
    title: "Sistem Informasi Enterprise Architecture BMKG",
    label: "Magang",
    period: "Januari - Mei 2026",
    tech: ["React.js", "Supabase", "TOGAF Framework", "ANN & AutoML"],
    description: "Dikerjakan saat magang di BMKG Stasiun Meteorologi Kelas I Sultan Aji Muhammad Sulaiman Sepinggan, Balikpapan. Membantu merancang model Enterprise Architecture (TOGAF) untuk menyelaraskan proses bisnis dengan sistem IT, membangun sistem web berbasis React.js dengan Supabase (PostgreSQL) sebagai backend, serta mengembangkan model klasifikasi cuaca berbasis ANN dan AutoML untuk meningkatkan akurasi prediksi.",
    image: `${FOTO.magangBmkg}/dokum_bmkg.jpeg`,
    isPrivate: true
  },
  {
    title: "Convertly",
    period: "November 2025 - Sekarang",
    tech: ["React.js", "FastAPI", "Python", "Redis", "Docker"],
    description: "Convertly adalah situs alat file gratis untuk mahasiswa dengan 19 alat dalam satu antarmuka, mulai dari kompres, gabung, dan kunci PDF, pas foto otomatis, hingga konversi Word/PowerPoint ke PDF dan OCR untuk scan. Dibangun dengan keamanan sebagai prioritas: validasi file berdasarkan isinya, rate limit per IP berbasis Redis, serta penghapusan file otomatis setelah 30 menit. Tersedia dalam tiga bahasa (Indonesia, English, Español) dengan mode gelap.",
    image: `${FOTO.projek}/convertly.png`,
    githubLinks: [
      { label: "Repo Frontend", labelEn: "Frontend Repo", url: "https://github.com/naomiguen/convertly-frontend" },
      { label: "Repo Backend", labelEn: "Backend Repo", url: "https://github.com/naomiguen/convertly-backend" },
    ],
    isPrivate: false
  },
  {
    title: "ScanBar",
    period: "Agustus - Desember 2025",
    tech: ["Vue.js", "Express", "Node.js", "MongoDB", "Supabase", "PWA"],
    description: "ScanBar adalah Progressive Web App (PWA) pelacak nutrisi harian untuk produk makanan dan minuman Indonesia. Pengguna dapat memindai barcode kemasan untuk melihat kandungan gizi (Open Food Facts API dan database lokal), mencatat asupan di jurnal nutrisi, memantau progresnya, dan mendapat analisis serta rekomendasi dari Google Gemini. Untuk makanan tanpa kemasan, tersedia perkiraan nutrisi dari foto kamera dan chatbot gizi berbasis AI. Dilengkapi kalkulator BMR/TDEE untuk target nutrisi harian, serta dashboard admin untuk mengelola produk dan pengguna. Dibangun dengan arsitektur MEVN dan smart caching ke MongoDB Atlas agar pencarian produk lebih cepat.",
    image: `${FOTO.projek}/Scanbar.png`,
    demoLink: "https://scan-bar-y26r.vercel.app/",
    githubLink: "https://github.com/naomiguen/fe-scanbar",
    isPrivate: false
  },
];

// Baris marquee: 1) bahasa & framework, 2) machine learning & data, 3) database & tools.
// `icon` opsional: kalau tidak ada logonya, isi `mono` (singkatan) sebagai pengganti.
export const SKILLS = {
  coding: [
    { name: "JavaScript", icon: "/skills/javascript.svg" },
    { name: "React.js", icon: "/skills/react.svg" },
    { name: "Vue.js", icon: "/skills/vuejs.svg" },
    { name: "Node.js", icon: "/skills/nodejs.svg" },
    { name: "Express.js", icon: "/skills/express.svg" },
    { name: "Python", icon: "/skills/python.svg" },
    { name: "FastAPI", icon: "/skills/fastapi.svg" },
    { name: "Streamlit", icon: "/skills/streamlit.svg" },
    { name: "HTML", icon: "/skills/html5.svg" },
    { name: "CSS", icon: "/skills/css3.svg" },
    { name: "Tailwind CSS", icon: "/skills/tailwindcss.svg" },
  ],
  machineLearning: [
    { name: "PyTorch", icon: "/skills/pytorch.svg" },
    { name: "TensorFlow", icon: "/skills/tensorflow.svg" },
    { name: "Scikit-learn", icon: "/skills/scikitlearn.svg" },
    { name: "XGBoost", mono: "XGB" },
    { name: "AutoGluon", mono: "AG" },
    { name: "Hugging Face", icon: "/skills/huggingface.svg" },
    { name: "Sentence-Transformers", mono: "ST" },
    { name: "Pandas", icon: "/skills/pandas.svg" },
    { name: "NumPy", icon: "/skills/numpy.svg" },
    { name: "Matplotlib", icon: "/skills/matplotlib.svg" },
  ],
  dataTools: [
    { name: "SQL", icon: "/skills/sql.svg" },
    { name: "MySQL", icon: "/skills/mysql.svg" },
    { name: "PostgreSQL", icon: "/skills/postgresql.svg" },
    { name: "Supabase", icon: "/skills/supabase.svg" },
    { name: "MongoDB", icon: "/skills/mongodb.svg" },
    { name: "Redis", icon: "/skills/redis.svg" },
    { name: "Git", icon: "/skills/git.svg" },
    { name: "GitHub", icon: "/skills/github.svg" },
    { name: "Google Colab", icon: "/skills/googlecolab.svg" },
    { name: "Jupyter Notebook", icon: "/skills/jupyter.svg" },
    { name: "Figma", icon: "/skills/figma.svg" },
    { name: "Google Workspace", icon: "/skills/googleworkspace.svg" },
    { name: "Microsoft Office", icon: "/skills/microsoftoffice.svg" },
  ],
};

// Keahlian tanpa logo, tampil sebagai dua kartu di bawah marquee.
// `key` dipakai untuk mencocokkan terjemahan English di constants/en.js.
export const SKILL_TAGS = [
  {
    key: "teknik",
    title: "Teknik & Metode",
    items: [
      "Klasifikasi",
      "Forecasting time series",
      "Feature engineering",
      "Hyperparameter tuning",
      "Clustering (K-Means, GMM)",
      "Computer vision",
      "Anomaly detection",
      "Diffusion model",
      "Fine-tuning LoRA",
      "Eksplorasi data (EDA)",
      "Visualisasi data",
      "Statistika",
    ],
  },
  {
    key: "non-teknis",
    title: "Non Teknis",
    items: [
      "Berpikir analitis",
      "Pemecahan masalah",
      "Adaptabilitas",
      "Kepemimpinan",
      "Kerja tim",
      "Public speaking",
      "Mandiri",
      "Berorientasi pada target",
    ],
  },
];

export const GALLERY_DATA = {
  // Slug = nama peran dalam huruf kecil dengan spasi jadi "-" (lihat toSlug di Experience.jsx).
  // Cara menambah foto: taruh file di folder FOTO.<pengalaman>, lalu tambahkan nama file-nya di photosIn(...).
  "kepala-departemen-persekutuan": {
    title: "Kepala Departemen Persekutuan PMK",
    kegiatan: [
      {
        nama: "Organogram",
        photos: photosIn(FOTO.pmk, ...seq("organogram", 4)),
      },
      {
        nama: "Photo Studio",
        photos: photosIn(FOTO.pmk, ...seq("photostudio", 16)),
      },
    ],
  },

  "beasiswa-bank-indonesia": {
    title: "Beasiswa Bank Indonesia",
    kegiatan: [
      {
        nama: "Ring One",
        photos: photosIn(FOTO.beasiswaBi, ...seq("ringone", 4)),
      },
      {
        nama: "Divisi Pendidikan dan Kebudayaan",
        photos: photosIn(FOTO.beasiswaBi, ...seq("divisipendikbud", 2)),
      },
      {
        nama: "GenBI Balikpapan",
        photos: photosIn(FOTO.beasiswaBi, ...seq("genbi", 4)),
      },
    ],
  },

  "sekretaris-divisi-pendidikan-dan-kebudayaan": {
    title: "Sekretaris Divisi Pendidikan dan Kebudayaan GenBI ITK",
    kegiatan: [
      {
        nama: "Divisi Pendidikan dan Kebudayaan",
        photos: photosIn(FOTO.beasiswaBi, ...seq("divisipendikbud", 2)),
      },
    ],
  },

  "magang-bmkg": {
    title: "Magang BMKG Balikpapan",
    kegiatan: [
      {
        nama: "Dokumentasi Kegiatan Magang",
        // bmkg1.jpeg ... bmkg11.jpeg. Foto baru: taruh di folder ini, lalu ubah angka di seq("bmkg", 11)
        photos: photosIn(FOTO.magangBmkg, "dokum_bmkg.jpeg", ...seq("bmkg", 11)),
      },
    ],
  },

  "kepala-departemen-dalam-negeri-hmif-itk": {
    title: "Kepala Departemen Dalam Negeri HMIF ITK",
    kegiatan: [
      {
        nama: "Foto Dagriww",
        photos: photosIn(FOTO.kadepHmif, "kadep-hmif.jpeg", ...seq("foto", 3)),
      },
      {
        nama: "Welcome Party Dagri",
        photos: photosIn(FOTO.kadepHmif, ...seq("wepedagri", 4)),
      },
      {
        nama: "Welcome Party Staff HMIF Kabinet Impact",
        photos: photosIn(FOTO.kadepHmif, ...seq("wepestaff", 7), "wepestaff10.JPG"),
      },
      {
        nama: "Welcome Party Maba Informatika 2025",
        photos: photosIn(FOTO.kadepHmif, ...seq("wepestaff", 7), "wepestaff10.JPG"),
      },
    ],
  },

  "staff-badan-manajerial": {
    title: "Staff Badan Manajerial KM ITK",
    kegiatan: [
      {
        nama: "Kegiatan PMO & PDO",
        photos: photosIn(FOTO.badanManajerial, "bmj.jpeg"),
      },
    ],
  },

  "pemandu-lkmm-itk": {
    title: "Pemandu LKMM ITK",
    kegiatan: [
      {
        nama: "Sesi Pelatihan LKMM",
        photos: photosIn(FOTO.pemandu, "pemandu.jpeg"),
      },
    ],
  },

  "staff-departemen-dalam-negeri-hmif": {
    title: "Staff Departemen Dalam Negeri HMIF",
    kegiatan: [
      {
        nama: "Program Kerja Departemen",
        photos: photosIn(FOTO.staffHmif, "staff_hmif.JPG"),
      },
    ],
  },

  "staff-magang-departemen-dalam-negeri-hmif": {
    title: "Staff Magang Departemen Dalam Negeri HMIF",
    kegiatan: [
      {
        nama: "Syukuran Wisuda HMIF",
        photos: photosIn(FOTO.staffMagang, "staff_magang.jpeg"),
      },
    ],
  },
};

// Tulisan pilihan dari Medium. Untuk mengganti atau menambah: edit daftar ini
// (judul, url, tanggal "YYYY-MM-DD", menit baca, dan kutipan pembukanya).
export const MEDIUM_URL = "https://medium.com/@guenn4";

export const WRITINGS = [
  {
    title: "Bukankah Manusia Itu Dinamis?",
    url: "https://medium.com/@guenn4/bukankah-manusia-itu-dinamis-dfd8ed3034ea",
    date: "2026-08-24",
    minutes: 3,
    excerpt: "Ada orang-orang yang tanpa sadar kita masukkan ke dalam sebuah kotak. Kita mengenalnya sebagai orang yang kasar, cuek, menyebalkan, atau sulit diajak bicara. Lalu setiap kali…",
  },
  {
    title: "Apakah Kita Benar-Benar Mengenal Tuhan?",
    url: "https://medium.com/@guenn4/apakah-kita-benar-benar-mengenal-tuhan-bcf472a937b0",
    date: "2026-08-09",
    minutes: 3,
    excerpt: "Hari ini aku kembali diingatkan tentang satu hal yang terdengar sederhana: Apakah aku benar-benar mengenal Tuhan, atau selama ini aku hanya tahu tentang Tuhan?",
  },
  {
    title: "Siapa yang Bilang Kamu Merepotkan?",
    url: "https://medium.com/@guenn4/siapa-yang-bilang-kamu-merepotkan-adb10b55c546",
    date: "2026-08-06",
    minutes: 3,
    excerpt: "Pernah enggak sih kamu mengurungkan niat untuk meminta tolong, bukan karena enggak ada yang bisa membantu, tapi karena takut dianggap merepotkan?",
  },
  {
    title: "“Kan Cuma Bercanda”, Katanya",
    url: "https://medium.com/@guenn4/kan-cuma-bercanda-katanya-eb9612ba1ec2",
    date: "2026-08-04",
    minutes: 1,
    excerpt: "Dulu aku punya seorang teman yang sangat dekat. Hampir ke mana-mana kami selalu berdua. Kalau ada yang mencari salah satu dari kami, biasanya orang akan bertanya, “Yang…",
  },
];

// Apakah halaman dokumentasi dengan slug ini sudah punya minimal satu foto?
export const hasPhotos = (slug) =>
  GALLERY_DATA[slug]?.kegiatan?.some((k) => k.photos?.length > 0) ?? false;
