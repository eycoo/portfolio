import type { ExperienceItem } from '../types'

export const experiences: ExperienceItem[] = [
  {
    id: 'its-assistant-lecturer',
    company: 'Institut Teknologi Sepuluh Nopember',
    role: { en: 'Assistant Lecturer, Data Mining and Computational Intelligence', id: 'Asisten Dosen, Data Mining dan Kecerdasan Komputasional' },
    period: { en: 'Sep 2026 – Present', id: 'Sep 2026 – Sekarang' },
    location: 'Surabaya, Indonesia',
    current: true,
    bullets: [
      {
        en: 'Undergraduate instruction in Data Mining and Computational Intelligence is supported through teaching assistance.',
        id: 'Pelaksanaan pengajaran mata kuliah Data Mining dan Kecerdasan Komputasional dibantu dalam peran asistensi.',
      },
    ],
  },
  {
    id: 'laboratorium-komputasi-cerdas-dan-visi',
    company: 'Laboratorium Komputasi Cerdas dan Visi',
    role: { en: 'Laboratory Administrator', id: 'Administrator Laboratorium' },
    period: { en: 'Jun 2026 – Present', id: 'Jun 2026 – Sekarang' },
    location: 'Surabaya, Indonesia',
    current: true,
    bullets: [
      {
        en: 'Laboratory programs and community service (Abmas) initiatives are executed, including a two-day practical AI workshop for high school students built with Teachable Machine and Netlify.',
        id: 'Program kerja laboratorium dan kegiatan pengabdian masyarakat (Abmas) dilaksanakan, termasuk lokakarya AI praktik selama dua hari bagi siswa SMA menggunakan Teachable Machine dan Netlify.',
      },
      {
        en: 'Research in artificial intelligence and computer vision is conducted in collaboration with laboratory faculty members.',
        id: 'Penelitian di bidang kecerdasan artifisial dan visi komputer dilaksanakan bersama dosen laboratorium.',
      },
    ],
  },
  {
    id: 'mengasihi',
    company: 'MengAsihi',
    role: { en: 'Freelance AI Engineer', id: 'AI Engineer Lepas' },
    period: { en: 'May 2026 – Present', id: 'Mei 2026 – Sekarang' },
    location: 'Surabaya, Indonesia',
    current: true,
    bullets: [
      {
        en: 'A retrieval-augmented generation (RAG) pipeline for a breastfeeding guidance chatbot is being architected, covering language model selection, vector database structure, and retrieval strategy.',
        id: 'Arsitektur pipeline retrieval-augmented generation (RAG) untuk chatbot panduan menyusui dirancang, mencakup pemilihan model bahasa, basis data vektor, dan strategi pencarian rujukan.',
      },
      {
        en: 'A microservice backend with a REST API and a native Android client is being defined, incorporating latency targets and guardrails so unsupported responses are blocked.',
        id: 'Backend microservice dengan REST API dan aplikasi Android native dirancang dengan target latensi serta pengaman agar jawaban tanpa dukungan rujukan ditolak.',
      },
    ],
  },
  {
    id: 'avalon',
    company: 'Avalon AI Corporation',
    role: { en: 'AI Research Assistant', id: 'Asisten Peneliti AI' },
    period: { en: 'Apr 2026 – Present', id: 'Apr 2026 – Sekarang' },
    location: 'Surabaya, Indonesia',
    current: true,
    bullets: [
      {
        en: 'Spike-based image classification using Izhikevich neuron dynamics is investigated under a non-disclosure agreement (NDA).',
        id: 'Klasifikasi citra menggunakan spiking neural network berbasis dinamika neuron Izhikevich diteliti di bawah perjanjian kerahasiaan (NDA).',
      },
      {
        en: 'The spiking neural network training pipeline was implemented in plain PyTorch without an SNN framework, including custom layers, surrogate gradients, and temporal encoders.',
        id: 'Pipeline pelatihan spiking neural network diimplementasikan langsung di PyTorch tanpa framework SNN, mencakup layer khusus, surrogate gradient, dan encoder temporal.',
      },
    ],
  },
  {
    id: 'schematics',
    company: 'Schematics ITS',
    role: { en: 'Expert Staff, Data Science Subdivision', id: 'Staf Ahli, Subdivisi Data Science' },
    period: { en: 'Feb – Nov 2026', id: 'Feb – Nov 2026' },
    location: 'Surabaya, Indonesia',
    bullets: [
      {
        en: 'Technical standards for the newly formed data science competition division were established in collaboration with the organizing committee.',
        id: 'Standar teknis untuk divisi kompetisi data science yang baru dibentuk disusun bersama tim penyelenggara.',
      },
      {
        en: 'Competition datasets were audited for data quality and suitability prior to release.',
        id: 'Kualitas dan kelayakan dataset divalidasi sebelum digunakan dalam kompetisi.',
      },
    ],
  },
  {
    id: 'innovillage',
    company: 'Innovillage',
    role: { en: 'AI Engineer', id: 'AI Engineer' },
    period: { en: 'Jan – Apr 2026', id: 'Jan – Apr 2026' },
    location: 'Sidoarjo, Indonesia',
    bullets: [
      {
        en: 'A convolutional neural network with a CBAM attention module was developed to classify tilapia health and detect disease.',
        id: 'Model convolutional neural network dengan modul atensi CBAM dikembangkan untuk mengklasifikasikan kesehatan dan mendeteksi penyakit ikan nila.',
      },
      {
        en: 'The model was delivered as part of a funded digital village initiative for tilapia aquaculture.',
        id: 'Model ini dikembangkan sebagai bagian dari program desa digital budidaya ikan nila yang memperoleh pendanaan.',
      },
    ],
  },
  {
    id: 'pskatd',
    company: 'Pusat Studi Kecerdasan Artifisial dan Teknologi Digital',
    role: { en: 'AI Research Intern', id: 'Magang Penelitian AI' },
    period: { en: 'Jan – Feb 2026', id: 'Jan – Feb 2026' },
    location: 'Surabaya, Indonesia',
    bullets: [
      {
        en: 'An EEG classification pipeline was built across 1,809 recordings from 6 ALS participants and 150 control participants spanning 9 tasks.',
        id: 'Pipeline klasifikasi EEG dibangun menggunakan 1.809 rekaman dari 6 partisipan ALS dan 150 partisipan kontrol pada 9 skenario tugas.',
      },
      {
        en: 'Task recordings were segmented, and mean absolute value, variance, and standard deviation were extracted across five EEG frequency bands.',
        id: 'Rekaman disegmentasi, kemudian nilai absolut rata-rata, varians, dan simpangan baku diekstraksi pada lima pita frekuensi EEG.',
      },
    ],
  },
  {
    id: 'rextra',
    company: 'REXTRA',
    role: { en: 'Backend AI Engineer', id: 'Backend AI Engineer' },
    period: { en: 'Aug 2025 – Feb 2026', id: 'Agu 2025 – Feb 2026' },
    location: 'Surabaya, Indonesia',
    bullets: [
      {
        en: 'REST API integrations between the backend service and external language model providers were maintained.',
        id: 'Integrasi REST API antara layanan backend dan penyedia model bahasa eksternal dipelihara.',
      },
      {
        en: 'API response handling, error rates, and request latency for LLM inference were monitored.',
        id: 'Penanganan respons, galat, dan latensi permintaan inferensi LLM dipantau.',
      },
    ],
  },
  {
    id: 'its-challenge',
    company: 'ITS Challenge',
    role: { en: 'Staff, Data Center', id: 'Staf, Data Center' },
    period: { en: 'Jun – Sep 2025', id: 'Jun – Sep 2025' },
    location: 'Surabaya, Indonesia',
    bullets: [
      {
        en: 'Participant records for university events were collected, validated, and organized in structured spreadsheets for rapid lookup.',
        id: 'Data peserta kegiatan kampus dikumpulkan, divalidasi, dan ditata dalam spreadsheet terstruktur untuk memudahkan pencarian.',
      },
    ],
  },
  {
    id: 'inclenation',
    company: 'INCLENATION',
    role: { en: 'Staff, Data Management', id: 'Staf, Manajemen Data' },
    period: { en: 'Jun – Aug 2025', id: 'Jun – Agu 2025' },
    location: 'Surabaya, Indonesia',
    bullets: [
      {
        en: 'Event registration data were managed, with participant records verified and organized in structured spreadsheets.',
        id: 'Data pendaftaran acara dikelola, serta catatan peserta diverifikasi dan ditata dalam spreadsheet terstruktur.',
      },
    ],
  },
]
