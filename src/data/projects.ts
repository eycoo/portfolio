import type { ProjectItem } from '../types'

// Ordered by strength of evidence: shipped results and awards first, proposals last.
export const projects: ProjectItem[] = [
  {
    id: 'chest-xray',
    title: 'Chest X-Ray Classification with Stable Diffusion Features',
    year: 2026,
    tags: ['Computer Vision', 'Stable Diffusion', 'PyTorch', 'Medical AI'],
    bullets: [
      {
        en: 'Classified chest X-rays into six categories using a frozen Stable Diffusion U-Net and Dual Feature Aggregation.',
        id: 'Mengelompokkan rontgen dada ke enam kategori dengan U-Net Stable Diffusion berbobot tetap dan Dual Feature Aggregation.',
      },
      {
        en: 'Beat DINOv2, MaxViT, and ConvNeXt V2 across four test setups. Reached 45.17% macro F1 and 77.47% one-vs-rest AUC on balanced data with feature augmentation. On imbalanced data without augmentation, macro F1 was 38.55%.',
        id: 'Mengungguli DINOv2, MaxViT, dan ConvNeXt V2 dalam empat skenario uji. Pada data seimbang dengan augmentasi fitur, model mencapai macro F1 45,17% dan AUC one-vs-rest 77,47%. Pada data tidak seimbang tanpa augmentasi, macro F1 mencapai 38,55%.',
      },
    ],
    links: { github: 'https://github.com/eycoo/ChestX-Ray' },
  },
  {
    id: 'tb-cough',
    title: 'TB Cough Detection from Audio',
    year: 2025,
    tags: ['Deep Learning', 'LSTM', 'Audio Processing', 'Python'],
    award: 'Gold Medal Gemastik XVIII',
    bullets: [
      {
        en: 'Built an audio classification prototype that separates cough recordings of people with TB from those of healthy controls.',
        id: 'Membuat prototipe klasifikasi audio yang membedakan rekaman batuk penderita TB dari peserta kontrol yang sehat.',
      },
      {
        en: 'Extracted MFCCs and spectral features from each recording, then trained an LSTM on them.',
        id: 'Mengambil fitur MFCC dan spektral dari tiap rekaman, lalu melatih LSTM dengan fitur tersebut.',
      },
      {
        en: 'The prototype won Gold in the Software Development division at Gemastik XVIII.',
        id: 'Prototipe ini meraih Medali Emas divisi Pengembangan Perangkat Lunak di Gemastik XVIII.',
      },
    ],
    links: { github: 'https://github.com/eycoo/TB-Cough-Detection-Model' },
  },
  {
    id: 'finvibe',
    title: 'FinVibe: WhatsApp Financial Assistant for Small Businesses',
    year: 2026,
    tags: ['NLP', 'Computer Vision', 'RAG', 'System Design', 'WhatsApp'],
    bullets: [
      {
        en: 'Led a team of four building a WhatsApp tool that turns small-business transactions into SAK EMKM financial reports, credit scores, and answers based on reference material.',
        id: 'Memimpin tim empat orang membuat alat di WhatsApp yang mengubah catatan transaksi UMKM menjadi laporan sesuai SAK EMKM, skor kredit, dan jawaban berdasarkan rujukan.',
      },
      {
        en: 'Designed separate services for entity extraction with IndoBERT, transcription with Whisper, receipt reading with YOLOv8 Nano and PaddleOCR, and retrieval with Phi-3 Mini and pgvector.',
        id: 'Merancang layanan terpisah untuk mengenali entitas dengan IndoBERT, menyalin suara dengan Whisper, membaca struk dengan YOLOv8 Nano dan PaddleOCR, serta mencari rujukan dengan Phi-3 Mini dan pgvector.',
      },
    ],
    links: { github: 'https://github.com/eycoo/C2C' },
  },
  {
    id: 'sigap-diy',
    title: 'SIGAP-DIY: Food Price Early Warning',
    year: 2026,
    tags: ['Time Series', 'Food Prices', 'Climate Data'],
    bullets: [
      {
        en: 'Co-authored a study for the Yogyakarta Economics Symposium testing whether rainfall anomalies in nine production areas could warn of food price spikes in Yogyakarta.',
        id: 'Ikut menulis studi untuk Yogyakarta Economics Symposium. Kami menguji apakah anomali hujan di sembilan sentra produksi bisa memberi peringatan dini lonjakan harga pangan di DIY.',
      },
      {
        en: "For red bird's-eye chili, AUC rose from 0.746 to 0.825 over 70 test weeks when we added ERA5 rainfall anomalies to a price-and-calendar baseline. The study also proposed tiers for issuing alerts.",
        id: 'Untuk cabai rawit merah, AUC naik dari 0,746 ke 0,825 selama 70 minggu pengujian setelah kami menambahkan anomali hujan ERA5 ke model harga dan kalender. Studi ini juga mengusulkan tingkat peringatan.',
      },
    ],
    links: {},
  },
  {
    id: 'pass',
    title: 'PASS: Football Possession Segmentation',
    year: 2026,
    tags: ['Sports Analytics', 'Time Series', 'Deep Learning'],
    bullets: [
      {
        en: 'Co-authored a Phase 1 submission for More than a Hack 2027. The team used an ensemble of temporal convolutional networks, a bidirectional GRU, and Viterbi decoding to label possession from noisy football tracking data.',
        id: 'Ikut menulis makalah untuk babak pertama More than a Hack 2027. Tim memakai gabungan jaringan konvolusi temporal, GRU dua arah, dan dekoder Viterbi untuk membaca penguasaan bola dari data pelacakan pertandingan yang berderau.',
      },
      {
        en: 'The submission reached 0.772 spell F1 on the five minutes with public labels. The full-match score was not available.',
        id: 'Model tim mencapai F1 0,772 untuk segmen penguasaan bola pada lima menit data berlabel publik. Skor untuk pertandingan penuh belum tersedia.',
      },
    ],
    links: {},
  },
  {
    id: 'codesight',
    title: 'CodeSight: Tactile Coding for Visually Impaired Students',
    year: 2025,
    tags: ['Computer Vision', 'YOLOv8', 'OpenCV', 'Accessibility'],
    bullets: [
      {
        en: 'Built a tool that turns physical flowchart blocks into runnable code, so students with visual impairments can learn programming by touch.',
        id: 'Membuat alat yang mengubah balok diagram alur fisik menjadi kode yang bisa dijalankan, agar siswa tunanetra bisa belajar pemrograman lewat sentuhan.',
      },
      {
        en: 'Trained a custom YOLO model to recognize blocks in real time under different lighting and orientations.',
        id: 'Melatih model YOLO untuk mengenali balok secara langsung meski pencahayaan dan arah balok berubah.',
      },
      {
        en: 'Added spoken feedback so students could build and check their programs without a screen.',
        id: 'Menambahkan umpan balik suara agar siswa bisa menyusun dan memeriksa program tanpa melihat layar.',
      },
    ],
    links: { github: 'https://github.com/eycoo/Object-Detection-for-Visually-Impaired-Education' },
  },
  {
    id: 'synthetic-data',
    title: 'Synthetic Data for Indonesian Ethnicities',
    year: 2025,
    tags: ['Stable Diffusion XL', 'LoRA', 'Data Augmentation', 'Computer Vision'],
    bullets: [
      {
        en: 'Fine-tuned Stable Diffusion XL with LoRA to generate images for Indonesian ethnic groups with few examples in the dataset.',
        id: 'Menyesuaikan Stable Diffusion XL dengan LoRA untuk membuat gambar sintetis bagi kelompok etnis Indonesia yang punya sedikit contoh dalam data.',
      },
      {
        en: 'Adding the synthetic images to the training sets raised the accuracy of both XGBoost and ViT classifiers.',
        id: 'Setelah gambar sintetis ditambahkan ke data latih, akurasi pengklasifikasi XGBoost dan ViT sama-sama naik.',
      },
    ],
    links: {},
  },
  {
    id: 'audio-classification',
    title: 'HMM vs Naive Bayes for Audio Classification',
    year: 2025,
    tags: ['HMM', 'Naive Bayes', 'Audio Processing', 'MFCC'],
    bullets: [
      {
        en: 'Compared a Hidden Markov Model, which reads audio as a sequence, with Multinomial Naive Bayes, which only counts frequency patterns. Both used MFCC features and k-means vector quantization.',
        id: 'Membandingkan Hidden Markov Model, yang membaca audio sebagai urutan, dengan Multinomial Naive Bayes, yang hanya menghitung pola frekuensi. Keduanya memakai fitur MFCC dan kuantisasi vektor berbasis k-means.',
      },
      {
        en: 'Varied codebook size, training set size, and audio duration. With the full training set, Naive Bayes reached up to 90% accuracy and 95% precision.',
        id: 'Menguji ukuran codebook, jumlah data latih, dan durasi audio. Dengan data latih lengkap, Naive Bayes mencapai akurasi hingga 90% dan presisi 95%.',
      },
      {
        en: 'Naive Bayes did better on frequency-dominant tasks. The HMM reached 85% accuracy with a 32-cluster codebook.',
        id: 'Naive Bayes lebih baik pada tugas yang didominasi frekuensi. HMM mencapai akurasi 85% dengan codebook berisi 32 klaster.',
      },
    ],
    links: { github: 'https://github.com/eycoo/Final-Project-Kecerdasan-Komputasional' },
  },
  {
    id: 'cough-pose',
    title: 'Cough Localization with Pose and Sound Direction',
    year: 2025,
    tags: ['Computer Vision', 'Audio Processing', 'Direction of Arrival'],
    bullets: [
      {
        en: 'Combined audio direction-of-arrival tracking with pose detection to find which person in a group is coughing.',
        id: 'Menggabungkan perkiraan arah datang suara dan deteksi pose untuk menemukan orang yang batuk dalam kelompok.',
      },
    ],
    links: {},
  },
  {
    id: 'oil-palm-drone-mapping',
    title: 'Oil Palm Mapping with RGB Drones',
    year: 2026,
    tags: ['Research Proposal', 'Computer Vision', 'Geospatial', 'Agriculture'],
    bullets: [
      {
        en: 'Co-developed a BPDP research proposal for using RGB drone imagery to map oil palm trees and empty planting sites, screen for visible Ganoderma symptoms, and plan inspection and harvest routes.',
        id: 'Ikut menyusun proposal riset BPDP untuk memakai citra drone RGB guna memetakan pohon sawit dan titik tanam kosong, menyaring pohon bergejala Ganoderma, serta merencanakan rute inspeksi dan angkutan panen.',
      },
      {
        en: 'The proposal plans a field census of about 2,000 trees to test whether the priority list finds more symptomatic trees in the first visits than random or sequential inspection.',
        id: 'Proposal merencanakan sensus sekitar 2.000 pohon untuk menguji apakah daftar prioritas menemukan lebih banyak pohon bergejala pada kunjungan awal dibanding pemeriksaan acak atau berurutan.',
      },
    ],
    links: {},
  },
  {
    id: 'ragam',
    title: 'RAGAM: Nitik Batik Sketch Review',
    year: 2026,
    tags: ['Research Proposal', 'Computer Vision', 'Image Retrieval'],
    bullets: [
      {
        en: 'Led the digital product design for a BUDAYA GO! 2026 proposal. The team designed a web tool to compare sketches with documented Yogyakarta nitik batik motifs, mark differences, and record feedback from experienced artisans.',
        id: 'Memimpin rancangan produk digital untuk proposal BUDAYA GO! 2026. Tim merancang alat web untuk membandingkan sketsa dengan motif batik nitik Yogyakarta yang terdokumentasi, menandai perbedaan, dan mencatat masukan dari pembatik berpengalaman.',
      },
      {
        en: 'The review features are a proposed extension of BatikGAN. The team has not tested them with artisans.',
        id: 'Fitur peninjauan masih berupa usulan pengembangan BatikGAN. Tim belum mengujinya bersama pembatik.',
      },
    ],
    links: {},
  },
]
