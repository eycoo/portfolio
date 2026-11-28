import type { ProjectItem } from '../types'

export const projects: ProjectItem[] = [
  {
    id: 'tb-cough',
    title: 'TB Cough Detection System',
    year: 2025,
    tags: ['Deep Learning', 'LSTM', 'Audio Processing', 'Python'],
    award: 'Gold Medal Gemastik XVIII',
    bullets: [
      {
        en: 'Won Gold in Software Development at Gemastik XVIII with an audio classification prototype for TB cough recordings.',
        id: 'Meraih Medali Emas divisi Pengembangan Perangkat Lunak di Gemastik XVIII dengan prototipe klasifikasi rekaman batuk TB.',
      },
      {
        en: 'Extracted MFCCs and spectral features from cough recordings, then trained an LSTM to distinguish participants with TB from healthy controls.',
        id: 'Mengambil fitur MFCC dan spektral dari rekaman batuk, lalu melatih LSTM untuk membedakan peserta dengan TB dari peserta kontrol yang sehat.',
      },
    ],
    links: { github: 'https://github.com/eycoo/TB-Cough-Detection-Model' },
  },
  {
    id: 'finvibe',
    title: 'FinVibe',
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
    id: 'chest-xray',
    title: 'Medical Chest X-Ray Classification via Stable Diffusion',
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
    id: 'audio-classification',
    title: 'Sequential vs Frequency Approach on Audio Classification',
    year: 2025,
    tags: ['HMM', 'Naive Bayes', 'Audio Processing', 'MFCC'],
    bullets: [
      {
        en: 'Compared a Hidden Markov Model with Multinomial Naive Bayes using MFCC features and k-means vector quantization.',
        id: 'Membandingkan Hidden Markov Model dan Multinomial Naive Bayes memakai fitur MFCC dan kuantisasi vektor berbasis k-means.',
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
        en: 'Measured higher XGBoost and ViT accuracy after adding the synthetic images to their training sets.',
        id: 'Mengukur akurasi XGBoost dan ViT yang lebih tinggi setelah gambar sintetis ditambahkan ke data latih.',
      },
    ],
    links: {},
  },
  {
    id: 'codesight',
    title: 'CodeSight',
    year: 2025,
    tags: ['Computer Vision', 'YOLOv8', 'OpenCV', 'Accessibility'],
    bullets: [
      {
        en: 'Built a tool that turns physical flowchart blocks into runnable code for students with visual impairments.',
        id: 'Membuat alat yang mengubah balok diagram alur menjadi kode yang bisa dijalankan oleh siswa tunanetra.',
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
    id: 'cough-pose',
    title: 'Cough Pose Detection and DoA',
    year: 2025,
    tags: ['Computer Vision', 'Audio Processing', 'Direction of Arrival'],
    bullets: [
      {
        en: 'Combined audio direction-of-arrival tracking with pose detection to locate the person coughing in a group.',
        id: 'Menggabungkan perkiraan arah datang suara dan deteksi pose untuk menemukan orang yang batuk dalam kelompok.',
      },
    ],
    links: {},
  },
]
