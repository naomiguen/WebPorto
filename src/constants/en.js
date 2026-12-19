// Terjemahan English. Teks asli (Indonesia) tetap di constants/index.js; di sini hanya versi English-nya.
// Cara kerjanya: dicocokkan lewat kunci, bukan urutan. Kalau sebuah entri belum diterjemahkan,
// situs otomatis memakai teks Indonesia-nya, jadi menambah entri baru di index.js tidak merusak apa pun.
//
//   profile        -> kunci "main"
//   education      -> kunci: institution
//   work           -> kunci: key
//   achievements   -> kunci: key
//   organizations  -> kunci: role (Indonesia)
//   committees     -> kunci: event
//   projects       -> kunci: title (Indonesia)
//   skillTags      -> kunci: key
//   gallery        -> kunci: slug halaman; "kegiatan" berkunci nama kegiatan (Indonesia)

export const EN = {
  profile: {
    main: {
      about:
        "Final-year Informatics undergraduate at Institut Teknologi Kalimantan (GPA 3.64) and 2026 Bank Indonesia Scholarship recipient, focused on machine learning and data science. Experienced in developing ANN- and AutoML-based weather classification models at BMKG, backed by full-stack web development skills to turn models into ready-to-use applications. Active in campus organizations and committees, and used to working in a structured way.",
    },
  },

  education: {
    "Institut Teknologi Kalimantan": {
      year: "August 2023 - April 2027 (expected)",
      major: "Bachelor of Informatics",
      description:
        "Focused on web technology development and the application of machine learning, artificial intelligence, and data science.",
      highlights: [
        { label: "GPA", value: "3.64/4.00" },
        { label: "Thesis", value: "Rainfall Event Classification in the Sepinggan Area Using the AutoGluon Algorithm" },
      ],
    },
    "SMAN 1 Panti": {
      year: "2020 - 2023",
      major: "Mathematics & Natural Sciences (MIPA)",
      description:
        "Graduated from the Mathematics & Natural Sciences track and achieved the highest scores in Chemistry and Physics.",
    },
  },

  work: {
    "tutor-keness": {
      period: "October 2026 - Present",
      role: "Part-Time Tutor",
      organization: "Keness Tutoring Center (Bimbel Keness)",
      points: [
        "Prepare curriculum-based materials and teach elementary to senior/vocational high school students face to face.",
        "Write monthly reports on each student's learning progress.",
      ],
    },
    "bmkg-intern": {
      period: "January - May 2026",
      location: "Balikpapan, East Kalimantan",
      points: [
        "Developed a weather classification model using an Artificial Neural Network (ANN) and Automated Machine Learning (AutoML), from processing station observation data to model evaluation, to support weather prediction accuracy.",
        "Developed a functional web system with React.js and JavaScript, integrating Supabase (PostgreSQL) as the backend service and database management.",
        "Assisted in designing an Enterprise Architecture model to align operational business processes with IT systems at the station level.",
      ],
    },
    "ta-struktur-data": {
      period: "August - December 2026",
      role: "Teaching Assistant, Data Structures",
      points: [
        "Assisted the lecturer in running classes and supported 90 students in understanding data structure concepts such as sorting algorithms (bubble sort), linked lists, and binary search trees.",
        "Helped students work through their programming assignments.",
      ],
    },
    "ta-pcd": {
      period: "August - December 2026",
      role: "Teaching Assistant, Digital Image Processing",
      points: [
        "Supported 90 students in Python-based digital image processing practicums, from exploratory analysis (EDA) and preprocessing of image data to choosing processing techniques that suit the condition of each image.",
        "Graded students' practicum assignment notebooks.",
      ],
    },
    "lab-fisika": {
      period: "September - December 2025",
      role: "Laboratory Assistant, Physics I",
      location: "Balikpapan, East Kalimantan",
      points: [
        "Guided and supervised more than 100 students in Physics I practicum sessions, particularly in the Calorimeter and Spring Constant modules.",
        "Guided experimental data collection and quantitative analysis so that students could interpret results accurately.",
        "Ensured the proper use of laboratory equipment and compliance with safety protocols.",
        "Assessed and provided structured feedback on practicum reports to strengthen students' scientific writing skills.",
      ],
    },
  },

  achievements: {
    "beasiswa-bi": {
      badge: "Scholarship",
      title: "Bank Indonesia Scholarship Recipient (Central Banking Education)",
    },
  },

  organizations: {
    "Sekretaris Divisi Pendidikan dan Kebudayaan": {
      year: "May 2026 - Present",
      role: "Secretary, Education and Culture Division",
      description:
        "Preparing activity proposals and budget plans (RAB) for the division's work programs, documenting meetings in minutes, and managing the division's administration and correspondence.",
    },
    "Kepala Divisi Eksternal": {
      year: "March 2026 - Present",
      role: "Head of External Division",
      organization: "Managerial Body of KM ITK (Student Union)",
      description:
        "Leading the division in planning and running work programs that involve parties outside the campus, and building and maintaining relationships with external organizations and partners.",
    },
    "Kepala Departemen Persekutuan": {
      year: "March 2026 - Present",
      role: "Head of Fellowship Department",
      organization: "Christian Student Fellowship (PMK)",
      description:
        "Leading the Fellowship Department by planning, coordinating, and supervising department programs in line with the organization's goals and values. Organizing fellowship activities, spiritual development programs, and community-building initiatives among members. Regularly monitoring and evaluating the implementation of work programs to ensure effectiveness and continuous improvement.",
    },
    "Kepala Departemen Dalam Negeri HMIF ITK": {
      year: "August 2025 - March 2026",
      role: "Head of Internal Affairs Department, HMIF ITK",
      description:
        "Led the design and supervision of the department's work programs in line with HMIF ITK's organizational guidelines. Responsible for the organization's internal affairs, coordination of members and between divisions, and regular evaluation of work programs.",
    },
    "Staff Badan Manajerial": {
      year: "2025",
      role: "Managerial Body Staff",
      description:
        "Responsible for finding and providing speakers for the PMO and PDO activities of every student association at ITK.",
    },
    "Pemandu LKMM ITK": {
      year: "2024 - Present",
      role: "LKMM ITK Facilitator",
      organization: "LKMM ITK FACILITATORS",
      description:
        "Designing training concepts at ITK and serving as a speaker at LKMM Pra-TD, LKMM TD, and PP LKMM as part of developing students' leadership and managerial skills.",
    },
    "Staff Departemen Dalam Negeri HMIF": {
      role: "Internal Affairs Department Staff, HMIF",
      description:
        "Responsible for planning and carrying out several work programs, such as the Graduation Thanksgiving (Syukuran Wisuda) and Sekolah Sidang.",
    },
    "Staff Magang Departemen Dalam Negeri HMIF": {
      role: "Intern Staff, Internal Affairs Department HMIF",
      description: "Served as MC at the HMIF graduation thanksgiving event.",
    },
  },

  committees: {
    "PP LKMM XII ITK": {
      year: "October 2026 - Present",
      role: "Secretary and Treasurer",
      description:
        "Managing event funds from the campus, preparing the budget plan (RAB) with the division coordinators, and keeping transparent records of cash flow. Preparing proposals, letters, and accountability and financial reports (LPJ and SPJ), then submitting them to the campus finance unit.",
    },
    "Cerdas Kebanksentralan GenBI Balikpapan": {
      year: "October 2026 - Present",
      role: "First Secretary",
      description:
        "Managing the committee's secretarial administration, from activity proposals to correspondence, and documenting every meeting in minutes as a reference for decisions and follow-ups.",
    },
    "Penyambutan Mahasiswa Baru Informatika 2024": {
      event: "Informatics New Student Welcoming 2024",
      role: "Master of Ceremony (MC)",
      description:
        "Wrote the MC script and hosted the welcoming event for new Informatics students from opening to closing, keeping the flow and atmosphere of the event on track.",
    },
    "Decathlon PMK ITK": {
      role: "Expert Staff, Event Division",
      description:
        "Responsible for designing the creative concept and compiling a detailed rundown, and coordinating every element of the event to make sure it ran on time and according to the established plan.",
    },
    "Infinite Vol.4": {
      role: "Expert Staff, Event Division",
      description:
        "Designed the concept for the Informatics Internship Expo and the exhibition of IoT, Game, and Deep Learning course projects as a platform to publish student work and promote the Informatics Study Program.",
    },
    "Retreat PMK ITK 2024": {
      role: "Staff, Event Division",
      description:
        "Responsible for designing the concept and theme of the event for new students across Institut Teknologi Kalimantan, including the design of indoor and outdoor games and the structured arrangement of participant groups.",
    },
    "HUT KM ITK 2024": {
      role: "Staff, Fundraising Division",
      description:
        "Responsible for preparing sales reports and developing sales strategies to reach the targets that were set.",
    },
    "SPIn ETAM ITK 2024": {
      role: "Staff, Event Division",
      description:
        "Served as Liaison Officer (LO) for SPIn ETAM as the communication link with participants, ensured accurate information delivery, and contributed to designing the flashmob choreography and the papermob code for the new student welcoming events at Institut Teknologi Kalimantan.",
    },
    "INFINITE Vol.3": {
      role: "Staff, Event Division",
      description:
        "Prepared the Terms of Reference (TOR) for InfoTech EXPO INFINITE Vol. 3 and took part in setting up the decorations, making sure every element of the event was neatly arranged.",
    },
  },

  projects: {
    "Klasifikasi Kejadian Hujan di Wilayah Sepinggan": {
      title: "Rainfall Event Classification in the Sepinggan Area",
      label: "Undergraduate Thesis",
      period: "2026 - Present",
      description:
        "A model that classifies rainfall events for the next 12 hours at Sepinggan Station using AutoGluon, with METAR and radiosonde data from 2022–2025 and GPM satellite rainfall data. Feature engineering combines hourly METAR data with radiosonde data, including historical lag features. The model is evaluated with a chronological 70/15/15 data split using precision, recall, F1-score, and a confusion matrix.",
    },
    "Deteksi Anomali Citra Medis dengan Continual Diffusion Model": {
      title: "Medical Image Anomaly Detection with a Continual Diffusion Model",
      label: "Deep Learning Final Project",
      description:
        "Replicated and adapted the Continual Diffusion Model for Anomaly Detection (CDAD, CVPR 2025), based on Stable Diffusion, for brain tumor MRI and cervical cancer histopathology images. Implemented LoRA, iSVD, gradient projection, and AMN using PyTorch and Hugging Face Diffusers on Google Colab.",
    },
    "CIVA - Citation Intelligence & Verification Assistant": {
      description:
        "A web app that detects fake references in bibliographies, built in a team of 3. The final system reached an F1-score of 0.99 on the general test (196 references) and 0.97 on the manipulation test (220 references). The dataset of genuine references contains 6,000 journal articles from 26 fields and 5,894 books from OpenLibrary. Logistic Regression, Random Forest, and XGBoost were compared on title and author embeddings (multilingual Sentence-BERT) with StratifiedGroupKFold cross-validation; Logistic Regression was selected (ROC-AUC 0.72), calibrated with Platt scaling, and integrated into the FastAPI backend.",
    },
    "Sistem Informasi Enterprise Architecture BMKG": {
      title: "BMKG Enterprise Architecture Information System",
      label: "Internship",
      period: "January - May 2026",
      description:
        "Built during my internship at BMKG, Class I Meteorological Station Sultan Aji Muhammad Sulaiman Sepinggan, Balikpapan. Helped design an Enterprise Architecture model (TOGAF) to align business processes with IT systems, built a web system with React.js and Supabase (PostgreSQL) as the backend, and developed a weather classification model based on ANN and AutoML to improve prediction accuracy.",
    },
    ScanBar: {
      period: "August - December 2025",
      description:
        "ScanBar is a Progressive Web App (PWA) for tracking daily nutrition from Indonesian food and beverage products. Users can scan a package barcode to see its nutritional content (Open Food Facts API and a local database), log their intake in a nutrition journal, follow their progress, and get analysis and recommendations from Google Gemini. For unpackaged food, it offers camera-based nutrition estimates and an AI nutrition chatbot. It also includes a BMR/TDEE calculator for daily nutrition targets and an admin dashboard to manage products and users. Built on the MEVN stack with smart caching to MongoDB Atlas for faster product search.",
    },
    Convertly: {
      period: "November 2025 - Present",
      description:
        "Convertly is a free file toolkit for students with 19 tools in one interface, ranging from compressing, merging, and locking PDFs and automatic ID photos to Word/PowerPoint-to-PDF conversion and OCR for scans. Built with security as a priority: content-based file validation, Redis-backed per-IP rate limiting, and automatic file deletion after 30 minutes. Available in three languages (Indonesian, English, Spanish) with a dark mode.",
    },
  },

  skillTags: {
    teknik: {
      title: "Techniques & Methods",
      items: [
        "Classification",
        "Time series forecasting",
        "Feature engineering",
        "Hyperparameter tuning",
        "Clustering (K-Means, GMM)",
        "Computer vision",
        "Anomaly detection",
        "Diffusion models",
        "LoRA fine-tuning",
        "Exploratory data analysis (EDA)",
        "Data visualization",
        "Statistics",
      ],
    },
    "non-teknis": {
      title: "Soft Skills",
      items: [
        "Analytical thinking",
        "Problem solving",
        "Adaptability",
        "Leadership",
        "Teamwork",
        "Public speaking",
        "Self-driven",
        "Target-oriented",
      ],
    },
  },

  gallery: {
    "sekretaris-divisi-pendidikan-dan-kebudayaan": {
      title: "Secretary, Education and Culture Division, GenBI ITK",
      kegiatan: { "Divisi Pendidikan dan Kebudayaan": "Education and Culture Division" },
    },
    "kepala-departemen-persekutuan": {
      title: "Head of Fellowship Department, PMK",
      kegiatan: { Organogram: "Organogram", "Photo Studio": "Photo Studio" },
    },
    "beasiswa-bank-indonesia": {
      title: "Bank Indonesia Scholarship",
      kegiatan: {
        "Ring One": "Ring One",
        "Divisi Pendidikan dan Kebudayaan": "Education and Culture Division",
        "GenBI Balikpapan": "GenBI Balikpapan",
      },
    },
    "magang-bmkg": {
      title: "BMKG Balikpapan Internship",
      kegiatan: { "Dokumentasi Kegiatan Magang": "Internship Documentation" },
    },
    "kepala-departemen-dalam-negeri-hmif-itk": {
      title: "Head of Internal Affairs Department, HMIF ITK",
      kegiatan: {
        "Foto Dagriww": "Dagriww Photos",
        "Welcome Party Dagri": "Welcome Party Dagri",
        "Welcome Party Staff HMIF Kabinet Impact": "Welcome Party for HMIF Staff, Impact Cabinet",
        "Welcome Party Maba Informatika 2025": "Welcome Party for New Informatics Students 2025",
      },
    },
    "staff-badan-manajerial": {
      title: "Managerial Body Staff, KM ITK",
      kegiatan: { "Kegiatan PMO & PDO": "PMO & PDO Activities" },
    },
    "pemandu-lkmm-itk": {
      title: "LKMM ITK Facilitator",
      kegiatan: { "Sesi Pelatihan LKMM": "LKMM Training Session" },
    },
    "staff-departemen-dalam-negeri-hmif": {
      title: "Internal Affairs Department Staff, HMIF",
      kegiatan: { "Program Kerja Departemen": "Department Work Programs" },
    },
    "staff-magang-departemen-dalam-negeri-hmif": {
      title: "Intern Staff, Internal Affairs Department HMIF",
      kegiatan: { "Syukuran Wisuda HMIF": "HMIF Graduation Thanksgiving" },
    },
  },
};
