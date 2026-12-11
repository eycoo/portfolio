import type { ProjectItem } from '../types'

// Ordered by strength of evidence: shipped results and awards first, proposals last.
export const projects: ProjectItem[] = [
  {
    id: 'chest-xray',
    title: 'Chest X-Ray Classification with Stable Diffusion Features',
    year: 2026,
    tags: ['Computer Vision', 'Stable Diffusion', 'PyTorch', 'Medical AI'],
    summary: {
      en: 'Six-class thoracic X-ray classifier using frozen Stable Diffusion U-Net features and Dual Feature Aggregation.',
      id: 'Klasifikasi enam kelas rontgen dada berbasis fitur U-Net Stable Diffusion berbobot tetap dan Dual Feature Aggregation.',
    },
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
    id: 'cd-ter',
    title: 'CD-TER: Cryptic-Pocket Conformer Selection on BioEmu',
    year: 2026,
    tags: ['Drug Discovery', 'Deep Learning', 'PyTorch', 'Medical AI', 'BioEmu', 'OpenMM'],
    summary: {
      en: 'Contrastive decoy-debiased Boltzmann reweighting diagnosing five docking bottlenecks on frozen BioEmu v1.1.',
      id: 'Pembobotan ulang Boltzmann berbasis decoy kontrastif yang memetakan lima hambatan docking pada BioEmu v1.1.',
    },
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
    id: 'tb-cough',
    title: 'TB Cough Detection from Audio',
    year: 2025,
    tags: ['Deep Learning', 'LSTM', 'Audio Processing', 'Python'],
    award: 'Gold Medal Gemastik XVIII',
    summary: {
      en: 'Stacked LSTM cough-audio classifier evaluated on 2,244 recordings, awarded Gold at Gemastik XVIII.',
      id: 'Klasifikasi audio batuk berbasis LSTM bertingkat pada 2.244 rekaman, peraih Medali Emas Gemastik XVIII.',
    },
    bullets: [
      {
        en: 'An audio classification prototype was developed to distinguish tuberculosis cough recordings from healthy controls across 2,244 samples (1,039 TB and 1,205 Non-TB).',
        id: 'Prototipe klasifikasi audio dikembangkan untuk membedakan rekaman batuk tuberkulosis dari kontrol sehat pada 2.244 sampel (1.039 TB dan 1.205 Non-TB).',
      },
      {
        en: '39-dimensional MFCC features (13 base + delta + delta-delta across 63 frames) were extracted to train a two-layer 512-unit LSTM, reaching 83.91% accuracy, 84.79% recall, 81.27% precision, and 83.00% F1 on the 10% held-out test split.',
        id: 'Fitur MFCC 39 dimensi (13 koefisien dasar + delta + delta-delta pada 63 frame) diekstraksi untuk melatih LSTM dua lapis 512 unit, mencapai akurasi 83,91%, recall 84,79%, presisi 81,27%, dan F1 83,00% pada 10% data uji.',
      },
      {
        en: 'The prototype was awarded the Gold Medal in the Software Development Division at Gemastik XVIII.',
        id: 'Prototipe ini dianugerahi Medali Emas pada Divisi Pengembangan Perangkat Lunak di Gemastik XVIII.',
      },
    ],
    links: { github: 'https://github.com/eycoo/TB-Cough-Detection-Model' },
  },
  {
    id: 'finvibe',
    title: 'FinVibe: WhatsApp Financial Assistant for Small Businesses',
    year: 2026,
    tags: ['NLP', 'Computer Vision', 'RAG', 'System Design', 'WhatsApp'],
    summary: {
      en: 'Multimodal WhatsApp system converting text, voice notes, and transfer receipts into SAK EMKM reports.',
      id: 'Sistem WhatsApp multimodal yang mengonversi pesan teks, rekaman suara, dan struk menjadi laporan SAK EMKM.',
    },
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
    summary: {
      en: 'Distributed-lag climate model raising red chili spike prediction AUC from 0.746 to 0.825 (p = 0.030).',
      id: 'Model iklim berkelambanan yang menaikkan AUC prediksi lonjakan cabai rawit merah dari 0,746 ke 0,825 (p = 0,030).',
    },
    bullets: [
      {
        en: 'A co-authored study for the Yogyakarta Economics Symposium was conducted to evaluate whether rainfall anomalies across nine production regions can be used as early warning signals for food price spikes in Yogyakarta.',
        id: 'Studi kolaboratif untuk Yogyakarta Economics Symposium disusun guna menguji apakah anomali curah hujan di sembilan sentra produksi dapat dimanfaatkan sebagai peringatan dini lonjakan harga pangan di DIY.',
      },
      {
        en: "For red bird's-eye chili, AUC was increased from 0.746 to 0.825 over 70 test weeks (0.851 with annual price position) when ERA5 rainfall anomalies were added, beating 32/32 seasonal placebos (p = 0.030) and cutting false alarms from 29.2% to 25.0%.",
        id: 'Untuk komoditas cabai rawit merah, AUC ditingkatkan dari 0,746 menjadi 0,825 selama 70 minggu pengujian (0,851 dengan posisi harga tahunan) saat anomali hujan ERA5 ditambahkan, mengungguli 32/32 tahun plasebo (p = 0,030) serta menurunkan alarm palsu dari 29,2% ke 25,0%.',
      },
    ],
    links: {},
  },
  {
    id: 'pass',
    title: 'PASS: Football Possession Segmentation',
    year: 2026,
    tags: ['Sports Analytics', 'Time Series', 'Deep Learning'],
    summary: {
      en: 'PP-TCN + BiGRU ensemble with rate-calibrated Viterbi decoding reaching 0.772 spellF1 on noisy tracking data.',
      id: 'Ansambel PP-TCN + BiGRU dengan dekoder Viterbi terkalibrasi yang mencapai spellF1 0,772 pada data pelacakan berderau.',
    },
    bullets: [
      {
        en: 'A Phase 1 submission for More than a Hack 2027 was co-authored using an ensemble of temporal convolutional networks (75% PP-TCN) and a bidirectional GRU (25%), followed by rate-calibrated Viterbi decoding across 96 swept configurations.',
        id: 'Makalah babak pertama More than a Hack 2027 disusun secara kolaboratif menggunakan ansambel jaringan konvolusi temporal (75% PP-TCN) dan GRU dua arah (25%), diikuti dekoder Viterbi terkalibrasi dari 96 konfigurasi uji.',
      },
      {
        en: 'A spell F1 of 0.772 and macro F1 of 0.901 were achieved on the five-minute publicly labeled evaluation window (vs. 0.326 official baseline); full-match ground-truth scores were not disclosed.',
        id: 'Skor spellF1 0,772 dan macroF1 0,901 dicapai pada lima menit jendela evaluasi berlabel publik (dibanding baseline resmi 0,326); skor pertandingan penuh tidak dipublikasikan.',
      },
    ],
    links: {
      github: 'https://github.com/eycoo/more-than-a-hack-2027',
      demo: 'https://possession-match-review.vercel.app',
      paper: 'https://github.com/eycoo/more-than-a-hack-2027/blob/main/carried_by_admin.pdf',
    },
  },
  {
    id: 'codesight',
    title: 'CodeSight: Tactile Coding for Visually Impaired Students',
    year: 2025,
    tags: ['Computer Vision', 'YOLOv8', 'OpenCV', 'Accessibility'],
    summary: {
      en: 'INT8-quantized YOLOv8 ONNX pipeline turning physical flowchart blocks into executable code with spoken feedback.',
      id: 'Pipeline YOLOv8 INT8 ONNX yang menerjemahkan balok diagram alur fisik menjadi kode dengan umpan balik suara.',
    },
    bullets: [
      {
        en: 'A tactile learning tool was developed to translate physical flowchart blocks (Start/End, Process, Decision, Input/Output) into executable code for students with visual impairments.',
        id: 'Perangkat pembelajaran taktil dikembangkan untuk menerjemahkan balok diagram alur fisik (Start/End, Process, Decision, Input/Output) menjadi kode yang dapat dieksekusi bagi siswa tunanetra.',
      },
      {
        en: 'A custom YOLOv8 model was trained and exported with ONNX INT8 quantization (up to 3x CPU FPS speedup) for real-time recognition under varying lighting conditions and orientations.',
        id: 'Model YOLOv8 khusus dilatih dan diekspor dengan kuantisasi ONNX INT8 (percepatan CPU hingga 3x FPS) untuk pengenalan real-time pada berbagai pencahayaan dan orientasi.',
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
    summary: {
      en: 'SDXL + LoRA fine-tuning workflow augmenting scarce Indonesian ethnic classes for XGBoost and ViT classifiers.',
      id: 'Alur fine-tuning SDXL + LoRA untuk menambah data kelas etnis Indonesia berjumlah terbatas bagi XGBoost dan ViT.',
    },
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
    summary: {
      en: 'Empirical comparison of sequential HMM against frequency-based Naive Bayes on MFCC vector-quantized urban audio.',
      id: 'Perbandingan empiris HMM berbasis urutan melawan Naive Bayes berbasis frekuensi pada audio MFCC terkuantisasi.',
    },
    bullets: [
      {
        en: 'A sequential Hidden Markov Model was compared against frequency-based Multinomial Naive Bayes using MFCC features and k-means vector quantization.',
        id: 'Hidden Markov Model berbasis urutan dibandingkan dengan Multinomial Naive Bayes berbasis frekuensi menggunakan fitur MFCC dan kuantisasi vektor k-means.',
      },
      {
        en: 'Variations in codebook size (K = 32 to 512), training set size (20% to 100%), and audio duration were evaluated; on the full training set, up to 90% accuracy and 95% precision were achieved by Naive Bayes.',
        id: 'Variasi ukuran codebook (K = 32 hingga 512), porsi data latih (20% hingga 100%), dan durasi audio dievaluasi; pada data latih penuh, akurasi hingga 90% dan presisi 95% dicapai oleh Naive Bayes.',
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
    summary: {
      en: 'Dual-stream fusion matching acoustic direction-of-arrival with visual pose detection in group settings.',
      id: 'Fusi dua aliran yang mencocokkan arah datang suara dengan deteksi pose visual pada skenario kelompok.',
    },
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
    summary: {
      en: 'Proposed BPDP pipeline for OpenDroneMap tree inventory, Ganoderma crown screening, and priority inspection routing.',
      id: 'Proposal riset BPDP untuk inventarisasi pokok OpenDroneMap, skrining tajuk Ganoderma, dan rute inspeksi prioritas.',
    },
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
    summary: {
      en: 'Proposed BUDAYA GO! 2026 workflow pairing nitik motif retrieval with visual difference review alongside artisans.',
      id: 'Usulan alur kerja BUDAYA GO! 2026 yang memadukan pencarian referensi motif nitik dan penandaan perbedaan bagi perajin.',
    },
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
