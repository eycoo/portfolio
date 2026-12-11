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
        en: 'Chest X-rays were classified into six categories using a frozen Stable Diffusion U-Net and Dual Feature Aggregation.',
        id: 'Citra rontgen dada diklasifikasikan ke dalam enam kategori menggunakan U-Net Stable Diffusion berbobot tetap dan Dual Feature Aggregation.',
      },
      {
        en: 'DINOv2, MaxViT, and ConvNeXt V2 baselines were outperformed across all four evaluation protocols. A macro F1 of 45.17% and one-vs-rest AUC of 77.47% were achieved on balanced data with feature augmentation, and 38.55% macro F1 on imbalanced data without augmentation.',
        id: 'Model pembanding DINOv2, MaxViT, dan ConvNeXt V2 diungguli pada keempat skenario evaluasi. Pada data seimbang dengan augmentasi fitur, dicapai macro F1 45,17% dan AUC one-vs-rest 77,47%, sedangkan pada data tidak seimbang tanpa augmentasi dicapai macro F1 38,55%.',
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
        en: 'An audio classification prototype was developed to distinguish tuberculosis cough recordings from healthy controls.',
        id: 'Prototipe klasifikasi audio dikembangkan untuk membedakan rekaman batuk penderita tuberkulosis dari partisipan kontrol sehat.',
      },
      {
        en: 'MFCC and spectral features were extracted from each recording and used to train an LSTM classifier.',
        id: 'Fitur MFCC dan spektral diekstraksi dari setiap rekaman dan digunakan untuk melatih model klasifikasi LSTM.',
      },
      {
        en: 'The prototype was awarded the Gold Medal in the Software Development Division at Gemastik XVIII.',
        id: 'Prototipe ini dianugerahi Medali Emas pada Divisi Pengembangan Perangkat Lunak di Gemastik XVIII.',
      },
    ],
    links: { github: 'https://github.com/eycoo/TB-Cough-Detection-Model' },
  },
  {
    id: 'cd-ter',
    title: 'CD-TER: Cryptic-Pocket Conformer Selection on BioEmu',
    year: 2026,
    tags: ['Drug Discovery', 'Deep Learning', 'PyTorch', 'Medical AI', 'BioEmu', 'OpenMM'],
    bullets: [
      {
        en: 'A co-authored study was conducted to diagnose five failure modes in cryptic-pocket docking on frozen BioEmu v1.1, where contrastive decoy-debiased Boltzmann reweighting (CD-TER and adaptive AG-CDTER) was applied to select binding-competent conformers.',
        id: 'Studi kolaboratif disusun untuk memetakan lima penyebab kegagalan docking kantong kriptik pada BioEmu v1.1 berbobot tetap, dengan pembobotan ulang Boltzmann berbasis decoy kontrastif (CD-TER dan AG-CDTER adaptif) diterapkan untuk memilih konformer yang siap berikatan.',
      },
      {
        en: 'The framework was evaluated across 15 metal-free targets (600 conformers), 2 post-2023 OOD targets, 4 held-out prospective targets, and a 6x4 packer-optimizer ablation (3,840 structures). With disulfide-aware OpenMM relaxation, 98.5% of main and 98.8% of prospective frames were cleared, while pocket-volume bias was removed across all 15/15 targets on Vina (+0.380 to -0.065) and Vinardo (+0.286 to -0.095).',
        id: 'Kerangka kerja dievaluasi pada 15 target bebas logam (600 konformer), 2 target OOD pasca-2023, 4 target prospektif, serta ablasi 6x4 packer-optimizer (3.840 struktur). Melalui relaksasi OpenMM sadar ikatan disulfida, 98,5% frame utama dan 98,8% frame prospektif dibersihkan, sementara bias volume kantong dihilangkan di seluruh 15/15 target pada Vina (+0,380 ke -0,065) dan Vinardo (+0,286 ke -0,095).',
      },
      {
        en: 'With CD-TER(α=0.50)+KDE, a -0.256 Å ligand-guided RMSD shift (p = 4.27e-4 vs. uniform) and 0.695 AUROC were achieved. Across 1,320 ChEMBL ligands, 911x to 1,379x speedup over FlowDock was measured using 8-worker CPU Top-5 screening, while FlowDock misfolding (43.79 Å) and BioEmu-2 ligand misplacement (33.22 Å) on Dengue E P12823 were avoided by frozen BioEmu.',
        id: 'Dengan CD-TER(α=0,50)+KDE, dicapai pergeseran RMSD -0,256 Å (p = 4,27e-4 dibanding distribusi seragam) dan AUROC 0,695. Pada 1.320 ligan ChEMBL, percepatan 911x hingga 1.379x dibanding FlowDock diukur melalui penyaringan Top-5 di 8 worker CPU, sementara kesalahan lipatan FlowDock (43,79 Å) dan salah posisi ligan BioEmu-2 (33,22 Å) pada Dengue E P12823 berhasil dihindari oleh BioEmu.',
      },
    ],
    links: {},
  },
  {
    id: 'finvibe',
    title: 'FinVibe: WhatsApp Financial Assistant for Small Businesses',
    year: 2026,
    tags: ['NLP', 'Computer Vision', 'RAG', 'System Design', 'WhatsApp'],
    bullets: [
      {
        en: 'A four-member team was led to develop a WhatsApp-based assistant in which small-business transaction logs are converted into SAK EMKM financial statements, credit scores, and source-grounded advisory responses.',
        id: 'Tim beranggotakan empat orang dipimpin dalam pengembangan asisten berbasis WhatsApp tempat catatan transaksi UMKM dikonversi menjadi laporan keuangan sesuai SAK EMKM, skor kredit, dan jawaban berbasis rujukan.',
      },
      {
        en: 'Modular services were designed for entity extraction with IndoBERT, voice transcription with Whisper, receipt parsing with YOLOv8 Nano and PaddleOCR, and retrieval with Phi-3 Mini and pgvector.',
        id: 'Layanan modular dirancang untuk ekstraksi entitas dengan IndoBERT, transkripsi suara dengan Whisper, pembacaan struk dengan YOLOv8 Nano dan PaddleOCR, serta pencarian rujukan dengan Phi-3 Mini dan pgvector.',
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
        en: 'A co-authored study for the Yogyakarta Economics Symposium was conducted to evaluate whether rainfall anomalies across nine production regions can be used as early warning signals for food price spikes in Yogyakarta.',
        id: 'Studi kolaboratif untuk Yogyakarta Economics Symposium disusun guna menguji apakah anomali curah hujan di sembilan sentra produksi dapat dimanfaatkan sebagai peringatan dini lonjakan harga pangan di DIY.',
      },
      {
        en: "For red bird's-eye chili, AUC was increased from 0.746 to 0.825 over 70 test weeks when ERA5 rainfall anomalies were added to a price-and-calendar baseline, accompanied by a tiered alert framework.",
        id: 'Untuk komoditas cabai rawit merah, AUC ditingkatkan dari 0,746 menjadi 0,825 selama 70 minggu pengujian ketika anomali curah hujan ERA5 ditambahkan ke model dasar harga dan kalender, disertai skema tingkat peringatan.',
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
        en: 'A Phase 1 submission for More than a Hack 2027 was co-authored using an ensemble of temporal convolutional networks, a bidirectional GRU, and Viterbi decoding to segment ball possession from noisy match-tracking data.',
        id: 'Makalah babak pertama More than a Hack 2027 disusun secara kolaboratif menggunakan ansambel jaringan konvolusi temporal, GRU dua arah, dan dekoder Viterbi untuk mensegmentasi penguasaan bola dari data pelacakan pertandingan yang berderau.',
      },
      {
        en: 'A spell F1 of 0.772 was achieved on the five-minute publicly labeled evaluation window; full-match ground-truth scores were not disclosed.',
        id: 'Skor F1 segmen penguasaan bola sebesar 0,772 dicapai pada lima menit jendela evaluasi berlabel publik; skor pertandingan penuh tidak dipublikasikan.',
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
        en: 'A tactile learning tool was developed to translate physical flowchart blocks into executable code for students with visual impairments.',
        id: 'Perangkat pembelajaran taktil dikembangkan untuk menerjemahkan balok diagram alur fisik menjadi kode yang dapat dieksekusi bagi siswa tunanetra.',
      },
      {
        en: 'A custom YOLOv8 model was trained for real-time block recognition under varying lighting conditions and orientations.',
        id: 'Model YOLOv8 khusus dilatih untuk pengenalan balok secara real-time dalam berbagai kondisi pencahayaan dan orientasi.',
      },
      {
        en: 'Spoken audio feedback was integrated so programs can be constructed and verified without a visual display.',
        id: 'Umpan balik suara diintegrasikan agar program dapat disusun dan diverifikasi tanpa bergantung pada layar.',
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
        en: 'Stable Diffusion XL was fine-tuned with LoRA to synthesize training images for underrepresented Indonesian ethnic groups.',
        id: 'Stable Diffusion XL dilatih ulang (fine-tuning) dengan LoRA untuk menghasilkan citra sintetis bagi kelompok etnis Indonesia yang kurang terwakili dalam dataset.',
      },
      {
        en: 'Classification accuracy for both XGBoost and Vision Transformer (ViT) models was improved after synthetic images were added to the training sets.',
        id: 'Akurasi klasifikasi pada model XGBoost dan Vision Transformer (ViT) ditingkatkan setelah citra sintetis ditambahkan ke data latih.',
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
        en: 'A sequential Hidden Markov Model was compared against frequency-based Multinomial Naive Bayes using MFCC features and k-means vector quantization.',
        id: 'Hidden Markov Model berbasis urutan dibandingkan dengan Multinomial Naive Bayes berbasis frekuensi menggunakan fitur MFCC dan kuantisasi vektor k-means.',
      },
      {
        en: 'Variations in codebook size, training set size, and audio duration were evaluated; on the full training set, up to 90% accuracy and 95% precision were achieved by Naive Bayes.',
        id: 'Variasi ukuran codebook, jumlah data latih, dan durasi audio dievaluasi; pada data latih penuh, akurasi hingga 90% dan presisi 95% dicapai oleh Naive Bayes.',
      },
      {
        en: 'Stronger performance on frequency-dominant tasks was shown by Naive Bayes, while 85% accuracy was achieved by the HMM with a 32-cluster codebook.',
        id: 'Kinerja lebih tinggi pada tugas dominan frekuensi ditunjukkan oleh Naive Bayes, sedangkan akurasi 85% dicapai oleh HMM dengan codebook 32 klaster.',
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
        en: 'Acoustic direction-of-arrival estimation and visual pose detection were combined to identify and localize the individual coughing within a group.',
        id: 'Estimasi arah datang suara (Direction of Arrival) dan deteksi pose visual digabungkan untuk mengidentifikasi serta melokalisasi individu yang batuk dalam kelompok.',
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
        en: 'A BPDP research proposal was co-authored to map oil palm trees and vacant planting sites from RGB drone imagery, screen for visible Ganoderma symptoms, and plan inspection and harvest routes.',
        id: 'Proposal riset BPDP disusun secara kolaboratif untuk memetakan pohon sawit dan titik tanam kosong dari citra drone RGB, menyaring gejala visual Ganoderma, serta merencanakan rute inspeksi dan panen.',
      },
      {
        en: 'A field census of approximately 2,000 trees is proposed to evaluate whether more symptomatic trees are detected during initial visits by priority-based routing than by random or sequential inspection.',
        id: 'Sensus lapangan terhadap sekitar 2.000 pohon direncanakan untuk menguji apakah lebih banyak pohon bergejala terdeteksi pada kunjungan awal melalui rute berbasis prioritas dibanding inspeksi acak atau berurutan.',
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
        en: 'Digital product design for a BUDAYA GO! 2026 proposal was led to specify a web application where sketches are compared against documented Yogyakarta nitik batik motifs, discrepancies are highlighted, and structured feedback from experienced artisans is recorded.',
        id: 'Perancangan produk digital untuk proposal BUDAYA GO! 2026 dipimpin untuk merumuskan aplikasi web tempat sketsa dibandingkan dengan motif batik nitik Yogyakarta terdokumentasi, perbedaan ditandai, serta masukan terstruktur dari perajin berpengalaman dicatat.',
      },
      {
        en: 'The review features are proposed as an extension of BatikGAN; field validation with batik artisans has not yet been conducted.',
        id: 'Fitur peninjauan dirancang sebagai usulan pengembangan BatikGAN; validasi lapangan bersama perajin batik belum dilakukan.',
      },
    ],
    links: {},
  },
]
